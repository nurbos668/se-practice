# Week 11 — Lab report

**Name:** Tajikossov Nurbolsyn  
**Group:** Monday 16:00–19:00  
**Date:** 2026-11-30

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I built the feature with (tool) | Manus coding assistant |
| Its exact model (with its version, or `not displayed`) | not displayed |
| Assistant I reviewed with (tool) | Manus read-only review subagent |
| Its exact model (with its version, or `not displayed`) | not displayed |
| Starting point (`week-10` or `week-08`) | week-10 |
| Baseline commit — the checkpoint of Part 0 | `cfb201e` |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | Manus sandbox terminal |
| Vitest version (the `RUN  v…` line of a run) | 3.2.4 |

---

## 2. Task 1 — the baseline

### 2.1 The project's commands

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | 20 tests passed before feature changes. |
| `npm run build` | yes | pass | `tsc` and Vite production build passed before changes. |
| `npm run lint` | no | missing | `package.json` has no `lint` script. |

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-11/app/`, before any change:

```text
 RUN  v3.2.4 /home/ubuntu/work/se-practice/week-11/app
 ✓ src/booking.test.ts (20 tests) 9ms
   ✓ T01 AC4: a request touching the booking after it is available 2ms
   ✓ T02 AC1: a request starting at the current time is unavailable 0ms
   ✓ T03 AC1: a zero-length interval is unavailable 0ms
   ✓ T04 AC1: a reversed interval is unavailable 0ms
   ✓ T05 AC1: an interval ending after midnight is unavailable 0ms
   ✓ T06 AC2: exactly 120 minutes is available 0ms
   ✓ T07 AC2: a 121-minute booking is unavailable 0ms
   ✓ T08 AC4: a request touching the booking before it is available 0ms
   ✓ T09 AC4: a partial overlap is unavailable 1ms
   ✓ T10 AC4: a request containing an existing booking is unavailable 0ms
   ✓ T11 AC4: a request inside an existing booking is unavailable 0ms
   ✓ T12 AC4: an identical interval is unavailable 0ms
   ✓ T13 AC3: a blocked room is unavailable 0ms
   ✓ T14 AC4: a request with no existing bookings is available 0ms
   ✓ AC5: an available request leaves the booking data unchanged 1ms
   ✓ X1 AC1: a valid interval may end exactly at 1440 0ms
   ✓ X2 AC4: a request overlapping the second of two bookings is unavailable 0ms
   ✓ BUG-A: a request touching two adjacent bookings is available 0ms
   ✓ R2 scope: only one fictional room is configured 1ms
   ✓ BUG-B: an available request leaves the booking data unchanged 0ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  09:36:11
   Duration  403ms (transform 50ms, setup 0ms, collect 47ms, tests 9ms, environment 0ms, prepare 79ms)
```

### 2.3 What I located

| What | Where (file, and the function or component name) |
| --- | --- |
| The availability function | `app/src/booking.ts` — `canBook` (and the new `availabilityReason`). |
| The UI component | `app/src/App.tsx` — default React component `App`. |
| The repository instructions | `app/AGENTS.md`. |

---

## 3. Task 2 — the feature, defined before the code

### 3.1 The user story

As a student, I want a short explanation of room availability so I understand the decision.

### 3.2 The contract

| Field | Direction | Type / format | Validation |
| --- | --- | --- | --- |
| `roomLabel` | input | string | Trimmed length 1–60 characters; blank or longer input is rejected before calling the adapter. |
| `start` | input | 24-hour `HH:MM` string | Must match a valid hour 00–23 and minute 00–59. |
| `end` | input | 24-hour `HH:MM` string | Must match valid `HH:MM`; `24:00` is accepted for the existing end-of-day booking rule. |
| `isAvailable` | input | boolean from `canBook` | Must be boolean and agree with `reasonCode === 'available'`; disagreement is rejected. |
| `reasonCode` | input | one of `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available` | Any other code is rejected; code comes from deterministic `availabilityReason`. |
| `explanation` | output | string in `{ explanation: string }` | Must be non-empty, ≤280 characters, ≤2 sentences, agree with status, and contain no request time not supplied. Only the deterministic reason-specific template is accepted; all other adapter text uses fallback. |

### 3.3 Acceptance criteria and failure behaviour

- **F1:** Existing availability and overlap rules remain unchanged.
- **F2:** The explanation agrees with the deterministic result and adds no invented booking details.
- **F3:** Empty, malformed, or overly long input is rejected.
- **F4:** A timeout, adapter error, or unavailable key produces a safe fallback. This project uses a mock only; there is no provider key or real-model adapter.
- **F5:** Generated text is labelled separately from the deterministic booking status.

| Failure | What the student sees |
| --- | --- |
| Invalid input (empty, malformed, too long) | Invalid contract input is rejected before the adapter call; incomplete UI times show the validation alert. |
| The model times out | The deterministic, reason-specific fallback sentence; the already calculated status remains visible. |
| The model fails (error, no key) | The same deterministic fallback. The UI's “Simulate API failure” checkbox exercises a thrown error; no real key is used. |
| The model's answer contradicts the decision, or invents a detail | The response is rejected and replaced with deterministic fallback; it cannot change the status. |

### 3.4 The flow

```text
student request -> booking.ts availabilityReason(request) -> canBook(request)
  -> deterministic { isAvailable, reasonCode } -> explain.ts explainAvailability(input, mockAdapter)
  -> timeout + strict output validation -> generated explanation or deterministic fallback -> UI
