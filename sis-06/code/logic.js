export function decideSeatRequest({ requestCode, seatsRequested, seatsAvailable, previousRequestCodes = [] }) {
  if (previousRequestCodes.includes(requestCode.trim())) return 'Duplicate request';
  if (seatsRequested > seatsAvailable) return 'Not enough seats';
  return 'Accepted';
}
