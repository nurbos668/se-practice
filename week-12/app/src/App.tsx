import { useState } from 'react';
import { BOOKINGS, checkAvailability, formatTime, type AvailabilityResult } from './booking';
import { validateAvailabilityInput } from './validation';

export default function App() {
  const [start, setStart] = useState('11:30');
  const [durationMinutes, setDurationMinutes] = useState('60');
  const [now, setNow] = useState('09:00');
  const [roomBlocked, setRoomBlocked] = useState(false);
  const [decision, setDecision] = useState<AvailabilityResult | null>(null);
  const [inputError, setInputError] = useState('');

  function check() {
    setInputError('');
    const validated = validateAvailabilityInput({ start, durationMinutes, now, roomBlocked, bookings: BOOKINGS });
    if (!validated.valid) {
      setDecision(null);
      setInputError(validated.message);
      return;
    }
    setDecision(checkAvailability(validated.request));
  }

  function resetDecision() {
    setDecision(null);
    setInputError('');
  }

  return (
    <main className="page">
      <p className="eyebrow">SMART CAMPUS · ROOM CHECKER</p>
      <h1>Room availability</h1>
      <p className="intro">Check a requested start time and duration against the fixed, fictional Room A-101 schedule.</p>
      <section className="panel" aria-label="Availability request">
        <h2>Room A-101</h2>
        <div className="row">
          <label>Current time
            <input type="time" value={now} onChange={e => { setNow(e.target.value); resetDecision(); }} />
          </label>
          <label>Start time
            <input type="time" value={start} onChange={e => { setStart(e.target.value); resetDecision(); }} />
          </label>
          <label>Duration (minutes)
            <input type="number" min="-9999" step="1" inputMode="numeric" value={durationMinutes} onChange={e => { setDurationMinutes(e.target.value); resetDecision(); }} />
          </label>
          <label className="inline"><input type="checkbox" checked={roomBlocked} onChange={e => { setRoomBlocked(e.target.checked); resetDecision(); }} /> Room blocked</label>
        </div>
        <button onClick={check}>Check availability</button>
        {inputError && <p className="error" role="alert">{inputError}</p>}
      </section>
      {decision && <section className="decision" aria-label="Deterministic booking decision">
        <p className={`result ${decision.isAvailable ? 'available' : 'unavailable'}`} role="status">
          <span className="status-dot" aria-hidden="true" />
          {decision.isAvailable ? 'Available' : 'Unavailable'}
          <span className="reason"> · isAvailable: {String(decision.isAvailable)} · reasonCode: {decision.reasonCode}</span>
        </p>
        <p className="decision-message">{decision.message}</p>
      </section>}
      <section className="bookings" aria-label="Existing bookings">
        <h2>Existing bookings (unchanged)</h2>
        <ul>{BOOKINGS.map((booking, index) => <li key={index}>B{index + 1}: {formatTime(booking.start)}–{formatTime(booking.end)}</li>)}</ul>
      </section>
      <footer>Fictional schedule · checking availability does not create or change bookings.</footer>
    </main>
  );
}