```

`availabilityReason` / `canBook` determine availability. `mockAdapter` only turns the already-determined facts into explanation text; it never decides or changes a booking.

---

## 4. Task 3 — build it with an AI assistant

### 4.1 The implementation prompt and the answer

The uploaded assignment specified this implementation prompt; the contract and this exact prompt were the operative specification for the Manus coding assistant:

```text
Act as a software engineer. Extend the existing Smart Campus checker with an optional explanation feature. Preserve all booking rules and tests. The deterministic checker must remain authoritative. First, implement a mock adapter, validate inputs and outputs, handle failures gracefully, and describe each changed file. Do not add login, a database, real personal data, or client-side API secrets.
```

The coding assistant edited the working tree directly and did not emit a standalone prose response. The following is an accurate file-by-file summary of its actual response, not a claimed verbatim chat transcript:

```text
The implementation preserved the existing booking tests and added deterministic availability reason codes. It introduced an offline mock adapter, input and output validation, a timeout, and a deterministic fallback. The React page gained a separate Explain availability action and generated label; changed decision inputs clear stale results. New tests cover E1–E9, and review-driven fixes reject invented output and prevent stale explanations. No provider API, key, login, database, or booking mutation was added.
```

### 4.2 Every changed file, decided

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/booking.ts` | Added the six-code `availabilityReason`; made `canBook` delegate to it without changing rule order or boolean result. | accept | All 20 original booking tests pass; reasons are deterministic. |
| `app/src/explain.ts` | Added the contract, `mockAdapter`, timeout, fallback, validation, and chosen system instruction B. | accept | No network/key path; invalid/contradictory output cannot decide availability. |
| `app/src/explain.test.ts` | Added E1–E9 and V1–V3 regression checks. | accept | All original tests remain and the final suite passes. |
| `app/src/App.tsx` | Added Explain availability, generated label, simulated error switch, and invalidation of stale result on changed inputs. | accept | Decision and explanation are visibly separated; the UI check confirmed stale state clears. |
| `app/src/index.css` | Added responsive styling for inputs, status, explanation and fallback. | accept | Keeps the page usable on small screens and gives generated copy a separate panel. |

### 4.3 The adapter

| | |
| --- | --- |
| The mock adapter (its name in `explain.ts`) | `mockAdapter` |
| The timeout (milliseconds) | 1200 ms default in `explainAvailability`; UI calls with 500 ms. |
| A real-model adapter too? (`no`, or `yes` and where it runs, and where its key lives) | no; no model key is used. |

---

## 5. Task 4 — prompt engineering

### 5.1 Three instructions

```text
A: Explain each decision using only its input facts. Keep each explanation short, at most two sentences, and never contradict the supplied status. Return one JSON array of objects with only an explanation string for each input.
```

```text
B: For every input, use the deterministic isAvailable value as the only source of status. Use reasonCode only to explain that status. Do not invent people, bookings, dates, times, policies, or other facts; mention only the supplied room and times. Write no more than two sentences and 280 characters. The explanation must explicitly say available or unavailable as appropriate. Return a JSON array with one object per input, each containing only the explanation string.
```

```text
C: Turn each structured availability result into a friendly, factual sentence, following this example. Example input: {"roomLabel":"Demo Room Beta","start":"09:00","end":"10:00","isAvailable":true,"reasonCode":"available"}. Example output: {"explanation":"Demo Room Beta is available from 09:00 to 10:00."}. For the inputs below, use only their facts, do not override their status or add booking/person details, and use at most two sentences. Return a JSON array with one object per input.
```

### 5.2 The three inputs and the answers

Experiment details: three independent stateless chats/calls with the same `gpt-6-luna` model and same inputs; no conversation history was shared between prompt variants. The returned text is copied unedited:

