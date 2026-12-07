export function validateRequest({ requestCode, seatsRequested, seatsAvailable }) {
  if (typeof requestCode !== 'string' || requestCode.trim().length < 1 || requestCode.trim().length > 8) {
    return 'Invalid request code';
  }
  if (!Number.isInteger(seatsRequested) || seatsRequested < 1 || seatsRequested > 4) {
    return 'Choose 1–4 seats';
  }
  if (!Number.isInteger(seatsAvailable) || seatsAvailable < 0 || seatsAvailable > 4) {
    return 'Invalid capacity';
  }
  return null;
}
