# SIS #06 — Report

**Name:** Tajikossov Nurbolsyn  
**Group:** Monday 16:00–19:00  
**Date:** 2026-12-07

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | SeatCheck — validates a fictional event seat request against capacity and duplicate request codes. |
| The feature (one line) | Check request code, requested seats (1–4), capacity (0–4), duplicates and display an outcome. |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new; starting checkpoint `ed60ed5`. |
| Code-based stack (language, framework) | JavaScript, HTML, CSS; browser-native. |
| Low-code platform and plan | LibreOffice Calc Community Edition, free/local. |
| Assistant (tool) | Manus coding assistant; Manus read-only review subagent. |
| Exact model (with its version, or `not displayed`) | not displayed. |
| Environment (OS, browser, editor, runtime versions) | Ubuntu Linux sandbox; Chromium; Manus workspace; Node v22.23.4; Python 3.12.3; LibreOffice version pending verification. |

The contract and T1–T8 below are AI-assisted draft choices. They were committed before either implementation; the student must independently review them and is not claimed to have authored the judgement unaided.

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

SeatCheck is a small demonstration tool for an organizer of a fictional workshop. The organizer needs to check whether an attendee's request for a small number of seats can be accepted without exceeding the remaining capacity or accidentally processing the same request twice. The user enters a short request code, the number of seats requested, and available capacity. The feature validates those values, checks whether the code has already been processed in the current application session, and displays one clear outcome with a reason. It collects no name, email, payment detail, student record, or other real personal information. The event, capacity values, and request codes are fictional.

The scope is one request decision at a time. The application does not create accounts, contact attendees, persist reservations to a server, update an authoritative inventory, or guarantee that two independent devices cannot accept the same last seat concurrently. The code version remembers submitted request codes in browser local storage for this local demonstration; a user can clear that data. The spreadsheet version uses rows as a local request ledger and formulas to detect a duplicate code in earlier rows. Both implementations use the same fields, allowed ranges, duplicate rule, and decision outcomes. They are prototypes, not production reservation systems. No live event data, external service, paid platform, payment, or real credential is in scope.

### 2.2 Acceptance criteria

AI-assisted criteria draft for student review.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | Unique request with integer seats 1–4 and enough capacity displays `Accepted`. | normal | Submit same case to both versions. |
| AC2 | Requests for 1/1 and 4/4 seats/capacity are accepted. | normal | Check inclusive range boundaries. |
| AC3 | Blank or >8-character code is rejected and not recorded. | invalid input | Submit blank and 9-character codes. |
| AC4 | Requested seats must be integer 1–4 and capacity integer 0–4. | invalid input | Try 0, 5, fractional seats and text capacity. |
| AC5 | Unique request exceeding capacity says `Not enough seats`; resubmitted code says `Duplicate request`. | normal | Submit capacity-overrun and repeat a valid code. |
| AC6 | Storage/calculation failure shows an error rather than an acceptance. | failure | Simulate unavailable storage and inspect spreadsheet errors. |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | requestCode: trimmed string length 1–8; seatsRequested integer 1–4; seatsAvailable integer 0–4; previousRequestCodes: prior request codes in app session / earlier spreadsheet rows. |
| Outputs | `Accepted`, `Not enough seats`, `Duplicate request`, `Invalid request code`, `Choose 1–4 seats`, `Invalid capacity`, or visible storage/calculation error. |
| Rules | Validate fields; reject repeated code; otherwise accept iff seatsRequested ≤ seatsAvailable. No capacity mutation on rejected requests. |
| Error feedback | Inline result; invalid data never produces acceptance or enters duplicate ledger. |

