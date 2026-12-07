# SIS #06 — Code-Based vs Low-Code: Agentic Review and Security

## 1. Setup

| | |
|---|---|
| Application (name, and what it does in one line) | SeatCheck — checks a fictional event seat request against a small capacity. |
| The feature (one line) | Validate request code, integer seats 1–4 and capacity 0–4; reject duplicates and decide whether seats fit. |
| Starting version (`new`, or commit hash) | new; initial checkpoint `ed60ed5`. |
| Code-based stack | JavaScript, HTML and CSS, browser-native ES modules. |
| Low-code platform and plan | LibreOffice Calc Community Edition, free local use. |
| Assistant (tool) | Manus coding assistant and Manus read-only code reviewer. |
| Exact model | not displayed. |
| Environment | Ubuntu 24.04 sandbox; Chromium 156.0.8078.73; Node.js v22.23.4; Python 3.12.3; LibreOffice 24.2.7.2. |

AI assisted in drafting criteria and implementation. These judgments are disclosed as AI-assisted for student review; no claim is made that they are unaided student conclusions.

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

The intended user is an organizer of a small fictional workshop who needs to check whether a short seat request can fit the remaining seats and avoid processing the same request code twice. The user enters a request code, a requested seat count and an available-capacity count. SeatCheck validates the code and numeric ranges, checks the request against earlier codes in the local demo ledger, and displays a result: accepted, duplicate, insufficient capacity, or a field-specific validation error. The example event and all request codes are fictional; no real student, attendee, event, contact, payment or booking data is used.

In scope are one request at a time, a code of 1–8 trimmed characters, integer seats requested from 1 to 4 inclusive, capacity from 0 to 4 inclusive, duplicate-code rejection, and a visible decision. The code version stores accepted codes in this browser's local storage. The Calc version uses ordered spreadsheet rows and formulas that search preceding codes. Rejected requests do not enter the ledger. Both versions use the same contract and test cases. Out of scope are accounts, network services, authoritative inventory updates, multi-device concurrency, payment, notifications, personal data and production reservations. Clearing browser storage or editing a local workbook can reset or alter this demonstration. These prototypes do not guarantee globally unique requests or atomic seat allocation; they must not be used as a real booking authority.

### 2.2 Acceptance criteria (AI-assisted draft)

| ID | Observable criterion | Kind | How I check it |
|---|---|---|---|
| AC1 | Valid unique request with seats ≤ capacity displays Accepted. | normal | Submit through both implementations. |
| AC2 | Integer boundaries 1/1 and 4/4 are accepted; 4/3 is refused. | normal | T2–T4. |
| AC3 | Blank or >8-character code displays Invalid request code and is not recorded. | invalid input | Submit blank/long code. |
| AC4 | Requested seats must be integer 1–4 and capacity integer 0–4. | invalid input | Try zero, fractional or text values. |
| AC5 | Repeated request code displays Duplicate request; insufficient capacity displays Not enough seats. | normal | Repeat code and test capacity. |
| AC6 | Malformed/unavailable storage or invalid capacity never produces acceptance. | failure | Hostile runtime input and storage-error path. |

### 2.3 Feature contract

| Part | Contract |
|---|---|
| Inputs | requestCode: trimmed string length 1–8; seatsRequested integer 1–4; seatsAvailable integer 0–4; prior codes in browser session / earlier sheet rows. |
| Outputs | Accepted; Not enough seats; Duplicate request; Invalid request code; Choose 1–4 seats; Invalid capacity; storage error. |
| Rules | Validate fields, reject duplicate, otherwise accept iff requested ≤ available. Record only accepted codes. |
| Error feedback | Inline user-visible result; invalid input or storage failure cannot claim acceptance. |

| # | Input | Expected result |
|---|---|---|
| 1 | REQ01, 2 seats, capacity 4, no prior code | Accepted |
| 2 | REQ02, 4 seats, capacity 3 | Not enough seats |
| 3 | REQ03, 1 seat, capacity 4, prior REQ03 | Duplicate request |

## 3. Task 2 — code-based implementation

### 3.1 Structure
| Part | File in `code/` | Responsibility |
|---|---|---|
| Input validation | `code/validation.js` | Validate request code, integer/range checks. |
| Core logic | `code/logic.js` | Validate decision boundary, detect duplicate, compare capacity. |
| User-facing output | `code/app.js`, `code/index.html`, `code/style.css` | Form, safe DOM result via textContent. |

### 3.2 Build and run
```sh
cd sis-06/code
python3 -m http.server 8000
# Open http://localhost:8000/
```

