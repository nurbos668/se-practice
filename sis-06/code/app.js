import { validateRequest } from './validation.js';
import { decideSeatRequest } from './logic.js';
const form = document.querySelector('#request-form');
const result = document.querySelector('#result');
const show = (text, error = false) => { result.textContent = text; result.className = error ? 'error' : 'success'; };
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const request = {
    requestCode: document.querySelector('#request-code').value.trim(),
    seatsRequested: Number(document.querySelector('#seats-requested').value),
    seatsAvailable: Number(document.querySelector('#seats-available').value),
  };
  const invalid = validateRequest(request);
  if (invalid) { show(invalid, true); return; }
  try {
    const old = JSON.parse(localStorage.getItem('seatcheck-codes') || '[]');
    if (!Array.isArray(old) || old.some((item) => typeof item !== 'string')) throw new Error('Invalid stored data');
    const decision = decideSeatRequest({ ...request, previousRequestCodes: old });
    if (decision === 'Accepted') localStorage.setItem('seatcheck-codes', JSON.stringify([...old, request.requestCode]));
    show(decision, decision !== 'Accepted');
  } catch {
    show('Storage error — request not accepted', true);
  }
});
