export type Interval = { start: number; end: number };

export type AvailabilityRequest = {
  start: number;
  durationMinutes: number;
  now: number;
  roomBlocked: boolean;
  bookings: readonly Interval[];
};

export type AvailabilityReason =
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap'
  | 'available';

export type AvailabilityResult = {
  isAvailable: boolean;
  reasonCode: AvailabilityReason;
  message: string;
};

export type Room = { id: string; name: string; blocked: boolean; bookings: readonly Interval[] };
export type BookingRequest = { start: number; end: number; now: number; blocked: boolean; bookings: Interval[] };

// Fixed, fictional contract data. Checks never mutate these bookings.
export const BOOKINGS: readonly Interval[] = Object.freeze([
  Object.freeze({ start: 600, end: 660 }), // B1 10:00–11:00
  Object.freeze({ start: 840, end: 900 }), // B2 14:00–15:00
]);
export const ROOMS: readonly Room[] = Object.freeze([
  Object.freeze({ id: 'a-101', name: 'Room A-101', blocked: false, bookings: BOOKINGS }),
]);

export function parseTime(value: string): number | null {
  const match = /^(?:([01]\d|2[0-3]):([0-5]\d)|24:00)$/.exec(value);
  if (!match) return null;
  return value === '24:00' ? 1440 : Number(match[1]) * 60 + Number(match[2]);
}

export function formatTime(minutes: number): string {
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}

export function checkAvailability(request: AvailabilityRequest): AvailabilityResult {
  const { start, durationMinutes, now, roomBlocked, bookings } = request;
  const end = start + durationMinutes;
  let reasonCode: AvailabilityReason;

  // Contract precedence: invalid time, past, too long, blocked, overlap, available.
  if (!Number.isFinite(start) || !Number.isFinite(now) || !Number.isInteger(durationMinutes) || durationMinutes <= 0 || end > 1440) {
    reasonCode = 'invalid_time';
  } else if (start <= now) {
    reasonCode = 'past_time';
  } else if (durationMinutes > 120) {
    reasonCode = 'too_long';
  } else if (roomBlocked) {
    reasonCode = 'room_blocked';
  } else if (bookings.some(booking => start < booking.end && end > booking.start)) {
    reasonCode = 'overlap';
  } else {
    reasonCode = 'available';
  }

  const messages: Record<AvailabilityReason, string> = {
    invalid_time: 'Enter a duration from 1 to 120 minutes, with an end no later than 24:00.',
    past_time: 'Choose a start time later than now.',
    too_long: `${durationMinutes} minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.`,
    room_blocked: 'Room A-101 is blocked.',
    overlap: `This request overlaps an existing booking${bookings.find(b => start < b.end && end > b.start) ? ` (${formatTime(bookings.find(b => start < b.end && end > b.start)!.start)}–${formatTime(bookings.find(b => start < b.end && end > b.start)!.end)})` : ''}.`,
    available: `Room A-101 is available ${formatTime(start)}–${formatTime(end)}.`,
  };
  return { isAvailable: reasonCode === 'available', reasonCode, message: messages[reasonCode] };
}

// Retain the original helper API for the pre-existing Week 10–11 tests.
export function availabilityReason(request: BookingRequest): AvailabilityReason {
  return checkAvailability({
    start: request.start,
    durationMinutes: request.end - request.start,
    now: request.now,
    roomBlocked: request.blocked,
    bookings: request.bookings,
  }).reasonCode;
}
export function canBook(request: BookingRequest): boolean {
  return availabilityReason(request) === 'available';
}