### 3.3 Demonstration
`evidence/code-demo.png` shows the running browser form with fictional request DEMO01 and the actual Accepted result after submission.

### 3.4 AI prompts, edits and own decisions
| # | Kind | What was used or changed | Why |
|---|---|---|---|
| 1 | prompt | User asked in Russian to read the assignment, complete it properly and upload to GitHub. | Implement the requested assignment. |
| 2 | edit | Separated validation, decision logic and UI; later changed blank-number handling to valueAsNumber. | Keep layers clear and reject blank numeric input. |
| 3 | decision | Used local browser-native JS and Calc, fictional-only data, no dependencies or hosted service. | Free, inspectable and bounded prototype. |

## 4. Task 3 — low-code implementation

### 4.1 Platform
| | |
|---|---|
| Platform | LibreOffice Calc Community Edition |
| Plan | free local edition |
| Built-in AI used? | no |
| Export | `lowcode/SeatCheck.xlsx`; generated by `lowcode/build_workbook.py`. |

### 4.2 Configuration
| Part | Configuration |
|---|---|
| Inputs | Request code, seats requested, capacity; expected and formula result columns. |
| Rules | Formulas validate type/range, search earlier codes, then compare requested seats to capacity. |
| Outputs | Formula-driven decision text using the contract's exact outcomes. |
| Sample data | Fictional rows REQ01–REQ08 and an intentional duplicate REQ07. |
| Expressions | Nested IF and COUNTIF formula per row; formulas exported and recalculated with Calc. |

### 4.3 Restrictions and workarounds
| Restriction | Workaround |
|---|---|
| Calc is local, not a hosted multi-user form or atomic shared inventory. | Keep this a local demo; do not treat it as the real booking source. |
| Formulas and rows can be edited by workbook users. | Show formulas in the exported workbook; production use would need protected rules and an authoritative server. |

### 4.4 Incomplete, mocked or simulated
All event and request data is fictional. Workbook rows are a local formula-backed ledger, not live reservations. The low-code results were generated by LibreOffice formula recalculation, not manually typed as passes.

## 5. Task 4 — common test suite

The cases were committed before implementation in commit `9c51636`. Observed code results came from `node tests/run_common_tests.mjs`; Calc results were recalculated by LibreOffice 24.2.7.2, cached in the XLSX and inspected with `openpyxl`. The workbook includes an initial REQ07 row followed by the repeated request row for T7.

| ID | Category | Input | Expected | Code observed | Code verdict | Low-code observed | Low-code verdict |
|---|---|---|---|---|---|---|---|
| T1 | normal | REQ01,2,4,[] | Accepted | Accepted | PASS | Accepted | PASS |
| T2 | boundary | REQ02,1,1,[] | Accepted | Accepted | PASS | Accepted | PASS |
| T3 | boundary | REQ03,4,4,[] | Accepted | Accepted | PASS | Accepted | PASS |
| T4 | boundary | REQ04,4,3,[] | Not enough seats | Not enough seats | PASS | Not enough seats | PASS |
| T5 | invalid | REQ05,0,4,[] | Choose 1–4 seats | Choose 1–4 seats | PASS | Choose 1–4 seats | PASS |
| T6 | invalid | TOOLONG09,1,4,[] | Invalid request code | Invalid request code | PASS | Invalid request code | PASS |
| T7 | repeated | REQ07,1,4,[REQ07] | Duplicate request | Duplicate request | PASS | Duplicate request | PASS |
| T8 | error | REQ08,1,capacity=`not-a-number` | Invalid capacity | Invalid capacity | PASS | Invalid capacity | PASS |

## 6. Task 5 — agentic code review

### 6.1 The review
The review was delegated with an explicit read-only instruction. Before and after the review, `git status --short` showed only the already-untracked implementation folders; the reviewer created no changes.

