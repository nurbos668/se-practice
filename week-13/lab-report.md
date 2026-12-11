# Week 13 — Lab report

**Name:** Tajikossov Nurbolsyn
**Group:** Not provided by the student
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | `week-12` |
| Baseline commit — Part 1, step 5 | `7c116bf` |
| Stack (language, framework, test runner) | TypeScript, React 18, Vite 5, Vitest 3.2.4 |
| Test command | `npm test` from `week-13/app/` |
| My GitHub username | `nurbos668` |
| My reviewer's GitHub username (reviews my PR) | Not assigned; no classmate username has been supplied |
| The classmate whose PR I review (GitHub username) | Not supplied; no classmate PR URL has been supplied |
| AI chat for Parts 7–8 (tool) | Manus AI assistant, agent chat |
| Its exact model (with its version, or `not displayed`) | `not displayed` |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | `npm ci` |
| Test command in `app/README.md` | `npm test` |
| What `app/.gitignore` excludes | `.env`, `node_modules/`, `dist/`, and `coverage/` |

The output of `git check-ignore -v week-13/app/.env week-13/app/node_modules`, from the
repository root:

```text
week-13/app/.gitignore:1:.env	week-13/app/.env
week-13/app/.gitignore:4:node_modules/	week-13/app/node_modules
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.4 /tmp/week13-baseline/week-13/app

 ✓ src/booking.test.ts (28 tests) 13ms
 ✓ src/validation.test.ts (6 tests) 7ms
 ✓ src/explain.test.ts (14 tests) 23ms

 Test Files  3 passed (3)
      Tests  48 passed (48)
   Start at  06:15:26
   Duration  474ms (transform 168ms, setup 0ms, collect 256ms, tests 44ms, environment 1ms, prepare 288ms)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | [#15](https://github.com/nurbos668/se-practice/issues/15) | [#16](https://github.com/nurbos668/se-practice/issues/16) |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | At 11:30 with 121 minutes, the page returns `too_long` but only says “A booking can last at most 120 minutes.” It omits the entered duration and next step. | A 121-minute test checks `too_long` but does not pin the full user-facing message. |
| Expected behaviour | Name 121 minutes, state the 120-minute limit, and tell the student to choose 120 or less (or split the booking); retain `too_long` and all booking decisions. | C3 asserts `too_long` and the message naming 121 and 120; C2 (120 minutes) remains `available`. |
| Acceptance criteria | AC2: duration is > 0 and <= 120 minutes. AC6: invalid inputs show understandable feedback. C3 shows new guidance; other cases retain their reason codes. | C3 returns `too_long` with the new message. C2 remains `available`. AC2 and AC6 remain true. |
| Owner (assignee) | `nurbos668` | `nurbos668` |
| Labels | `enhancement` | `test` |
| Status (board column or open / closed) | Open | Open |
| Linked to | #16 links back with “Related to #15” | Related to #15 |

### 3.2 The board

`evidence/issues.png` shows the GitHub issue list with #15 and #16 open and their `enhancement` and `test` labels visible.

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | `fix/duration-feedback` |
| Created from | `week-13` at baseline `7c116bf` |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| `a3e14bf` | Improve the long-duration feedback (#15) | #15 |
| `1b1b8a5` | Add a C3 regression test for the long-duration message (#16) | #16 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| `src/booking.ts` | Changed only the `too_long` message to name the entered duration and recommend 120 minutes or less. | #15 |
| `src/booking.test.ts` | Added C3 assertions for the `too_long` reason and exact 121-minute message. | #16 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | `A booking can last at most 120 minutes.` |
| After (branch) | `121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.` |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | `invalid_time` — Enter a duration from 1 to 120 minutes, with an end no later than 24:00. | `invalid_time` — Enter a duration from 1 to 120 minutes, with an end no later than 24:00. | PASS |
| C2 | 11:30, 120 min; ends 13:30 | `available` | `available` — Room A-101 is available 11:30–13:30. | `available` — Room A-101 is available 11:30–13:30. | PASS |
| C3 | 11:30, 121 min | `too_long`, with the new message | `too_long` — A booking can last at most 120 minutes. | `too_long` — 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less. | PASS |
| C4 | 10:30, 60 min | `overlap` | `overlap` — This request overlaps an existing booking (10:00–11:00). | `overlap` — This request overlaps an existing booking (10:00–11:00). | PASS |
| C5 | 11:30, 60 min; blocked = yes | `room_blocked` | `room_blocked` — Room A-101 is blocked. | `room_blocked` — Room A-101 is blocked. | PASS |
| C6 | 13:00, 60 min; ends when B2 starts | `available` | `available` — Room A-101 is available 13:00–14:00. | `available` — Room A-101 is available 13:00–14:00. | PASS |
| C7 | Run C1–C6, then inspect bookings | `unchanged` | `unchanged` — B1 10:00–11:00; B2 14:00–15:00. | `unchanged` — B1 10:00–11:00; B2 14:00–15:00. | PASS |

### 5.2 The suite on the branch

The regression test (file and test name):

`src/booking.test.ts`, `C3: 121 minutes is too_long and says the limit`.

The test command and its **real** output on the branch:

```text
> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.4 /home/ubuntu/work/se-practice-week13/week-13/app

 ✓ src/validation.test.ts (6 tests) 7ms
 ✓ src/booking.test.ts (29 tests) 13ms
 ✓ src/explain.test.ts (14 tests) 23ms

 Test Files  3 passed (3)
      Tests  49 passed (49)
   Start at  06:11:34
   Duration  458ms (transform 171ms, setup 0ms, collect 261ms, tests 43ms, environment 1ms, prepare 268ms)
