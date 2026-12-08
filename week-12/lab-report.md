# Week 12 — Lab report

**Name:** Tajikossov Nurbolsyn
**Group:** Monday 16:00–19:00
**Date:** 2026-12-08

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | `week-11` |
| Baseline commit — Part 1, step 5 | `9cd1de7` |
| Code-based stack (language, framework, test runner) | TypeScript, React 18, Vite, Vitest |
| Low-code builder | None selected; the student reports no suitable account or access. |
| Assistant (tool) | Manus coding assistant and Manus comparison assistant |
| Its exact model (with its version, or `not displayed`) | `not displayed` |
| Where the code build ran (Bolt.new / my computer / Codespace) | Ubuntu sandbox; Vite at `localhost:4173`; tested in local Chromium |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | `9cd1de7` — `week-12: baseline frozen` |
| The availability function (file and name) | `app/src/booking.ts`: `availabilityReason()` and `canBook()` |
| The booking data the page holds now | One fictional `Demo Room Alpha`; one booking, 10:00–11:00 (B1); no B2. |
| The behaviour I expect, in one sentence | With now 09:00, a future interval not overlapping B1 should be available, while past, invalid, overlong, blocked or overlapping requests should be unavailable. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
$ npm test
> smart-campus-availability@0.0.0 test
> vitest run

 RUN  v3.2.4 /home/ubuntu/work/se-practice-week12/week-12/app

 ✓ src/booking.test.ts (20 tests) 10ms
 ✓ src/explain.test.ts (14 tests) 24ms

 Test Files  2 passed (2)
      Tests  34 passed (34)
   Start at 14:25:28
   Duration 456ms

