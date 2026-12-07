import { validateRequest } from './validation.js';

export function decideSeatRequest({ requestCode, seatsRequested, seatsAvailable, previousRequestCodes = [] }) {
  const invalid = validateRequest({ requestCode, seatsRequested, seatsAvailable });
  if (invalid) return invalid;
  if (previousRequestCodes.includes(requestCode.trim())) return 'Duplicate request';
  if (seatsRequested > seatsAvailable) return 'Not enough seats';
  return 'Accepted';
}