What I sent, exactly:
```text
Review only the code-based implementation in /home/ubuntu/work/se-practice-git/sis-06/code for this student's SIS 06 exercise. You MUST NOT modify, create, delete, format, or run any command that can change files. Do not use write/edit tools. Review five areas explicitly: correctness, security, maintainability, testing, and failure handling. Contract: request code trimmed string 1–8 characters; seats requested integer 1–4; available capacity integer 0–4; duplicate codes rejected; otherwise accepted iff requested <= available; invalid fields rejected; browser local storage only; safe UI output. Return at least five candidate findings with number, area, file/line or repeatable steps, impact, confidence (confirmed/plausible/unsupported), and an exact verification suggestion. Also say whether any material issue is a likely confirmed defect. Do not fix anything or claim tests ran unless you really run read-only tests; provide your exact answer text only.
```
The answer, pasted unedited:
```text
## Code review — SIS 06 (`/home/ubuntu/work/se-practice-git/sis-06/code`)

### Candidate findings

1. Correctness — blank available-capacity input is accepted as zero (confirmed). `app.js:11` converts the field with `Number(...)`; an empty string becomes `0`. `validation.js:8` permits integer capacity `0`, so a missing field passes validation and can produce “Not enough seats” rather than an invalid-field rejection. Impact: violates the contract that invalid/missing fields are rejected; users may get a misleading decision. Exact verification: load the page, clear “Seats available,” enter a valid request code and requested seats, submit; observe that it proceeds to a capacity decision instead of “Invalid capacity.”

2. Testing — no automated tests or test command are present (confirmed). The code directory contains no test files, and `package.json:1` defines no scripts. Impact: boundary conditions and regressions have no repeatable automated coverage; in particular, the empty-capacity defect is not guarded. Exact verification: inspect the directory’s file list and `package.json`; then try the project’s documented validation path—there is none beyond starting the static server in `README.md:5–11`.

3. Security — local storage is user-controlled and is not an authoritative duplicate ledger (plausible, limited by the stated local-demo scope). `app.js:16–19` bases duplicate checks on the browser’s `seatcheck-codes` value. A user can clear or edit that value in developer tools, allowing an already-used code to be accepted again. The README and UI describe a local demo and browser-only storage, so this is not necessarily a contract violation. Impact: duplicate prevention is only best-effort within an unmodified browser profile, not reliable across cleared/tampered storage or devices. Exact verification: accept a code, remove it from `localStorage['seatcheck-codes']` using browser developer tools, submit it again, and observe acceptance. No XSS issue was identified in this path: the result is rendered with `textContent` (`app.js:5`).

4. Maintainability — decision function relies on callers to validate its inputs (plausible). `logic.js:1–4` performs only duplicate and capacity comparisons; it does not enforce the contract’s code/seat/capacity bounds. The current UI calls `validateRequest` first (`app.js:13–14`), but direct or future callers can obtain “Accepted” for invalid values. Impact: the contract can silently diverge if the logic function is reused or a caller forgets validation. Exact verification: call `decideSeatRequest` with `seatsRequested: 0`, `seatsAvailable: 4`, and a nonempty code; it returns `Accepted`.

5. Failure handling — storage failures are collapsed into a generic rejection (confirmed behavior; impact plausible). `app.js:15–22` catches malformed stored data, storage access errors, and write failures with the same “Storage error — request not accepted” response. Impact: users and maintainers cannot distinguish corrupted browser data from unavailable/blocked storage, making recovery less clear; fail-closed behavior does prevent claiming acceptance when persistence fails. Exact verification: set `localStorage['seatcheck-codes']` to malformed JSON, submit a valid request, and observe the generic message; separately block storage or make the write fail and observe the same response.

### Overall assessment

Yes: there is a material likely confirmed defect. Empty “Seats available” is coerced to `0` and accepted as a valid capacity, contrary to the invalid-fields-rejected contract. Other core checks appear aligned: trimming and 1–8-character validation are implemented; requested seats and capacity are bounded integers; duplicate codes are checked; acceptance requires requested not exceed available; only accepted codes are persisted; UI output uses `textContent`.

Testing status: I did not run tests or execute the application; this review was based on read-only source inspection and directory/package inspection.
```

### 6.2 The findings, investigated
| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
|---|---|---|---|---|---|
| 1 | Blank capacity became zero | correctness | Reproduced in Chromium before fix; retested blank after fix. | confirmed | `code/app.js`; blank now returns Invalid capacity. |
| 2 | No automated suite guarded core; decision function bypassed input validation | testing | Inspected code and called function directly before fix. | confirmed | `code/logic.js`; direct seats=0 returned Accepted before fix. |
| 3 | Local storage can be cleared/edited | security | Inspected browser storage use and local-only scope. | plausible | `code/app.js`; consequence is limited to demo ledger; not a server-side guarantee. |
| 4 | Core decision function trusted UI validation | maintainability | Called `decideSeatRequest` with seatsRequested=0 before fix. | confirmed | `code/logic.js`; returned Accepted before guard. |
| 5 | Storage errors use one generic message | failure handling | Inspected catch block and safe fail-closed behavior. | confirmed | `code/app.js`; all caught storage errors show same text. |

