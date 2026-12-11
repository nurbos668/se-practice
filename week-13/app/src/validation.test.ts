import { expect, test } from 'vitest';
import { BOOKINGS } from './booking';
import { validateAvailabilityInput } from './validation';

const base = {
  start: '11:30',
  durationMinutes: '60',
  now: '09:00',
  roomBlocked: false,
  bookings: BOOKINGS,
};

test('valid form values become a typed booking request without copying or changing bookings', () => {
  const result = validateAvailabilityInput(base);
  expect(result).toEqual({
    valid: true,
    request: { start: 690, durationMinutes: 60, now: 540, roomBlocked: false, bookings: BOOKINGS },
  });
  expect(BOOKINGS).toEqual([{ start: 600, end: 660 }, { start: 840, end: 900 }]);
});

test.each([
  ['invalid start time', { start: '9am' }],
  ['invalid current time', { now: '25:00' }],
])('%s receives an understandable form error', (_case, override) => {
  expect(validateAvailabilityInput({ ...base, ...override })).toMatchObject({
    valid: false,
    message: 'Enter valid 24-hour start and current times (HH:MM).',
  });
});

test.each([
  ['blank', ''],
  ['decimal', '30.5'],
  ['not numeric', 'abc'],
])('%s duration is rejected during form validation', (_case, durationMinutes) => {
  expect(validateAvailabilityInput({ ...base, durationMinutes })).toMatchObject({ valid: false });
});
