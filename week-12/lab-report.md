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
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | `week-11` (`origin/week-11`, app transferred unchanged before this contract) |
| Baseline commit — Part 1, step 5 | `9cd1de7` |
| Code-based stack (language, framework, test runner) | TypeScript, React 18, Vite, Vitest |
| Low-code builder | None: the student reports no suitable account/access; no builder project is claimed. |
| Assistant (tool) | Manus coding assistant; Manus review/compare chat (model not displayed) |
| Its exact model (with its version, or `not displayed`) | `not displayed` |
| Where the code build ran (Bolt.new / my computer / Codespace) | Ubuntu sandbox, local Vite server at localhost:4173 |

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
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | | | | NOT RUN |
| T2 | 10:30, 60 min | Unavailable · `overlap` | | | | NOT RUN |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | | | | NOT RUN |
| T4 | 11:30, 0 min | validation error · `invalid_time` | | | | NOT RUN |
| T5 | 11:30, 121 min | validation error · `too_long` | | | | NOT RUN |
| T6 | 08:00, 30 min | validation error · `past_time` | | | | NOT RUN |
| T7 | 13:00, 60 min | Available · `available` | | | | NOT RUN |
| T8 | run T1–T7, inspect bookings | B1 and B2 unchanged · `unchanged` | | | | NOT RUN |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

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