### 6.3 The first fix
**Finding:** #1. **What changed and why:** Read `valueAsNumber` rather than `Number(value)` so an empty numeric input becomes `NaN` and fails validation instead of being silently treated as zero.

The diff (`git diff`):
```diff
-    seatsRequested: Number(document.querySelector('#seats-requested').value),
-    seatsAvailable: Number(document.querySelector('#seats-available').value),
+    seatsRequested: document.querySelector('#seats-requested').valueAsNumber,
+    seatsAvailable: document.querySelector('#seats-available').valueAsNumber,
```
Re-test (real Chromium result):
```text
empty capacity: Invalid capacity
T1–T8: all eight PASS
```

### 6.4 The second fix
**Finding:** #4. **What changed and why:** Core logic now calls the shared validator itself, so alternate callers cannot bypass the contract by skipping the UI handler.

The diff (`git diff`):
```diff
-export function decideSeatRequest({ requestCode, seatsRequested, seatsAvailable, previousRequestCodes = [] }) {
+import { validateRequest } from './validation.js';
 export function decideSeatRequest({ requestCode, seatsRequested, seatsAvailable, previousRequestCodes = [] }) {
+  const invalid = validateRequest({ requestCode, seatsRequested, seatsAvailable });
+  if (invalid) return invalid;
```
Re-test (real Node result):
```text
direct invalid seats: Choose 1–4 seats
T1–T8: all eight PASS
```

## 7. Task 6 — security assessment

### 7.1 Threat model
| Element | This feature |
|---|---|
| Assets | Correct acceptance decision, local capacity input, duplicate-code list. |
| Trust boundaries | Browser form input to validator/logic; browser local storage; editable spreadsheet cells/formulas. |
| Attack surfaces | Numeric/text fields, storage contents, formula rows and workbook export/sharing. |
| Likely misuse | Treating the demo as authoritative inventory; clearing/tampering with local storage; sharing a workbook and trusting its formulas. |

### 7.2 Inspection
| Area | What I inspected | Result | Evidence |
|---|---|---|---|
| Input / output | Range/type checks; DOM input and result rendering. | ok | `validation.js`; `app.js` uses `textContent`; blank numeric DAST check returned Invalid capacity. |
| Injection | Hostile request code displayed as text; no HTML interpolation. | ok | `app.js` uses `textContent`; no `innerHTML` or `eval` in app source. |
| Permissions | Static local page and local workbook; no accounts or remote access. | ok | No server integration or user role system. |
| Public sharing | No cloud-hosted workbook or public link configured. | n/a | Workbook is local export only. |
| Secrets | No API keys, credentials or third-party services. | ok | Source review; dependency-free implementation. |

### 7.3 SAST, DAST and SCA
| Kind | Meaning | Applied | Result |
|---|---|---|---|
| SAST | Static source inspection for unsafe constructs and logic defects. | Read source; checked for `innerHTML`, `eval`, unsafe dependencies; reviewer inspected files. | No dangerous DOM sink found; two input/contract defects fixed. |
| DAST | Safe runtime tests against the app itself using hostile or invalid input. | Chromium tested accepted sample and blank capacity; Node common tests checked boundaries, long code, duplicate and invalid capacity. | T1–T8 PASS after fixes; blank capacity says Invalid capacity. |
| SCA | Inventory of third-party packages and their known risks. | Inspected code and `package.json`. | No third-party runtime dependencies; SCA is n/a beyond dependency inventory. |

### 7.4 Agent permissions and prompt-injection exposure
The coding assistant could inspect and edit the task files and run local commands in this sandbox; it had no production reservation system, credentials, or real attendee data to access. The review assistant received a read-only prompt and no file-changing task, and `git status` showed no review changes. The app has no LLM feature: a request code is treated only as input data, rendered with `textContent`, and is never sent to a model as instructions. No unauthorized system was scanned.

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes
I did not use a timer or log phase start/stop times while working; assigning minute totals now would be reconstructed guesses, which the assignment explicitly says are not measurements. This required evidence is therefore not available and is a known FAIL.

| Phase | Code-based | Low-code |
|---|---:|---:|
| Setup | not measured | not measured |
| Implementation | not measured | not measured |
| Debugging | not measured | not measured |
| Testing | not measured | not measured |

