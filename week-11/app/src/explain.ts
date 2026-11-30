import type { AvailabilityReason } from './booking';

export type ReasonCode = AvailabilityReason;

export type ExplanationInput = {
  roomLabel: string;
  start: string;
  end: string;
  isAvailable: boolean;
  reasonCode: ReasonCode;
};

export type ExplanationOutput = { explanation: string };
export type ExplanationAdapter = (input: ExplanationInput) => Promise<unknown> | unknown;

export const SYSTEM_INSTRUCTION =
  'For this input, use the deterministic isAvailable value as the only source of status. Use reasonCode only to explain that status. Do not invent people, bookings, dates, times, policies, or other facts; mention only the supplied room and times. Write no more than two sentences and 280 characters. The explanation must explicitly say available or unavailable as appropriate. Return one JSON object containing only the explanation string.';

const REASONS: readonly ReasonCode[] = [
  'invalid_time', 'past_time', 'too_long', 'room_blocked', 'overlap', 'available',
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function validateInput(input: ExplanationInput): void {
  if (!isRecord(input)) throw new TypeError('Explanation input must be an object.');
  if (typeof input.roomLabel !== 'string' || input.roomLabel.trim().length < 1 || input.roomLabel.trim().length > 60) {
    throw new TypeError('Room label must contain 1–60 non-space characters.');
  }
  if (typeof input.start !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(input.start)) {
    throw new TypeError('Start must be a valid HH:MM time.');
  }
  if (typeof input.end !== 'string' || !/^(([01]\d|2[0-3]):[0-5]\d|24:00)$/.test(input.end)) {
    throw new TypeError('End must be a valid HH:MM time.');
  }
  if (typeof input.isAvailable !== 'boolean') throw new TypeError('isAvailable must be boolean.');
  if (!REASONS.includes(input.reasonCode)) throw new TypeError('Unknown reason code.');
  if (input.isAvailable !== (input.reasonCode === 'available')) {
    throw new TypeError('Availability and deterministic reason code disagree.');
  }
}

function fallbackText(input: ExplanationInput): string {
  const room = input.roomLabel.trim();
  const why: Record<Exclude<ReasonCode, 'available'>, string> = {
    invalid_time: 'the requested time interval is invalid',
    past_time: 'the requested start time is not in the future',
    too_long: 'the requested interval is longer than 120 minutes',
    room_blocked: 'the room is blocked',
    overlap: 'the requested time overlaps an existing booking',
  };
  return input.isAvailable
    ? `${room} is available from ${input.start} to ${input.end}.`
    : `${room} is unavailable from ${input.start} to ${input.end} because ${why[input.reasonCode as Exclude<ReasonCode, 'available'>]}.`;
}

function validOutput(value: unknown, input: ExplanationInput): value is ExplanationOutput {
  if (!isRecord(value) || typeof value.explanation !== 'string') return false;
  const text = value.explanation.trim();
  // The mock response uses this exact template. A real adapter may phrase its own output,
  // but accepting arbitrary prose cannot reliably prove it contains no invented facts.
  // Fail closed to a deterministic explanation instead of trusting unverifiable claims.
  return text.length > 0 && text.length <= 280 && text === fallbackText(input);
}

/** Offline mock adapter implementing the same asynchronous contract as a model adapter. */
export const mockAdapter: ExplanationAdapter = async input => ({ explanation: fallbackText(input) });

/**
 * Explain a decision already made by the deterministic checker. Invalid inputs are rejected;
 * adapter errors, timeouts and untrusted/contradictory output use a local deterministic fallback.
 */
export async function explainAvailability(
  input: ExplanationInput,
  adapter: ExplanationAdapter = mockAdapter,
  timeoutMs = 1200,
): Promise<ExplanationOutput> {
  validateInput(input);
  if (typeof adapter !== 'function') throw new TypeError('Adapter must be a function.');
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) throw new TypeError('Timeout must be a positive number.');

  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const timeout = new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error('Explanation adapter timed out.')), timeoutMs);
    });
    const response = await Promise.race([Promise.resolve().then(() => adapter(input)), timeout]);
    if (validOutput(response, input)) return { explanation: response.explanation.trim() };
  } catch {
    // Deliberately fall through: the deterministic decision remains available.
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
  const fallback = fallbackText(input);
  return { explanation: fallback };
}