```

In the same feature-branch run, `npm run build` completed `tsc && vite build` successfully. Vite 5.4.21 transformed 33 modules and built the production assets.

### 5.3 Before and after

`evidence/before.png` and `evidence/after.png` show the same Room A-101 request at 11:30 for 121 minutes. Only the `too_long` feedback changed. C1–C7 reason codes remained the same and the two fictional bookings remained unchanged.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/nurbos668/se-practice/pull/17 |
| Base ← compare | `week-13` ← `fix/duration-feedback` |
| Title | Improve feedback for 121-minute bookings |
| Issues linked | #15 and #16 |

The description as it stands on GitHub, pasted:

```text
## Problem
Addresses #15 (improve the >120-minute message) and #16 (pin the message with a regression test). For a 121-minute request, the old page returned `too_long` with only a generic limit statement. The new message names 121, states the 120-minute limit, and recommends choosing 120 or less. The reason code and booking decisions are unchanged.

## Changed files
- `week-13/app/src/booking.ts`: update only the `too_long` message to include the requested duration and next step.
- `week-13/app/src/booking.test.ts`: add C3 asserting `too_long` and the complete 121-minute message.

## Test evidence
- `npm test`: 49 tests passed across 3 files.
- `npm run build`: TypeScript and Vite production build passed.
- Manual UI run: C1–C7 passed before and after; reason codes stayed the same, the C3 message changed, and C7 still showed B1 10:00–11:00 and B2 14:00–15:00.