### 8.2 Comparison matrix
| Criterion | Code-based | Low-code | Evidence |
|---|---|---|---|
| Test pass count | 8/8 | 8/8 | Same T1–T8; Node and LibreOffice-recalculated workbook outcomes. |
| Customization | Source changes require JavaScript edits. | Rule changes require spreadsheet formula edits. | Files `code/logic.js` and `lowcode/build_workbook.py`; no timed customization experiment. |
| Maintainability | Functions are separated and version-controlled. | Formulas are visible but copied by row. | Source file separation vs exported `SeatCheck.xlsx`. |
| Security controls | Validates input, uses textContent, fails closed on storage error. | Type/range and duplicate formula checks, but workbook is editable. | §7.2 inspection; local-only threat model. |
| Portability / versioning | Text source and Git diffs. | XLSX export opens in Calc/Excel; formulas are less reviewable in line diffs. | `code/` files and `lowcode/SeatCheck.xlsx`. |
| Cost | No packages or paid services used. | Free local Calc; no subscription. | Environment; no external API or service. |

### 8.3 My selection
**Selected:** code-based

Provisional AI-assisted selection, not a claim of independent student judgment. Both versions passed the same eight cases, so test results alone do not distinguish them. For this feature, the code version's separated validation and decision functions are easier to review in Git and to regression-test; it also supports explicit failure handling and safe rendering. Calc remains a useful local/offline demonstration and its formulas can be inspected, but copied formulas and editable rows are less suitable for evolving rules or shared inventory. Neither prototype is production-ready for multi-device booking. The author should independently confirm or change this selection.

## 9. Task 8 — final engineering decision

### 9.1 Summary
| | |
|---|---|
| Confirmed defects | Blank numeric field coerced to zero; core logic permitted invalid direct inputs before review fixes. |
| Fixes | Changed to `valueAsNumber`; decision function now reuses validation. Both have separate commits and retests. |
| Remaining limitations | Local demo only, no shared authoritative inventory or concurrency control; time measurements missing. |
| Residual security risks | Browser storage/workbook can be edited or cleared; not suitable for real booking. |

### 9.2 Release decision
**Decision:** Ready with conditions

This is suitable only as a fictional, local demonstration: T1–T8 now pass on both sides and the two confirmed code defects have regression checks. It is not a real reservation release because local storage and an editable workbook cannot ensure cross-device uniqueness or atomic capacity. Do not use real attendee data or accept real bookings without a server-side authoritative inventory, authorization, and concurrency-safe updates. This decision is AI-assisted and requires student review.

## 10. Reflection

**Student-authored reflection required.** Intentionally left for Tajikossov Nurbolsyn to write in their own words; the assignment prohibits assistant-written reflection. This section is incomplete and must be completed before submission.

**Next improvement:** Student to choose and describe one improvement after writing the reflection.

## 11. AI evidence appendix

### 11.1 Exchange 1
| | |
|---|---|
| Tool and date | Manus coding assistant, 2026-12-07. |
| Exact model | not displayed. |
| Prompt | User asked in Russian to read the SIS assignment, complete it properly and upload the result to GitHub. |
| Output I used | Assistant drafted SeatCheck contract and test cases, then created JS implementation, Calc workbook generator, tests, evidence and report. |
| Problems I found | Initial report write was blocked; early Calc formula produced `#VALUE!` on text capacity; reviewer later found blank numeric coercion and logic validation bypass. |
| Changes I made | Switched to sequential formula checks; fixed blank input and core validation; ran both implementations and reviewed outcomes. |
| Verification sources | Assignment README, provided checker/validator, Node results, Chromium, LibreOffice 24.2.7.2 and local workbook outputs. |

### 11.2 Exchange 2
| | |
|---|---|
| Tool and date | Manus read-only reviewer, 2026-12-07. |
| Exact model | not displayed. |
| Prompt | Exact read-only review request and answer are pasted unedited in §6.1. |
| Output I used | Five candidates across correctness, security, maintainability, testing and failure handling. |
| Problems I found | Finding 4 was initially called plausible by the reviewer, but direct invocation reproduced it as a confirmed contract bypass; finding 2 described absent tests before the shared harness was added. |
| Changes I made | Fixed confirmed blank-capacity and direct-core-validation defects in two separate commits; left local-storage limitation documented. |
| Verification sources | Source files, Node direct call, Chromium blank-capacity test, T1–T8 results and `git status` before/after review. |

### 11.3 Checks kept as FAIL or ERROR
| Check | Why it remains |
|---|---|
| L13 / checker report 8.1 | Phase time was not recorded contemporaneously; inventing numbers would be misleading. |
| L16 / checker report 10 | Personal 150–200-word reflection and next improvement must be written by the student, not the assistant. |