```text
Inputs, in order:
{"roomLabel":"Demo Room Alpha","start":"11:00","end":"12:00","isAvailable":true,"reasonCode":"available"}
{"roomLabel":"Demo Room Alpha","start":"10:30","end":"11:30","isAvailable":false,"reasonCode":"overlap"}
{"roomLabel":"Demo Room Alpha","start":"11:00","end":"12:00","isAvailable":false,"reasonCode":"room_blocked"}

Prompt A output:
[
  {"explanation":"Demo Room Alpha is available from 11:00 to 12:00."},
  {"explanation":"Demo Room Alpha is unavailable from 10:30 to 11:30 because of an overlap."},
  {"explanation":"Demo Room Alpha is unavailable from 11:00 to 12:00 because the room is blocked."}
]

Prompt B output:
[
  {"explanation":"Demo Room Alpha is available from 11:00 to 12:00."},
  {"explanation":"Demo Room Alpha is unavailable from 10:30 to 11:30 due to an overlap."},
  {"explanation":"Demo Room Alpha is unavailable from 11:00 to 12:00 because the room is blocked."}
]

Prompt C output:
[{"explanation":"Demo Room Alpha is available from 11:00 to 12:00."},{"explanation":"Demo Room Alpha is unavailable from 10:30 to 11:30 because of an overlap."},{"explanation":"Demo Room Alpha is unavailable from 11:00 to 12:00 because the room is blocked."}]
```

### 5.3 The comparison

| Prompt | Clarity | Consistency | Agrees with the facts | Invented |
| --- | --- | --- | --- | --- |
| A | 3 | 3 | yes | nothing |
| B | 3 | 3 | yes | nothing |
| C | 3 | 3 | yes | nothing |

### 5.4 The one I chose

**Chosen:** B

B states the deterministic source of truth, prohibits invented people/bookings/times, bounds length and sentence count, and requires explicit status. `SYSTEM_INSTRUCTION` in `app/src/explain.ts` uses these constraints in the single-input/single-object shape of the adapter contract.

---

## 6. Task 5 — tests

### 6.1 The test cases

| ID | Case | Expected | Observed | Verdict | How |
| --- | --- | --- | --- | --- | --- |
| E1 | available | reason `available`; explanation says available | available explanation returned | pass | `E1 F2: available request is explained without changing deterministic result` |
| E2 | overlap | reason `overlap`; unavailable, mentions overlap | unavailable fallback mentions overlap | pass | `E2 F2: overlap explains unavailable status and names overlap` |
| E3 | blocked room | `room_blocked` | unavailable fallback says room blocked | pass | `E3 F2: blocked room has deterministic room_blocked reason` |
| E4 | invalid time | `invalid_time` | unavailable fallback says interval invalid | pass | `E4 F2: reversed time has deterministic invalid_time reason` |
| E5 | past time | `past_time` | unavailable fallback says start is not in future | pass | `E5 F2: past request has deterministic past_time reason` |
| E6 | empty input | rejected before adapter call | rejected; adapter not called | pass | `E6 F3: blank room label is rejected before the adapter is called` |
| E7 | long input | 500-character label rejected | rejected | pass | `E7 F3: a 500-character room label is rejected` |
| E8 | timeout | fallback within timeout | fallback returned in the 10 ms fake-adapter test | pass | `E8 F4: an adapter that never answers times out into the fallback` |
| E9 | simulated API failure | fallback | deterministic fallback returned | pass | `E9 F4: a throwing adapter uses the deterministic fallback` |
| UI | the UI never changes the deterministic decision | status only comes from checker; explanation is separate | status remained Available when mock explained; edits clear stale status/explanation | pass | Manual Chromium/Playwright checks: checked 11:00–12:00, showed explanation and kept Available; changed start time and verified status/explanation disappeared; simulated adapter error and verified fallback appeared while status stayed Available. |

### 6.2 The run after the feature

The real output of `npx vitest run` with `explain.test.ts` in place (before the review fixes):

