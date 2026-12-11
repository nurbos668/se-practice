import { expect, test } from 'vitest';
import { BOOKINGS, canBook, checkAvailability, ROOMS, type BookingRequest } from './booking';

function decide(start: number, end: number, changes: Partial<BookingRequest> = {}) {
  return canBook({
    start,
    end,
    now: 540,
    blocked: false,
    bookings: [{ start: 600, end: 660 }],
    ...changes,
  });
}

test('T01 AC4: a request touching the booking after it is available', () => {
  expect(decide(660, 720)).toBe(true);
});

test('T02 AC1: a request starting at the current time is unavailable', () => {
  expect(decide(540, 570)).toBe(false);
});

test('T03 AC1: a zero-length interval is unavailable', () => {
  expect(decide(720, 720)).toBe(false);
});

test('T04 AC1: a reversed interval is unavailable', () => {
  expect(decide(750, 720)).toBe(false);
});

test('T05 AC1: an interval ending after midnight is unavailable', () => {
  expect(decide(1380, 1441)).toBe(false);
});

test('T06 AC2: exactly 120 minutes is available', () => {
  expect(decide(720, 840)).toBe(true);
});

test('T07 AC2: a 121-minute booking is unavailable', () => {
  expect(decide(720, 841)).toBe(false);
});

test('T08 AC4: a request touching the booking before it is available', () => {
  expect(decide(570, 600)).toBe(true);
});

test('T09 AC4: a partial overlap is unavailable', () => {
  expect(decide(630, 690)).toBe(false);
});

test('T10 AC4: a request containing an existing booking is unavailable', () => {
  expect(decide(570, 690)).toBe(false);
});

test('T11 AC4: a request inside an existing booking is unavailable', () => {
  expect(decide(615, 645)).toBe(false);
});

test('T12 AC4: an identical interval is unavailable', () => {
  expect(decide(600, 660)).toBe(false);
});

test('T13 AC3: a blocked room is unavailable', () => {
  expect(decide(660, 720, { blocked: true })).toBe(false);
});

test('T14 AC4: a request with no existing bookings is available', () => {
  expect(decide(630, 690, { bookings: [] })).toBe(true);
});

test('AC5: an available request leaves the booking data unchanged', () => {
  const bookings = [{ start: 600, end: 660 }];
  const before = structuredClone(bookings);
  const available = canBook({ start: 660, end: 720, now: 540, blocked: false, bookings });

  expect(available).toBe(true);
  expect(bookings).toEqual(before);
});

test('X1 AC1: a valid interval may end exactly at 1440', () => {
  expect(decide(1380, 1440, { now: 1379, bookings: [] })).toBe(true);
});

test('X2 AC4: a request overlapping the second of two bookings is unavailable', () => {
  expect(decide(780, 840, { bookings: [{ start: 600, end: 660 }, { start: 810, end: 870 }] })).toBe(false);
});


test('BUG-A: a request touching two adjacent bookings is available', () => {
  const bookings = [
    { start: 600, end: 660 },
    { start: 720, end: 780 },
  ];
  const available = canBook({ start: 660, end: 720, now: 540, blocked: false, bookings });

  expect(available).toBe(true);
});

test('R2 scope: only one fictional room is configured', () => {
  expect(ROOMS).toHaveLength(1);
  expect(ROOMS[0].name).toBe('Room A-101');
});

test('BUG-B: an available request leaves the booking data unchanged', () => {
  const bookings = [{ start: 600, end: 660 }];
  const before = structuredClone(bookings);
  const available = canBook({ start: 800, end: 860, now: 540, blocked: false, bookings });

  expect(available).toBe(true);
  expect(bookings).toEqual(before);
});

const contractDecision = (start: number, durationMinutes: number, overrides: Partial<Parameters<typeof checkAvailability>[0]> = {}) =>
  checkAvailability({ start, durationMinutes, now: 540, roomBlocked: false, bookings: BOOKINGS, ...overrides });

test('T1: valid free interval is available', () => {
  expect(contractDecision(690, 60)).toMatchObject({ isAvailable: true, reasonCode: 'available' });
});
test('T2: overlap with B1 is rejected', () => {
  expect(contractDecision(630, 60)).toMatchObject({ isAvailable: false, reasonCode: 'overlap' });
});
test('T3: blocked room is rejected', () => {
  expect(contractDecision(690, 60, { roomBlocked: true })).toMatchObject({ isAvailable: false, reasonCode: 'room_blocked' });
});
test('T4: zero duration is invalid_time', () => {
  expect(contractDecision(690, 0)).toMatchObject({ isAvailable: false, reasonCode: 'invalid_time' });
});
test('T5: 121 minutes is too_long', () => {
  expect(contractDecision(690, 121)).toMatchObject({ isAvailable: false, reasonCode: 'too_long' });
});
test('C3: 121 minutes is too_long and says the limit', () => {
  const result = contractDecision(690, 121);
  expect(result.reasonCode).toBe('too_long');
  expect(result.message).toBe('121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.');
});
test('T6: past start is past_time', () => {
  expect(contractDecision(480, 30)).toMatchObject({ isAvailable: false, reasonCode: 'past_time' });
});
test('T7: request ending at B2 start only touches and is available', () => {
  expect(contractDecision(780, 60)).toMatchObject({ isAvailable: true, reasonCode: 'available' });
});
test('T8: repeated checks do not change fixed bookings', () => {
  const before = structuredClone(BOOKINGS);
  for (const [start, duration] of [[690, 60], [630, 60], [690, 60], [690, 0], [690, 121], [480, 30], [780, 60]]) {
    contractDecision(start, duration);
  }
  expect(BOOKINGS).toEqual(before);
  expect(BOOKINGS).toEqual([{ start: 600, end: 660 }, { start: 840, end: 900 }]);
});
