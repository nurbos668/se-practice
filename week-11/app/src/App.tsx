import { useState } from 'react';
import { availabilityReason, canBook, ROOMS } from './booking';
import { explainAvailability, mockAdapter, type ExplanationAdapter } from './explain';

const toMinutes = (value: string) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};
const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const reasonLabels = {
  invalid_time: 'invalid time', past_time: 'past time', too_long: 'request exceeds 120 minutes',
  room_blocked: 'room blocked', overlap: 'booking overlap', available: 'available',
} as const;

export default function App() {
  const [roomId, setRoomId] = useState('alpha');
  const [now, setNow] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [result, setResult] = useState<boolean | null>(null);
  const [reason, setReason] = useState<keyof typeof reasonLabels | null>(null);
  const [error, setError] = useState('');
  const [explanation, setExplanation] = useState('');
  const [explaining, setExplaining] = useState(false);
  const [simulateFailure, setSimulateFailure] = useState(false);

  const room = ROOMS.find(r => r.id === roomId)!;

  function invalidateDecision() {
    setResult(null);
    setReason(null);
    setExplanation('');
    setError('');
  }

  function check() {
    setExplanation('');
    setError('');
    setReason(null);
    if (!start || !now || (!end && !endOfDay)) {
      setResult(null);
      setError('Fill in the current time, the start and the end.');
      return;
    }
    const request = { start: toMinutes(start), end: endOfDay ? 1440 : toMinutes(end), now: toMinutes(now), blocked, bookings: room.bookings };
    const deterministicReason = availabilityReason(request);
    setReason(deterministicReason);
    setResult(canBook(request));
    if (deterministicReason === 'invalid_time') setError('The end time must be after the start time and within the day.');
  }

  async function explain() {
    if (result === null || reason === null) return;
    setExplaining(true);
    setExplanation('');
    const adapter: ExplanationAdapter = simulateFailure
      ? async () => { throw new Error('Simulated adapter failure'); }
      : mockAdapter;
    try {
      const response = await explainAvailability({
        roomLabel: room.name,
        start,
        end: endOfDay ? '24:00' : end,
        isAvailable: result,
        reasonCode: reason,
      }, adapter, 500);
      setExplanation(response.explanation);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not explain this result.');
    } finally {
      setExplaining(false);
    }
  }

  return (
    <main className="page">
      <p className="eyebrow">SMART CAMPUS · ROOM CHECKER</p>
      <h1>Room availability</h1>
      <p className="intro">Check a room against the schedule. The booking rules—not the explanation—decide the result.</p>
      <section className="panel" aria-label="Availability request">
        <div className="row">
          <label>Room
            <select value={roomId} onChange={e => { setRoomId(e.target.value); invalidateDecision(); }}>
              {ROOMS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          </label>
          <label>Current time<input type="time" value={now} onChange={e => { setNow(e.target.value); invalidateDecision(); }} /></label>
          <label>Start<input type="time" value={start} onChange={e => { setStart(e.target.value); invalidateDecision(); }} /></label>
          <label>End<input type="time" value={end} disabled={endOfDay} onChange={e => { setEnd(e.target.value); invalidateDecision(); }} /></label>
          <label className="inline"><input type="checkbox" checked={endOfDay} onChange={e => { setEndOfDay(e.target.checked); invalidateDecision(); }} /> Ends at 24:00</label>
          <label className="inline"><input type="checkbox" checked={blocked} onChange={e => { setBlocked(e.target.checked); invalidateDecision(); }} /> Room blocked</label>
        </div>
        <button onClick={check}>Check availability</button>
        {error && <p className="error" role="alert">{error}</p>}
      </section>
      {result !== null && (
        <section className="decision" aria-label="Deterministic booking decision">
          <p className={`result ${result ? 'available' : 'unavailable'}`} role="status">
            <span className="status-dot" aria-hidden="true" />
            {result ? 'Available' : 'Unavailable'}
            <span className="reason">{reason ? ` · ${reasonLabels[reason]}` : ''}</span>
          </p>
          <button className="secondary" onClick={explain} disabled={explaining}>
            {explaining ? 'Explaining…' : 'Explain availability'}
          </button>
          <label className="simulate"><input type="checkbox" checked={simulateFailure} onChange={e => setSimulateFailure(e.target.checked)} /> Simulate API failure</label>
          {explanation && <aside className="explanation" aria-live="polite">
            <strong>Generated explanation (mock), not a booking decision</strong>
            <p>{explanation}</p>
          </aside>}
        </section>
      )}
      <section className="bookings">
        <h2>Existing bookings</h2>
        <ul>{room.bookings.length ? room.bookings.map((b, i) => <li key={i}>{fmt(b.start)}–{fmt(b.end)}</li>) : <li>none</li>}</ul>
      </section>
      <footer>Fictional schedule · explanations never confirm or create a booking</footer>
    </main>
  );
}