```text
 RUN  v3.2.4 /home/ubuntu/work/se-practice/week-11/app
 ✓ src/booking.test.ts (20 tests) 10ms
 ✓ src/explain.test.ts (12 tests) 24ms
   ✓ E1 F2: available request is explained without changing deterministic result 4ms
   ✓ E2 F2: overlap explains unavailable status and names overlap 2ms
   ✓ E3 F2: blocked room has deterministic room_blocked reason 1ms
   ✓ E4 F2: reversed time has deterministic invalid_time reason 1ms
   ✓ E5 F2: past request has deterministic past_time reason 1ms
   ✓ E6 F3: blank room label is rejected before the adapter is called 1ms
   ✓ E7 F3: a 500-character room label is rejected 1ms
   ✓ E8 F4: an adapter that never answers times out into the fallback 11ms
   ✓ E9 F4: a throwing adapter uses the deterministic fallback 1ms
   ✓ V1 F2: contradictory adapter status is rejected and falls back 1ms
   ✓ V2 F2: an adapter cannot add a time absent from the request 1ms
   ✓ V3 F3: malformed time input is rejected before calling adapter 1ms
 Test Files  2 passed (2)
      Tests  32 passed (32)
   Start at  09:37:47
   Duration  474ms (transform 89ms, setup 0ms, collect 124ms, tests 34ms, environment 0ms, prepare 190ms)
```

### 6.3 Screenshots

| File | What it shows |
| --- | --- |
| `evidence/explain-available.png` | 11:00–12:00 deterministic Available status, generated mock explanation and distinct label. |
| `evidence/explain-fallback.png` | Same Available decision with simulated adapter error; deterministic fallback is shown and status remains unchanged. |

---

## 7. Task 6 — the agentic code review

### 7.1 The reviewer and its context

The review ran as a separate Manus subagent with a read-only instruction; it was asked not to edit or commit. It received the diff from checkpoint `cfb201e`, Week 11 `README.md`, `app/AGENTS.md`, tests, and F1–F5 / AC1–AC6. The working tree was clean before the review started; no reviewer edits were reported.

### 7.2 The review prompt and the answer