$ npm ci
added 107 packages, and audited 108 packages in 3s
5 vulnerabilities (2 moderate, 1 high, 2 critical)
```

### 2.3 The baseline screenshot

`evidence/baseline.png` is a 1440×1000 Chromium screenshot of the unmodified Week 11 page served locally. It shows Demo Room Alpha, current time 09:00, start 11:00, end 12:00, the single B1 booking 10:00–11:00, and the existing availability form. It was captured before the contract commit and implementation changes.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student, I want to check whether fictional Room A-101 is available for a future start time and duration, so that I can see a clear reason without changing existing bookings.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | `start` and `now` time controls; reject `start <= now` as `past_time`. | Planned start/now controls and same `past_time` message; builder unavailable. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Integer `durationMinutes`; reject nonpositive/noninteger as `invalid_time`, >120 as `too_long`. | Planned numeric duration control and same ordered reason codes; builder unavailable. |
| SC3 | Overlapping bookings are unavailable. | Compare request interval with B1/B2 using strict overlap tests; return `overlap`. | Planned fixed B1/B2 data and same strict-overlap expression; builder unavailable. |
| SC4 | Blocked room is unavailable. | `roomBlocked` checkbox; after validation and length checks return `room_blocked`. | Planned yes/no selector in the same rule order; builder unavailable. |
| SC5 | Display a clear decision without changing existing bookings. | Show `isAvailable`, `reasonCode`, and message; retain immutable fixed booking list. | Planned output labels and read-only booking data; no implementation was possible without a builder account. |
| SC6 | Invalid input receives understandable feedback. | Validate time format, integer duration, and end-of-day bound; show message and `invalid_time`. | Planned validation message for invalid controls; not implemented or verified. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | input, `HH:MM`, same day | HTML time input, value `11:30` for T1. | Planned time input, `HH:MM`; no builder project. |
| `durationMinutes` | input, whole number of minutes | Numeric input with integer validation; T1 uses 60. | Planned numeric integer input; no builder project. |
| `roomBlocked` | input, yes / no | Checkbox, default no. | Planned yes/no dropdown or checkbox, default no. |
| `now` | input, `HH:MM` | HTML time input, fixed `09:00` in test cases. | Planned time input, fixed `09:00` in test cases. |
| `bookings` | input, fixed B1 10:00–11:00 and B2 14:00–15:00 | Read-only `BOOKINGS` constant, in minutes from midnight. | Planned fixed rows/records B1 and B2, never modified by checks. |
| `isAvailable` | output, true / false | Boolean state from deterministic rule result. | Planned read-only boolean result display. |
| `reasonCode` | output, one of six exact codes | Text output using contract code. | Planned text output with exact contract code. |
| `message` | output, clear sentence | Plain-text status message derived from the result. | Planned text output derived from the result. |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `src/validation.ts`: `validateAvailabilityInput()` | Parses 24-hour time strings, checks whole-number duration syntax, and converts form strings into typed request data. |
| Availability calculation | `src/booking.ts`: `checkAvailability()` | Applies the ordered six-reason contract to start, duration, current time, blocked status, and fixed bookings; uses strict interval overlap. |
| UI display | `src/App.tsx`: `App()` and `check()` | Provides inputs, invokes validation and calculation, then renders `isAvailable`, `reasonCode`, the message, and the unchanged booking list. |

### 4.2 How to run it

```text
cd week-12/app
npm ci
npm test
npm run build
npm run dev -- --host 0.0.0.0 --port 4173
```

Observed after implementation: `npm test` passed 48 tests in 3 files; `npm run build` passed TypeScript and Vite production compilation. The browser run used the local dev server and Chromium.

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in the Week 12 React + TypeScript + Vite app at `/home/ubuntu/work/se-practice-week12/week-12/app`. Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
Implemented in `/home/ubuntu/work/se-practice-week12/week-12/app`. Added `src/validation.ts` to convert and validate raw form inputs separately from deterministic rules in `src/booking.ts`; updated `src/App.tsx` to use it and show status, `isAvailable`, `reasonCode`, and the result message; added `src/validation.test.ts`. Existing six acceptance criteria and fixed fictional booking data were left unchanged. Verification completed: `npm test` passed all 48 tests across 3 files, and `npm run build` passed (TypeScript plus Vite production build). Limitations: this remains a client-only demo with fictional in-memory bookings, a manually supplied current time, and no persistence or booking creation; tests cover decision logic and validation, not browser interaction or desktop/mobile rendering. No browser/device visual check was performed.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/booking.ts` | Added the fixed B1/B2 Room A-101 contract, result type, ordered reason codes and `checkAvailability()` while retaining the older helper API. | accept | The ordered rules, strict boundaries, fixed data, and result shape match the shared contract; old tests remain. |
| `app/src/App.tsx` | Replaced the old end-time flow with start and duration controls and outputs. | accept | Browser run displayed the expected decision; existing bookings stayed read-only. |
| `app/src/booking.test.ts` | Added the contract T1–T8 checks and booking immutability assertion. | accept | Tests match the fixed cases and verify B1/B2 remain unchanged. |
| `app/src/validation.ts` | Added conversion and form validation for time strings and integer duration syntax. | accept | Validation is separate from calculation and passes the observed invalid-input tests. |
| `app/src/validation.test.ts` | Added valid-input, invalid-time, blank, decimal, and nonnumeric-duration checks. | accept | The new tests exercise form conversion and understandable validation failure. |

### 4.5 Desktop and narrow screens

The real Chromium screenshots show the same T1 request at desktop width and 390-pixel narrow width. At the narrow width, the controls stack vertically, the decision card remains readable, and B1/B2 stay visible below it. The screen is taller and scrollable on mobile; no CSS change was needed for the captured layout.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | None selected; no suitable account/access was available. |
| Plan (must be a free one: say so) | No free plan was selected or used. |
| Built-in AI used (`no`, or `yes` and for what) | No. |
| Export (what is in `lowcode/`) | `lowcode/README.md` explains why there is no export; no project or data export exists. |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Not configured; no builder project. |
| Duration control | Not configured; no builder project. |
| Room-status control | Not configured; no builder project. |
| Current-time control | Not configured; no builder project. |
| Bookings data (where B1 and B2 live) | Not configured; no builder project. |
| Availability workflow (the rules, in order) | Not configured; no builder project. |
| Expressions or scripts (paste each one) | None; no builder project or expressions. |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| No suitable free-builder account/access was available, so no builder capability could be assessed. | I did not claim an implementation; the `lowcode/README.md` records the missing access, and all low-code tests/security rows are marked NOT RUN or n/a. |

### 5.4 Incomplete, mocked or simulated