| # | Input | Expected result |
| --- | --- | --- |
| 1 | REQ01, 2 seats, 4 available, no prior code | Accepted |
| 2 | REQ02, 4 seats, 3 available | Not enough seats |
| 3 | REQ01, 1 seat, 4 available, prior REQ01 | Duplicate request |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure
| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validation.js` | Validates code and numeric ranges. |
| Core logic | `code/logic.js` | Duplicate and capacity decision, without inventory mutation. |
| User-facing output | `code/app.js`, `index.html`, `style.css` | Form, safe result rendering. |

### 3.2 Build and run
```text
See code/README.md
```

### 3.3 Demonstration
`evidence/code-seatcheck.png` will show the browser app with a successful fictional request.

### 3.4 AI prompts, edits and my own decisions
| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | Implement §2.3 in browser-native JS with validation, logic and rendering separated. | Same precommitted contract. |
| 2 | edit | Add storage-error handling and safe text rendering. | Avoid false acceptance and HTML injection. |
| 3 | decision | Use a local free spreadsheet as the second version. | Inspectable offline; no paid plan or public sharing. |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform
| | |
| --- | --- |
| Platform | LibreOffice Calc Community Edition |
| Plan (`free` and its name) | free (local community edition) |
| Built-in AI used? (`no` / `yes`: what it generated) | no |
| Export in `lowcode/` | Planned: SeatCheck.ods, SeatCheck.xlsx, README.md. |

### 4.2 Configuration
| Part | How I configured it |
| --- | --- |
| Inputs | Request code, requested seats, capacity columns. |
| Rules | Formula validates fields, checks duplicates above current row, then capacity. |
| Outputs | Formula-driven result text matching code app. |
| Sample data | Fictional T1–T8 rows. |
| Expressions | Formula per row referencing current values and prior codes. |

### 4.3 Restrictions and workarounds
| Restriction | Workaround |
| --- | --- |
| No atomic cross-device reservation guarantee. | Local demo only; not a live inventory source. |
| Calc is not a hosted multiuser form. | Keep input and formula results visible in local workbook. |

### 4.4 Incomplete, mocked or simulated
Fictional event/capacity only. Spreadsheet rows are a local sample ledger, not a live booking system; no real attendee or inventory is involved.

---

## 5. Task 4 — common test suite

Written and committed before either implementation.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | REQ01, 2, cap 4, prior [] | Accepted | Pending | NOT RUN | Pending | NOT RUN |
| T2 | boundary | REQ02, 1, cap 1, prior [] | Accepted | Pending | NOT RUN | Pending | NOT RUN |
| T3 | boundary | REQ03, 4, cap 4, prior [] | Accepted | Pending | NOT RUN | Pending | NOT RUN |
| T4 | boundary | REQ04, 4, cap 3, prior [] | Not enough seats | Pending | NOT RUN | Pending | NOT RUN |
| T5 | invalid | REQ05, 0, cap 4, prior [] | Choose 1–4 seats | Pending | NOT RUN | Pending | NOT RUN |
| T6 | invalid | TOOLONG09, 1, cap 4, prior [] | Invalid request code | Pending | NOT RUN | Pending | NOT RUN |
| T7 | repeated | REQ07, 1, cap 4, prior [REQ07] | Duplicate request | Pending | NOT RUN | Pending | NOT RUN |
| T8 | error | REQ08, 1, capacity text `not-a-number` | Invalid capacity | Pending | NOT RUN | Pending | NOT RUN |

---

## 6. Task 5 — agentic code review
### 6.1 The review
Pending review after implementation.

What you sent, exactly:
```text
Pending.
```
The answer, pasted unedited:
```text
Pending.
```

### 6.2 The findings, investigated
| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Pending | correctness | Pending | plausible | Awaiting review. |
| 2 | Pending | security | Pending | plausible | Awaiting review. |
| 3 | Pending | maintainability | Pending | plausible | Awaiting review. |
| 4 | Pending | testing | Pending | plausible | Awaiting review. |
| 5 | Pending | failure handling | Pending | plausible | Awaiting review. |

### 6.3 The first fix
**Finding:** #?
**What I changed, and why:** Pending review.
```text
Pending.
```
```text
Pending.
```

### 6.4 The second fix
**Finding:** #?
**What I changed, and why:** Pending review.
```text
Pending.
```
```text
Pending.
```

---

## 7. Task 6 — security assessment
### 7.1 Threat model
| Element | For this application |
| --- | --- |
| Assets | Correct local decision, capacity value, duplicate-code ledger. |
| Trust boundaries | User inputs to validation/logic; browser storage and editable workbook cells. |
| Attack surfaces | Text/numeric inputs, storage, formulas, exports/sharing. |
| Likely misuse | Treating prototype as authoritative inventory; editing formulas; assuming cross-device uniqueness. |

### 7.2 Inspection
**Result:** preliminary until runtime checks.
| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Pending implementation | n/a | Not built yet. |
| Injection or XSS | Pending inspection and hostile input run | n/a | Not built yet. |
| Permissions | Local browser/workbook, no accounts intended | ok | Scope; verify code. |
| Public sharing | No cloud sharing planned | n/a | Local Calc. |
| Secrets | No remote integrations planned | ok | No key required. |

### 7.3 SAST, DAST and SCA
| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Source review for unsafe patterns and rule defects. | Inspect code for innerHTML/eval and trust-boundary issues. | NOT RUN |
| DAST | Runtime testing with hostile and invalid inputs. | Test long/blank strings, `<script>`, numeric edges and storage failure locally. | NOT RUN |
| SCA | Review third-party dependencies for vulnerabilities. | Browser-native JS planned, no packages. | Pending confirmation. |

### 7.4 Agent tool permissions and prompt-injection exposure
The coding assistant can inspect and edit repository files and run commands in the sandbox; it receives no production booking system or real attendee data. The app has no LLM call, so request-code text remains data and is not forwarded as instructions. The reviewer will be explicitly told not to edit. Only the local implementation will be tested; no unauthorized system will be scanned.

---

## 8. Task 7 — compare the approaches
### 8.1 Time, in minutes
| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | pending | pending |
| Implementation | pending | pending |
| Debugging | pending | pending |
| Testing | pending | pending |

### 8.2 Comparison matrix
| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | pending / 8 | pending / 8 | Runs pending. |
| Customization | pending | pending | Measure changes/formulas. |
| Maintainability | pending | pending | Inspect source/workbook. |
| Security controls | pending | pending | SAST/DAST pending. |
| Portability / versioning | pending | pending | Verify exports. |
| Cost | no paid dependencies planned | free local Calc | No subscription planned. |

### 8.3 My selection
**Selected:** code-based

Provisional AI-assisted choice requiring student's own evidence-based confirmation. Source can be tested and versioned; Calc formulas are visible but do not ensure atomic multi-user inventory. Confirm after test counts, timings, export and security results are available.

---

## 9. Task 8 — final engineering decision
### 9.1 Summary
| | |
| --- | --- |
| Confirmed defects | Pending review. |
| Fixes | Pending review. |
| Remaining limitations | Local prototype; no authoritative server inventory or cross-device concurrency. |
| Residual security risks | Local storage and editable workbook can be changed by user; not production use. |

### 9.2 Release decision
**Decision:** Ready with conditions

Provisional only. The prototype is limited to fictional local data; validate formulas and complete common tests and review before demonstration. Do not use it as a real reservation until a shared authoritative inventory and concurrency controls exist.

---

## 10. Reflection

Student-authored 150–200-word reflection required; intentionally not written by the assistant.

**Next improvement:** Student to select after reviewing evidence.

---

## 11. AI evidence appendix
### 11.1 Exchange 1
| | |
| --- | --- |
| Tool and date | Manus coding assistant, 2026-12-07 |
| Exact model | not displayed |
| Prompt (summary) | Pending implementation prompt. |
| Output I used | Pending. |
| Problems I found in it | Pending. |
| Changes I made | Pending. |
| Verification sources | SIS 06 README §§5–8, §2.3 contract and preimplementation T1–T8. |

### 11.2 Exchange 2
| | |
| --- | --- |
| Tool and date | Manus read-only reviewer, 2026-12-07 planned |
| Exact model | not displayed |
| Prompt (summary) | Must forbid edits and name correctness, security, maintainability, testing, failure handling. |
| Output I used | Pending. |
| Problems I found in it | Pending verification. |
| Changes I made | Pending. |
| Verification sources | Local code, T1–T8, contract. |

### 11.3 Checks I am keeping as FAIL or ERROR
| Check | Why it stays |
| --- | --- |
| Pending | Fill only from final real checker run. |