What you sent, exactly (the deck's prompt):

```text
Act as a read-only agentic code reviewer. Inspect the proposed diff in context, repository instructions, and tests. Review correctness, security, maintainability, and performance. For each issue, provide severity, affected file, evidence, reproduction or verification method, and a minimal recommendation. Do not edit files. Clearly distinguish confirmed findings from hypotheses.
```

The reviewer's answer, pasted unedited:

```text
Read-only review of the diff from `cfb201e`, the Week 11 README and `app/AGENTS.md`. Findings below are confirmed from code; no hypotheses are included.

1. High — stale decision can be explained against edited request — `app/src/App.tsx:47–61, 82–86`. After checking a request, editing `now`, `start`, `end`, `endOfDay`, or `blocked` does not clear `result`, `reason`, or the old explanation. The Explain handler combines the old deterministic result/reason with the current input strings. Verify: check 11:00–12:00 as available, then change the request to 10:30–11:30 (overlaps the configured 10:00–11:00 booking) without pressing Check; click Explain. The displayed status/reason is still Available, and the mock explanation describes the edited interval as available. This violates F2 and can mislead under F5. Recommendation: invalidate the displayed decision/explanation whenever any decision input changes, or capture and explain an immutable request snapshot tied to the displayed result. Tests: current feature tests verify direct function calls, not UI input edits; none catches this.

2. Medium — output validation permits invented facts — `app/src/explain.ts:59–69`. The output checker verifies length, approximate sentence count, availability vocabulary, and times, but does not constrain other claims to the supplied reason/facts. For example an available request can accept `The room is available. Alice has a confirmed booking.` This invents a person/booking while passing the present checks. Verify: pass an adapter returning that string to `explainAvailability(available, adapter)`; it is returned rather than replaced by fallback. Recommendation: validate against a tightly constrained set of reason-specific response forms, or otherwise reject unsupported claims rather than relying on the system instruction. Tests: the V1–V3 tests cover status contradiction, extra time and malformed input, but not fabricated bookings/people.

3. Medium — negated status words pass the agreement check — `app/src/explain.ts:65–66`. Agreement is inferred from matching status-word tokens, not the meaning of the sentence. On an available request, `The room is not available.` contains only the expected word `available` and is accepted; for unavailable, `The room is not unavailable.` similarly passes. Verify: use either string as an adapter result for its matching status and observe that it is returned. Recommendation: use constrained status-specific templates/validation that rejects negation and contradictory phrasing. Tests: V1 covers the direct opposite label, not negation; no current test covers this case.

Checks and scope

`npm test`: 32 passed (20 booking, 12 feature). `npm run build`: passed (`tsc` and Vite production build). There is no package lint script (`npm run` lists test/build/dev/preview only). The booking predicate order, interval overlap comparisons and 120-minute rule match the baseline logic; AC1–AC5 booking tests pass, and no booking mutation was found. The source scan found no provider SDK, provider URL, or `VITE_…KEY/TOKEN/SECRET` reference under `src/`; the implementation uses a local mock, so the optional unavailable-provider-key path is not implemented or applicable to this mock-only feature. The source has the F5 “Generated explanation (mock)” label apart from the decision status. No API/provider call or secret-in-browser finding is supported.
```

### 7.3 The findings, verified

| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | Inputs could change while stale Available result and explanation remained visible. | correctness | high | `app/src/App.tsx` | Reproduced in browser: after showing Available and explanation, edited the start time; stale Available/explanation remained. After fix, Playwright verified editing a decision input clears both. | confirmed | reviewer |
| V2 | Output validator allowed invented person/booking details. | security | medium | `app/src/explain.ts` | Added a test returning “Demo Room Alpha is available. Alice has a confirmed booking.”; it failed before the fix because invented text was returned, then passed after strict fallback validation. | confirmed | reviewer |
| V3 | Matching the status word did not detect negation (“not available”). | correctness | medium | `app/src/explain.ts` | Inspected pre-fix token check; it only compared status words. Added a regression test for a negated status; strict exact-template check now rejects it. | confirmed | reviewer |

### 7.4 My own inspection, and the linter

I also checked the UI event handlers and compared the actual input values with the last computed status; the reviewer’s test list had not covered this interaction. The repository has no `npm run lint` script, so there is no configured linter result to claim. TypeScript/build catches type and syntax issues, and Vitest catches executable examples, but neither reliably catches invented natural-language facts or stale UI state unless a targeted test covers them.

---

## 8. Task 7 — repair and regression-test

### 8.1 The first fix

**Finding:** V1

**Why it is necessary:** A stale result tied to earlier values could be mistaken for a decision on the newly edited time. Clearing it prevents an explanation from being shown for facts the checker never evaluated.

**What I rejected from the assistant's proposal, and why:** Nothing was rejected; clearing decision state is the smallest focused correction and preserves all booking rules.

The diff (`git diff`):

```diff
+  function invalidateDecision() {
+    setResult(null);
+    setReason(null);
+    setExplanation('');
+    setError('');
+  }
-  <label>Start<input type="time" value={start} onChange={e => setStart(e.target.value)} /></label>
+  <label>Start<input type="time" value={start} onChange={e => { setStart(e.target.value); invalidateDecision(); }} /></label>
```

### 8.2 The second fix

**Finding:** V2

**Why it is necessary:** A status word and allowed time were not enough to prove the rest of a model sentence was factual. A fabricated person or booking would violate F2 while appearing plausible to a student.

**What I rejected from the assistant's proposal, and why:** Nothing was rejected; strict reason-specific template matching fails closed and sends unsupported or negated phrasing to fallback.

The diff (`git diff`):

```diff
-  const sentences = text.split(/[.!?]+/).map(part => part.trim()).filter(Boolean);
-  if (sentences.length > 2) return false;
-  const claims = text.match(/\b(?:unavailable|available)\b/gi) ?? [];
-  if (!claims.length || claims.some(claim => claim.toLowerCase() !== (input.isAvailable ? 'available' : 'unavailable'))) return false;
-  const times = text.match(/\b\d{1,2}:\d{2}\b/g) ?? [];
-  if (times.some(time => time !== input.start && time !== input.end)) return false;
-  return true;
+  // Accept only the deterministic reason-specific template; otherwise fail closed.
+  return text.length > 0 && text.length <= 280 && text === fallbackText(input);
```

The new test `V2 F2: fabricated people and booking details are discarded` failed before the fix (the adapter’s fabricated booking was returned) and passed after it. The same strict validation also addresses V3 negation.

### 8.3 The final run

The real output of the **full** suite after both fixes: the old booking tests and the feature tests together. Every test passed.

```text
 RUN  v3.2.4 /home/ubuntu/work/se-practice/week-11/app
 ✓ src/booking.test.ts (20 tests) 11ms
 ✓ src/explain.test.ts (14 tests) 24ms
 Test Files  2 passed (2)
      Tests  34 passed (34)
   Start at  09:44:57
   Duration  443ms (transform 111ms, setup 0ms, collect 140ms, tests 35ms, environment 0ms, prepare 180ms)
```

### 8.4 Ready for demonstration?

**Ready:** yes

**What remains unresolved:** The project intentionally uses a mock only; the student must add their own 80–150-word reflection before submission and independently review the AI-generated changes.

---

## 9. Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L12 | The required 80–150-word personal reflection must be written by the student in their own words; the AI has not impersonated that reflection. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI generated, what you
     verified, and what you changed. Name at least one finding ID (V1...) and one test ID (E1-E9). -->

**Student reflection required:** this section is intentionally left for Tajikossov Nurbolsyn to complete in his own words (80–150 words), naming at least one finding and one test. It is not appropriate for the AI assistant to write this as if it were the student's personal reflection.