There is no low-code build. No configuration, result, security check, or screenshot is simulated or hand-entered. No low-code test is counted as a pass.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Available; `isAvailable: true`; `reasonCode: available`; “Room A-101 is available 11:30–12:30.” | PASS | NOT RUN — no builder/account or build. | NOT RUN |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable; `isAvailable: false`; `reasonCode: overlap`; “This request overlaps an existing booking (10:00–11:00).” | PASS | NOT RUN — no builder/account or build. | NOT RUN |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable; `isAvailable: false`; `reasonCode: room_blocked`; “Room A-101 is blocked.” | PASS | NOT RUN — no builder/account or build. | NOT RUN |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Unavailable; `isAvailable: false`; `reasonCode: invalid_time`; duration message shown. | PASS | NOT RUN — no builder/account or build. | NOT RUN |
| T5 | 11:30, 121 min | validation error · `too_long` | Unavailable; `isAvailable: false`; `reasonCode: too_long`; “A booking can last at most 120 minutes.” | PASS | NOT RUN — no builder/account or build. | NOT RUN |
| T6 | 08:00, 30 min | validation error · `past_time` | Unavailable; `isAvailable: false`; `reasonCode: past_time`; “Choose a start time later than now.” | PASS | NOT RUN — no builder/account or build. | NOT RUN |
| T7 | 13:00, 60 min | Available · `available` | Available; `isAvailable: true`; `reasonCode: available`; “Room A-101 is available 13:00–14:00.” It touches B2 at 14:00. | PASS | NOT RUN — no builder/account or build. | NOT RUN |
| T8 | run T1–T7, inspect bookings | B1 and B2 unchanged · `unchanged` | After T1–T7, list remained B1 10:00–11:00 and B2 14:00–15:00. | PASS | NOT RUN — no builder/account or build. | NOT RUN |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | Not timed; no timer record. | Not run; no builder/account. |
| Implementation | Not timed; no timer record. | Not run; no builder/account. |
| Debugging | Not timed separately; no timer record. | Not run; no builder/account. |
| Testing | Not timed; no timer record. | Not run; no builder/account. |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 0/8; all eight are NOT RUN, not failures or simulated passes. |
| Unresolved defects (a number) | 0 found in T1–T8; this is limited to the tested contract cases. | Not assessable; no implementation exists. |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Review the source diff and run Vitest/build; the implementation and tests are in `app/`. | No project or change exists to review. |
| How it is exported | Source, package files, and tests are committed in the repository. | No builder export; see `lowcode/README.md`. |
| How it is version-controlled | Git commits on `week-12`, with baseline and contract committed before implementation. | Not applicable; no builder project or export exists. |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| The code UI returned the expected result for all eight manually run cases (8/8); the bookings remained B1 and B2. | measured |
| With separate source files and Git diffs, the code rules are inspectable; no empirical low-code comparison is possible without a second build. | impression |
| Phase time was not recorded and is not reconstructed. | measured |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Inspected the number/time controls, `validation.ts`, and JSX text rendering. Runtime `-5` returned `invalid_time`; Chromium rejected typed `abc` and `<img src=x onerror=alert(1)>` at the native number control. | ok | n/a | `validation.test.ts` covers nonnumeric text at the validation function; browser did not pass these strings to the app; zero image elements rendered. No `dangerouslySetInnerHTML` is used in `App.tsx`. |
| Permissions and public sharing | Ran only the sandbox-local app; no public deployment or shared app URL exists. | ok | n/a | No builder project/account was available to inspect. |
| Secrets | Inspected the local app source and project configuration; the schedule is fictional and no credential is used by the app. | ok | n/a | No secrets or personal booking data were needed for the local demo. |
| Connector access | Checked the app implementation for data-source integrations. | ok | n/a | No connectors, database, or external data source are configured; no low-code app exists. |
| Dependency and platform updates (SCA) | Ran full `npm audit` and `npm audit --omit=dev`. | issue | n/a | Full audit: 5 development-tree vulnerabilities (2 moderate, 1 high, 2 critical), including `vite`, `vitest`, `tinypool`, `esbuild`, and `@vitest/mocker`; production-only audit: 0. No low-code platform was selected. |
| Safe manual runtime checks (DAST) | Tried `-5`, `abc`, and the image/event-handler string in the owned local UI; also checked bookings afterwards. | issue | n/a | `-5` returned `invalid_time`; native number input refused `abc` and the markup before app submission, so those two paths were not exercised by the UI; no image appeared and B1/B2 remained unchanged. |