Before:
![C3 before the message change](https://raw.githubusercontent.com/nurbos668/se-practice/week-13/week-13/evidence/before.png)

After:
![C3 after the message change](https://raw.githubusercontent.com/nurbos668/se-practice/week-13/week-13/evidence/after.png)

## Risks
The change affects user-facing text only for the existing `too_long` result. It does not change the ordered booking rules or fixed fictional bookings. No credentials, external data, or new dependencies are introduced.
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | Not assigned; the student has not supplied a classmate username |

No classmate review comments or decision have been posted. PR #17 remains open. No approval is claimed.

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** not received — no peer review yet

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | Not supplied; the student has not provided a classmate PR URL |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** not given — no classmate PR was supplied

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.

Use the following diff as the full scope. Report one concise, concrete finding or explicit no-finding conclusion per reviewer. Do not claim a risk is introduced if it is pre-existing or contradicted by the diff. Provide file and line references where applicable.

diff --git a/week-13/app/src/booking.test.ts b/week-13/app/src/booking.test.ts
index b2cd1b3..26b4bb4 100644
--- a/week-13/app/src/booking.test.ts
+++ b/week-13/app/src/booking.test.ts
@@ -128,6 +128,11 @@ test('T4: zero duration is invalid_time', () => {
 test('T5: 121 minutes is too_long', () => {
   expect(contractDecision(690, 121)).toMatchObject({ isAvailable: false, reasonCode: 'too_long' });
 });
+test('C3: 121 minutes is too_long and says the limit', () => {
+  const result = contractDecision(690, 121);
+  expect(result.reasonCode).toBe('too_long');
+  expect(result.message).toBe('121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.');
+});
 test('T6: past start is past_time', () => {
   expect(contractDecision(480, 30)).toMatchObject({ isAvailable: false, reasonCode: 'past_time' });
 });
diff --git a/week-13/app/src/booking.ts b/week-13/app/src/booking.ts
index 34b976a..0d5007a 100644
--- a/week-13/app/src/booking.ts
+++ b/week-13/app/src/booking.ts
@@ -67,7 +67,7 @@ export function checkAvailability(request: AvailabilityRequest): AvailabilityResult {
   const messages: Record<AvailabilityReason, string> = {
     invalid_time: 'Enter a duration from 1 to 120 minutes, with an end no later than 24:00.',
     past_time: 'Choose a start time later than now.',
-    too_long: 'A booking can last at most 120 minutes.',
+    too_long: `${durationMinutes} minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.`,
    room_blocked: 'Room A-101 is blocked.',
    overlap: `This request overlaps an existing booking${bookings.find(b => start < b.end && end > b.start) ? ` (${formatTime(bookings.find(b => start < b.end && end > b.start)!.start)}–${formatTime(bookings.find(b => start < b.end && end > b.start)!.end)})` : ''}.`,
    available: `Room A-101 is available ${formatTime(start)}–${formatTime(end)}.`,
```

The answer, unedited:

```text
**Security reviewer — No finding (low).** The only new behavior interpolates `durationMinutes` into a user-facing message in `booking.ts`; the diff shows no HTML/SQL/command context or permission/secret change.

**Performance reviewer — No finding (low).** The change only formats the duration in the `too_long` message; no repeated work or material regression is evident in the diff.

**Test reviewer — No finding (low).** `booking.test.ts:133–137` adds a case asserting both the `too_long` reason and the exact message for 121 minutes; no concrete missing-case defect is evident from this scoped change.
```

### 8.2 The findings, classified

The AI returned three no-finding conclusions rather than defects. I checked the code, tests, and rendering before classifying them. The new value is numeric input rendered as React text, and the 120-minute boundary test remains present.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | No introduced security issue: the value is interpolated into a plain-text message; no secret or permission change. | `src/booking.ts:53,70`; `src/App.tsx:57` | low | confirmed | Checked integer validation and JSX text interpolation; the diff adds no HTML, command, or permission path. |
| performance | No material performance regression: the change is scalar formatting in the existing message record. | `src/booking.ts:67-75` | low | confirmed | Compared the diff; rule order and booking scans are unchanged, and only the message string is interpolated. |
| tests | No specific coverage gap for this change: C3 asserts the reason and full text; the 120-minute boundary remains tested. | `src/booking.test.ts:35-36,131-135` | low | confirmed | Read both assertions and reran the branch suite; 49 tests passed. |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
This is a planning-only chat simulation for an assignment. Do not inspect, edit, run commands, create a branch, open a PR, or claim that any test has been run. Send the following prompt verbatim to yourself as the task framing, then use the real project file list and test command below to draft a bounded plan. Return a concrete proposed task spec with goal, allowed files, allowed commands, runtime, isolated sandbox, forbidden actions, required outputs, human approval and rollback. Do not invent a diff or test output; state these are outputs the hypothetical agent must produce after the task is actually run.

Exact deck prompt:
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Real project file list:
- week-13/app/.gitignore
- week-13/app/AGENTS.md
- week-13/app/README.md
- week-13/app/index.html
- week-13/app/package-lock.json
- week-13/app/package.json
- week-13/app/src/App.tsx
- week-13/app/src/booking.test.ts
- week-13/app/src/booking.ts
- week-13/app/src/explain.test.ts
- week-13/app/src/explain.ts
- week-13/app/src/index.css
- week-13/app/src/main.tsx
- week-13/app/src/validation.test.ts
- week-13/app/src/validation.ts
- week-13/app/tsconfig.json
- week-13/app/vite.config.ts

Project test command: `npm test` (run from `week-13/app`). The only files the task should permit changes to are `week-13/app/src/booking.test.ts` and, only if strictly needed, `week-13/app/src/booking.ts`. Use Issue #16 as the goal, fictional data only, and no production access.
```

The answer, unedited:

```text
## Proposed bounded background-agent task spec

**Task framing (verbatim):** “Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.”

**Goal:** Address Issue #16 in the booking functionality of `week-13/app`, using the issue’s stated acceptance criteria as the scope. Use fictional test data only; do not access production systems or data. If Issue #16’s acceptance criteria are unavailable or do not clearly map to the booking functionality, stop and report the blocker rather than guessing.

**Allowed files:**
- `week-13/app/src/booking.test.ts` — permitted for focused test additions or changes.
- `week-13/app/src/booking.ts` — permitted only if strictly needed to satisfy the Issue #16 acceptance criteria and the focused tests.

All other repository files are read-only. Do not add dependencies or modify configuration, lockfiles, documentation, or unrelated tests.

**Allowed actions and commands:** Inspect repository files and relevant repository guidance; make focused edits only in the permitted files; run the project’s local test command, `npm test`, from `week-13/app`. Do not run commands that access production or external services. Any additional command must be limited to repository inspection or local validation and must not broaden scope.

**Runtime and isolation:** Hard stop at 121 minutes. Work in an isolated sandbox on a dedicated feature branch created for this hypothetical run; do not change the shared/default branch. Use fictional data exclusively. If isolation cannot be confirmed, stop without editing.

**Forbidden actions:** No production access or production data; no deployment; no merge; no changes outside the allowed files; no broad refactors, dependency changes, unrelated cleanup, or destructive operations; no claiming that tests passed unless the local test command was actually run and its output recorded.

**Required outputs after the task is actually run:** A reviewable diff; the actual `npm test` output (or a clear report of its failure); and a concise PR description covering the Issue #16 objective, changes, tests and any limitations. These are expected hypothetical-agent deliverables, not outputs produced here. No diff or test output is asserted in this planning-only response.

**Approval and rollback:** Require explicit human review and approval before any merge. The agent must not merge or deploy. If the task exceeds scope, cannot meet acceptance criteria, or fails validation, stop and report status; discard or revert only the task’s isolated-branch changes after preserving the reviewable diff and failure details, subject to human direction.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | Issue #16: a C3 regression test for 121 minutes asserts `too_long` and the requested message while C2 at 120 minutes remains `available`. |
| Allowed files | `week-13/app/src/booking.test.ts`; `week-13/app/src/booking.ts` only if strictly required. |
| Allowed commands | Read-only `git status`, `git diff`, `git show`; `npm test` from `week-13/app`; `git diff --check`. Local commands only. |
| Runtime limit | 20 minutes. The AI suggested 121 minutes; I reduced it because this focused test task does not need two hours and 121 minutes is the input duration, not a reasonable task runtime. |
| Sandbox | Isolated temporary sandbox and dedicated feature branch based on `week-13`; fictional test data only. |
| Forbidden | Secrets, keys, tokens, `.env`, production systems/data, external service access, deployment, dependencies, unrelated files, direct pushes or merges into `main` or `week-13`, and any merge by the agent. |
| Must return | A dedicated branch, reviewable diff, actual `npm test` logs (or failure), and a PR description with Issue #16, changes, tests, risks, and limitations. Do not claim unrun tests. |
| Human approval | A classmate reviews; the repository owner answers comments and approves any merge only after every gate is yes. The agent never approves or merges. |
| Rollback | Preserve the diff and test logs for review. If out of scope or failing, keep target branches untouched and discard the isolated branch only after the owner confirms the artifacts are saved. |

### 9.3 The merge gate

**Met:** `no` — two required human-review gates are not met.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | Issues #15 and #16 are open and linked in PR #17; #16 links back to #15. |
| Diff is focused; no secrets or unrelated changes | yes | `evidence/fix.diff` contains only `src/booking.ts` and `src/booking.test.ts`; no secrets or unrelated files were added. |
| Required tests pass and evidence is visible | yes | 49 tests and the production build passed; C1–C7 before/after and screenshots are recorded. |
| Reviewer questions are answered | no | No classmate review or comments have been supplied or posted. |
| Human reviewer approves before merge | no | PR #17 is open and has no review decision; no classmate reviewer has been assigned. |

**Decision:** NO MERGE

| | |
| --- | --- |
| Merge commit (if merged) | Not applicable — no merge was made. |
| Blocker and next step (if NO MERGE) | No classmate reviewer or classmate PR URL has been supplied. Keep PR #17 open. The student must identify a course classmate, request review, answer real comments, review that classmate’s PR personally, then rerun tests and reevaluate all five gates. |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
* 92b1cd7 week-13: document workflow and AI use
* a805427 week-13: record issue and change evidence
* 7c116bf week-13: baseline with README and .gitignore
* ac44d72 Add gitignore
* 1da3a24 Add name and group
* 2a0025d Initial commit
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #15 and #16 |
| Branch | `fix/duration-feedback` |
| Commit IDs | `a3e14bf`, `1b1b8a5` |
| Pull request | [#17](https://github.com/nurbos668/se-practice/pull/17), base `week-13` |
| Reviewer | Not assigned; no peer-review activity is claimed |
| Test result | 49/49 tests passed; build passed; C1–C7 reason codes unchanged |
| Final merge status | OPEN — NO MERGE; reviewer gates remain no |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| A1 | The 121-minute regression test is on the unmerged fix branch in PR #17. It is not copied into `week-13` because the human-review merge gate is not met. |
| E3 | There is no real screenshot of PR review comments and replies because no classmate review has happened. |
| L1 | The reviewer username and the classmate whose PR I review have not been supplied. |
| L7 | No classmate has reviewed PR #17; comments, answers, and a decision cannot be recorded. |
| L8 | No classmate PR URL or student-authored review comments and decision have been supplied. |
| L13 | The required 80–150-word reflection must be written by the student without the assistant. |

The separate submission validator returned 13 PASS and 1 FAIL (D12): the reviewer username and classmate PR URL are missing. I did not invent either value.

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->
