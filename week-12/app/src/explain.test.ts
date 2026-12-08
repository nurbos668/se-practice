import { expect, test, vi } from 'vitest';
import { availabilityReason, type BookingRequest } from './booking';
import { explainAvailability, mockAdapter, type ExplanationInput } from './explain';

const baseRequest: BookingRequest = {
  start: 660, end: 720, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }],
};
const available: ExplanationInput = {
  roomLabel: 'Demo Room Alpha', start: '11:00', end: '12:00', isAvailable: true, reasonCode: 'available',
};

test('E1 F2: available request is explained without changing deterministic result', async () => {
  const reasonCode = availabilityReason(baseRequest);
  expect(reasonCode).toBe('available');
  const result = await explainAvailability({ ...available, reasonCode }, mockAdapter);
  expect(result.explanation).toContain('available');
});

test('E2 F2: overlap explains unavailable status and names overlap', async () => {
  const reasonCode = availabilityReason({ ...baseRequest, start: 630, end: 690 });
  expect(reasonCode).toBe('overlap');
  const result = await explainAvailability({ ...available, start: '10:30', end: '11:30', isAvailable: false, reasonCode });
  expect(result.explanation).toMatch(/unavailable/i);
  expect(result.explanation).toMatch(/overlap/i);
});

test('E3 F2: blocked room has deterministic room_blocked reason', async () => {
  const reasonCode = availabilityReason({ ...baseRequest, blocked: true });
  expect(reasonCode).toBe('room_blocked');
  const result = await explainAvailability({ ...available, isAvailable: false, reasonCode });
  expect(result.explanation).toMatch(/unavailable.*blocked/i);
});

test('E4 F2: reversed time has deterministic invalid_time reason', async () => {
  const reasonCode = availabilityReason({ ...baseRequest, start: 750, end: 720 });
  expect(reasonCode).toBe('invalid_time');
  const result = await explainAvailability({ ...available, start: '12:30', end: '12:00', isAvailable: false, reasonCode });
  expect(result.explanation).toMatch(/unavailable.*invalid/i);
});

test('E5 F2: past request has deterministic past_time reason', async () => {
  const reasonCode = availabilityReason({ ...baseRequest, start: 480, end: 510 });
  expect(reasonCode).toBe('past_time');
  const result = await explainAvailability({ ...available, start: '08:00', end: '08:30', isAvailable: false, reasonCode });
  expect(result.explanation).toMatch(/unavailable.*future/i);
});

test('E6 F3: blank room label is rejected before the adapter is called', async () => {
  const adapter = vi.fn(mockAdapter);
  await expect(explainAvailability({ ...available, roomLabel: '  ' }, adapter)).rejects.toThrow(/room label/i);
  expect(adapter).not.toHaveBeenCalled();
});

test('E7 F3: a 500-character room label is rejected', async () => {
  await expect(explainAvailability({ ...available, roomLabel: 'R'.repeat(500) })).rejects.toThrow(/room label/i);
});

test('E8 F4: an adapter that never answers times out into the fallback', async () => {
  const neverAnswers = () => new Promise<never>(() => {});
  const result = await explainAvailability(available, neverAnswers, 10);
  expect(result.explanation).toBe('Demo Room Alpha is available from 11:00 to 12:00.');
});

test('E9 F4: a throwing adapter uses the deterministic fallback', async () => {
  const result = await explainAvailability(available, async () => { throw new Error('simulated API failure'); });
  expect(result.explanation).toBe('Demo Room Alpha is available from 11:00 to 12:00.');
});

test('V1 F2: contradictory adapter status is rejected and falls back', async () => {
  const result = await explainAvailability(available, async () => ({ explanation: 'The room is unavailable for this request.' }));
  expect(result.explanation).toBe('Demo Room Alpha is available from 11:00 to 12:00.');
});

test('V2 F2: an adapter cannot add a time absent from the request', async () => {
  const result = await explainAvailability(available, async () => ({ explanation: 'The room is available from 11:00 to 12:00, and 13:00 also works.' }));
  expect(result.explanation).toBe('Demo Room Alpha is available from 11:00 to 12:00.');
});

test('V3 F3: malformed time input is rejected before calling adapter', async () => {
  const adapter = vi.fn(mockAdapter);
  await expect(explainAvailability({ ...available, start: '9am' }, adapter)).rejects.toThrow(/HH:MM/);
  expect(adapter).not.toHaveBeenCalled();
});

test('V2 F2: fabricated people and booking details are discarded', async () => {
  const result = await explainAvailability(available, async () => ({
    explanation: 'Demo Room Alpha is available. Alice has a confirmed booking.',
  }));
  expect(result.explanation).toBe('Demo Room Alpha is available from 11:00 to 12:00.');
});

test('V3 F2: a negated status claim is rejected even when it contains the expected status word', async () => {
  const result = await explainAvailability(available, async () => ({ explanation: 'The room is not available.' }));
  expect(result.explanation).toBe('Demo Room Alpha is available from 11:00 to 12:00.');
});