**Only my own builds and my own account were tested:** yes — only this sandbox-local code build was accessed; no third-party app or account was tested.

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 0/8; NOT RUN | §6 browser results; no low-code build or screenshot exists. |
| Build and repair time | Not recorded | Not run; not recorded | No timer records; low-code implementation was not attempted. |
| Customization | Contract-specific TypeScript rules and UI are in separate source files. | Not assessable; builder not selected. | `src/booking.ts`, `src/validation.ts`, `src/App.tsx`; absence documented in `lowcode/README.md`. |
| Security controls | Local client-only fictional data; 5 development-tree audit findings, 0 production-only findings; no auth/connectors. | Not assessable; no platform, project, or settings. | §8; `npm audit` and `npm audit --omit=dev`. |
| Versioning / portability | Source/tests tracked in Git; local TypeScript/Vite build succeeded. | Not assessable; no export. | `week-12` commits and `npm run build`; no low-code artifact. |
| Ongoing cost | No deployed service or recurring charge was measured. | Not assessable; no builder or plan selected. | No hosting, persistence, or paid service was configured; no cost data. |

### 9.2 The comparison prompt and the answer

The comparison assistant received the fixed contract, observed §6 results, the §7 time status, and the §8 review. It was told that low-code was not built, and that phase times were not recorded.

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

The answer, unedited:

```text
On the supplied evidence, the code implementation meets the contract in tested cases: 48 tests pass, the build passes, and manually run Chromium UI cases T1–T8 matched expected outputs; bookings remained B1/B2. However, that is not proof of all possible inputs or environments. No low-code builder/account was available: no platform was selected and its T1–T8 are NOT RUN, so correctness, maintainability, portability, cost, security, and speed cannot be compared empirically. Code phase times were not recorded and will not be estimated.

Code maintainability has some observable structure (separate validation, booking logic, and UI; Git version control), but long-term change effort is unmeasured. Portability is unverified beyond the local Chromium build. Cost cannot be assessed without hosting, licensing, and operating-cost evidence. Security is limited: client-only fictional in-memory data, no login, connectors, or secrets; this does not establish platform security. npm audit found five development-dependency vulnerabilities (two moderate, one high, two critical), while production-only audit found zero; neither alone proves exploitability or overall security. Native inputs rejected tested `abc` and markup, but this does not establish safety for other entry paths.

Risks and verification evidence: low-code correctness—build/project export and execute identical T1–T8, including ordered reasons and strict boundaries; maintainability/portability—inspect editable logic, exportability, and migrate/rebuild tests; cost—documented license, hosting, and usage charges; security—configuration/dependency review and tests for access control, injection, and data handling. These remain unverified; do not infer low-code is faster or more secure.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| The code implementation matched T1–T8 and retained B1/B2. | Ran all eight cases in local Chromium and checked the booking list after T8; the printed outcomes matched expected codes. | confirmed |
| Full npm audit found five development-tree vulnerabilities, while production-only audit found zero. | Read the JSON summary from `npm audit` and `npm audit --omit=dev`. | confirmed |
| Code maintainability is supported by separate validation, rule, and UI files, but future effort is unmeasured. | Inspected `validation.ts`, `booking.ts`, `App.tsx`, Git status/history; no future change-effort study was run. | plausible |
| Low-code correctness, cost, and security cannot be compared empirically here. | Checked `lowcode/`; only the status README exists, with no builder, export, screenshot, test, or security configuration. | confirmed |

### 9.4 My recommendation

**Recommended:** code-based

For this submission, I recommend the code-based version because its local UI passed 8/8 observed contract cases and kept both fixed bookings unchanged. The production build succeeded, and the rules, validation, and UI are separately inspectable in Git. This is a practical choice based on available evidence, not a measured claim that code is faster or safer than low-code. No timing comparison or second-build comparison was possible because no suitable low-code account was available.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| E3 | No genuine low-code build or working screenshot exists because no suitable builder access was available. |
| L7 | Phase minutes were not timed, and low-code was not built; estimates were not reconstructed. |
| L12 | The assignment requires an 80–150-word reflection written by the student without the assistant. It is intentionally left for the student. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
