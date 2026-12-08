import { parseTime, type AvailabilityRequest, type Interval } from './booking';

export type AvailabilityFormValues = {
  start: string;
  durationMinutes: string;
  now: string;
  roomBlocked: boolean;
  bookings: readonly Interval[];
};

export type ValidatedAvailabilityInput =
  | { valid: true; request: AvailabilityRequest }
  | { valid: false; message: string };

/** Converts editable form values into the typed input expected by the booking rules. */
export function validateAvailabilityInput(values: AvailabilityFormValues): ValidatedAvailabilityInput {
  const start = parseTime(values.start);
  const now = parseTime(values.now);
  if (start === null || now === null) {
    return { valid: false, message: 'Enter valid 24-hour start and current times (HH:MM).' };
  }
  if (values.durationMinutes.trim() === '') {
    return { valid: false, message: 'Enter a duration from 1 to 120 minutes.' };
  }
  const durationMinutes = Number(values.durationMinutes);
  if (!Number.isFinite(durationMinutes) || !Number.isInteger(durationMinutes)) {
    return { valid: false, message: 'Enter a whole-number duration in minutes.' };
  }
  return {
    valid: true,
    request: {
      start,
      durationMinutes,
      now,
      roomBlocked: values.roomBlocked,
      bookings: values.bookings,
    },
  };
}
