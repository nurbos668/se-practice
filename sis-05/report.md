# SIS #05 — Report

**Name:** Tajikossov Nurbolsyn  
**Group:** Monday 16:00–19:00  
**Date:** 2026-12-07

Fill in every section. The AI-assisted judgements below are disclosed; the personal reflection is reserved for the student.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | SplitSimple — divides a fictional expense evenly among a whole-number group. |
| Language and stack | Python 3.12, standard library only; command-line interface and unittest. |
| Where it comes from (my own / Smart Campus / other: say what) | New small project created for this SIS; no Smart Campus or private third-party code. |
| Baseline commit — the project brought in unchanged | `a64db57` |
| Assistant (tool) | Manus coding assistant and Manus read-only review subagent. |
| Exact model | not displayed. |
| Where I ran the commands | Ubuntu 24.04 sandbox, Python 3.12.3. |

## 2. Task 1 — baseline and context

### 2.1 Repository map

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/app.py`: `main()` reads total and people, calls calculation, prints a share. |
| Modules | Baseline contains only `app.py`; `calculate_share()` is the core function and `main()` owns terminal I/O. |
| Dependencies (and where declared) | No third-party dependencies; only Python standard library. No dependency manifest. |
| Tests | No baseline test file. Task 7 adds `tests/test_app.py` using `unittest`. |
| Build / run scripts | No packaging/build step. Baseline `README.md` says `python3 app.py`; later updated to document test/lint/syntax commands. |

### 2.2 Commands

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `python3 -m unittest discover -v` | test | yes | fail | Baseline output said `Ran 0 tests` / `NO TESTS RAN`, exit 5. |
| `python3 -m compileall -q app.py` | build | yes | pass | Exit 0; baseline syntax compiles. |
| `printf '100\n4\n' | python3 app.py` | run | yes | pass | Actual output `Each person pays: 25.00`. |
| `ruff check .` | lint | no | missing | `ruff` is not installed/configured; no external linter was claimed. A local dependency-free `lint.py` is added after baseline. |

### 2.3 Baseline output

Actual output from the baseline commands (valid run and zero-person run):

```text
$ python3 -m unittest discover -v
----------------------------------------------------------------------
Ran 0 tests in 0.000s

NO TESTS RAN

$ printf '100\n4\n' | python3 app.py
Total amount: Number of people: Each person pays: 25.00

$ printf '100\n0\n' | python3 app.py
Total amount: Number of people: ZeroDivisionError: float division by zero
```

### 2.4 Weaknesses and missing checks

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | Zero participants trigger an uncaught division-by-zero exception. | Baseline `app.py:6`; captured CLI output in §2.3. | fact |
| 2 | Negative and non-finite expense values are not rejected by the core function. | Baseline test run: `test_R2_negative_total_rejected` and `test_R2_non_finite_total_rejected` failed before mitigation. | fact |
| 3 | There are no baseline automated tests; discovery finds zero. | Baseline command output in §2.3, exit 5. | fact |
| 4 | Text input conversion has no user-facing error handler in the baseline. | Baseline `app.py:10–11` directly call `float()` and `int()` without `try`/`except`. | fact |

### 2.5 Acceptance criteria

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | 100.00 split among 4 people returns 25.00 each. | `test_AC1_even_split`; CLI valid run. |
| AC2 | A zero total divided by a positive group returns zero. | `test_AC2_zero_total_is_allowed`. |
| AC3 | Zero, negative, fractional or non-integer people are rejected. | `test_R1_zero_people_rejected` and `test_R1_fractional_people_rejected`. |
| AC4 | Negative, NaN or infinite expense totals are rejected. | `test_R2_negative_total_rejected`, `test_R2_non_finite_total_rejected`; CLI NaN run. |
| AC5 | Malformed terminal input shows `Invalid input` without an unhandled traceback. | `test_AC5_bad_text_shows_error_without_traceback`; manual `nonsense` input. |

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | Created after the unchanged baseline commit. |
| Does the assistant load it by itself? | no, I pasted the relevant purpose, commands, conventions and forbidden actions into the review prompt. |

### 3.2 What it covers

| Topic | Where in the file |
| --- | --- |
| Purpose | `AGENTS.md` — Purpose |
| Architecture | `AGENTS.md` — Architecture |
| Setup | `AGENTS.md` — Setup |
| Safe commands | `AGENTS.md` — Safe commands |
| Coding conventions | `AGENTS.md` — Coding conventions |
| Test expectations | `AGENTS.md` — Test expectations |
| Forbidden actions | `AGENTS.md` — Forbidden actions |

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

The baseline is a single 16-line `app.py`. `main()` performs parsing, invokes the calculation and formats output at lines 9–12, while the core calculation is already a small function at lines 4–6. Keeping all terminal interaction and calculation in one file is a modest coupling concern if the CLI or another interface grows; for the current one-command demo, the function boundary is adequate and the problem is not severe.

### 4.2 The pattern I evaluated

I evaluated Strategy, which would move calculation methods behind interchangeable strategy objects or functions. It is only useful if the app has multiple real split policies (equal split, weighted split, per-person adjustments). The current project has exactly one arithmetic rule; a Strategy registry would add indirection and files without simplifying a present change.

### 4.3 My decision, before and after

**Decision:** not warranted

Before: one `calculate_share(total, people)` function and one `main()` in `app.py`. After: the same two functions remain; validation was added to `calculate_share()` and terminal errors are handled in `main()` as mitigations, but no pattern or additional architecture was introduced. This keeps the tiny CLI inspectable and avoids a speculative Strategy abstraction. The small single-file coupling remains an explicit trade-off rather than an invented refactoring goal.

### 4.4 The acceptance criteria still hold

Real output after the decision and mitigations:

```text
test_AC1_even_split ... ok
test_AC2_zero_total_is_allowed ... ok
test_AC5_bad_text_shows_error_without_traceback ... ok
test_R1_fractional_people_rejected ... ok
test_R1_zero_people_rejected ... ok
test_R2_negative_total_rejected ... ok
test_R2_non_finite_total_rejected ... ok
test_R2_oversized_integer_total_rejected ... ok
Ran 8 tests in 0.001s
OK
```

## 5. Task 4 — read-only AI risk review

### 5.1 The review

The review ran in a separate read-only subagent task. Its prompt prohibited all file changes and all test/build/run commands; it was given the project scope, baseline commit, and documented commands. The subagent reported that it did not run Git or reproduce runtime behavior. It made no changes. I independently ran checks after that review, including `compileall`; its ignored `__pycache__` directories were visible in the project afterward.

What you sent, exactly:

```text
You must not modify, create, edit, write, delete, format, or rename any files. This is a strictly read-only review of `/home/ubuntu/work/se-practice-sis05/sis-05/project`. Inspect only source and documentation. Do not run tests, lint, compile, or application commands. Do not invent outputs. Review the baseline/final project for candidate risks spanning correctness, maintainability, security, dependency, and agent operations. Return at least five findings, each with category, exact file/path and line or missing check, cause/event/consequence, impact, confidence (confirmed/plausible/unsupported), and a safe verification plan. The current project is a local, fictional-expense Python CLI; `app.py` has a pure calculation function and CLI main; tests use standard-library unittest; commands are `python3 -m unittest discover -s tests -v`, `python3 lint.py`, `python3 -m compileall -q .`, and `python3 app.py`. Dependencies are standard library only. The baseline commit was `a64db57`; later work added AGENTS.md, tests and validation. Confirm which risks you can verify by inspection and explicitly state that you did not reproduce runtime behavior. Return only your review answer; do not interact with Git or the filesystem except read-only inspection.
```

The answer, pasted unedited:

```text
## Read-only review findings

Inspection was limited to source and documentation. I did not run tests, lint, compilation, the CLI, Git commands, or otherwise reproduce runtime behavior. Findings below are inspection-verified code/documentation facts or explicitly labeled plausible consequences—not reproduced runtime results.

1. **Correctness — floating-point money can produce misleading displayed amounts.** `app.py:5–16, 27` accepts binary floating-point values, divides them, then displays each share rounded to two decimal places. For totals that do not divide cleanly into cents, the displayed shares may not add up to the entered total (for example, a three-way split displayed to cents). **Impact:** users of even this fictional demo could interpret individually rounded shares as an exact allocation. **Confidence:** confirmed as a design limitation; no runtime output was reproduced. **Safe verification:** inspect calculation and formatting only, or later run a non-mutating isolated calculation with representative values if execution is authorized; consider documenting the rounding policy or using integer cents/decimal arithmetic.

2. **Correctness — very large participant counts may escape the CLI’s handled-error path.** `app.py:14–16, 20–26` accepts any positive Python integer, but `main()` catches only `ValueError` and `EOFError`. An extreme count may trigger an arithmetic/conversion exception during division that is not caught. **Impact:** an unusual but syntactically valid input could terminate the CLI with a traceback rather than its friendly error path. **Confidence:** plausible; not reproduced. **Safe verification:** inspect Python’s documented numeric conversion/division behavior or, with authorization, exercise a very large positive count in an isolated process; then decide whether to bound inputs or handle the relevant exception.

3. **Correctness — extremely large integer totals may not follow the advertised validation error behavior.** `app.py:7–13` passes integer totals to `math.isfinite`; Python integers are unbounded, while conversion for finite-number checks may exceed floating-point range. The function’s documented validation path raises `ValueError`, but the code does not normalize a possible conversion `OverflowError`. **Impact:** extreme integer input may escape the declared invalid-total error contract. **Confidence:** plausible; not reproduced. **Safe verification:** consult the supported Python-version behavior for `math.isfinite` on oversized integers, or later call the pure function with an oversized integer after execution is authorized; consider catching/normalizing conversion overflow.

4. **Testing/maintainability — important validation and CLI edge cases are not covered by the visible tests.** `tests/test_app.py:10–38` checks NaN and negative totals, zero/fractional people, and malformed numeric text, but does not cover positive/negative infinity, boolean arguments to the pure function, oversized values, EOF handling, or output-rounding/remainder behavior. **Impact:** regressions or mismatches in these boundary behaviors could go unnoticed by the documented test suite. **Confidence:** confirmed gap in the checked-in tests; whether each behavior is a product requirement is unspecified. **Safe verification:** compare test cases with the validation branches in `app.py`; add tests only after clarifying intended edge-case and rounding semantics.

5. **Agent operations/documentation — the listed compile check writes generated bytecode despite being described among safe checks.** `AGENTS.md:15–19` lists `python3 -m compileall -q .` as a safe syntax/build check; `README.md:5–13` repeats it as a check, while `.gitignore:1–3` ignores `__pycache__` and bytecode. `compileall` ordinarily creates or updates bytecode cache files. **Impact:** following the documented check is not filesystem-read-only and can change ignored files; this is relevant to agents or reviewers operating under a no-write constraint. **Confidence:** confirmed from the command’s documented behavior and the repository’s ignore rules; this command was not run. **Safe verification:** check Python’s `compileall` documentation and inspect whether the project’s instructions explicitly mention its generated files; if strict read-only validation is needed, avoid it or use a separately approved no-write approach.

6. **Maintainability — `lint.py` is a narrow formatting check, not a general static or security analysis.** `lint.py:1, 8–21` checks tabs, trailing whitespace, and line length only. **Impact:** treating its PASS result as evidence of correctness, dependency policy, or security would be misleading; the file’s own description is narrow, but its generic “lint” name may invite overinterpretation. **Confidence:** confirmed scope; risk is plausible. **Safe verification:** compare the implemented checks with the intended validation claim in `AGENTS.md:15–25`; clarify in documentation that this command only checks whitespace and line length.

I could verify these risks by inspecting the checked-in source, tests, and documentation. I explicitly did not reproduce any runtime behavior.
```

### 5.2 The findings, investigated

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Cent-rounded float shares may not sum to the entered total | correctness | Inspected `project/app.py:5–16,27`. | confirmed | Code divides floats and formats each share to two decimals; no remainder policy. |
| 2 | Extreme participant count could escape handled-error path | correctness | Inspected `project/app.py:14–16,20–26`. | plausible | No bound is present; reviewer did not reproduce arithmetic/runtime behavior. |
| 3 | Oversized integer amount escaped finite-number validation | correctness | Added a focused regression and ran it before fix. | confirmed | Actual pre-fix run raised `OverflowError: int too large to convert to float` at `math.isfinite`. |
| 4 | Several validation/CLI boundaries were absent from visible tests | maintainability | Compared `project/tests/test_app.py` cases against app branches; added oversized-int test. | confirmed | Before new case, tests omitted oversized integer, infinities, EOF and rounding behavior. |
| 5 | Documented compileall command writes ignored bytecode | agent operations | Ran `python3 -m compileall -q .`, then inspected cache directories. | confirmed | `project/__pycache__/` and `project/tests/__pycache__/` appeared; compile check is not read-only. |
| 6 | Local lint script checks formatting only | maintainability | Inspected `project/lint.py:1,8–21`. | confirmed | It checks tabs, trailing whitespace and line length, not correctness/security. |

## 6. Task 5 — risk register

### 6.1 The register

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | ---: | ---: | ---: | --- | --- | --- |
| R1 | correctness | No positive-count guard → zero people divide by zero → CLI crashes or returns invalid share for negative people. | `project/app.py` | Baseline `100/0` traceback and failing test. | confirmed | 3 | 3 | 9 | Reject bool, non-integer and non-positive counts; handle ValueError. | Student/maintainer | `test_R1_zero_people_rejected`, fractional case and CLI zero input. |
| R2 | correctness | Amount validation does not normalize `math.isfinite` overflow → oversized integer input → uncaught OverflowError escapes the validation contract. | `project/app.py` | Pre-fix negative/NaN tests failed; added oversized-int test raised OverflowError at `math.isfinite`. | confirmed | 2 | 2 | 4 | Require finite non-negative number; normalize `math.isfinite` OverflowError to ValueError. | Student/maintainer | Negative, NaN, and oversized integer tests; CLI NaN. |
| R3 | maintainability | No baseline tests → a later change silently breaks arithmetic → regression reaches user. | `missing: baseline automated tests` | Baseline discovery ran zero tests and exited 5. | confirmed | 2 | 2 | 4 | Add focused unittest regression suite. | Student/maintainer | `python3 -m unittest discover -s tests -v`. |
| R4 | agent operations | Compile command writes ignored bytecode → agent assumes the check is read-only → untracked/ignored cache files appear in the worktree. | `project/AGENTS.md` | `compileall` run created `__pycache__` directories; `.gitignore` excludes them. | confirmed | 2 | 2 | 4 | Document that compileall writes caches and avoid it when strict read-only behavior is required. | Student/maintainer | Check cache directories before and after the documented command. |
| R5 | correctness | Float division followed by cent formatting → individual shares round independently → displayed shares may not equal the entered total. | `project/app.py` | `calculate_share()` returns float and `main()` formats each share with `.2f`. | confirmed | 2 | 2 | 4 | Define/document a rounding and remainder policy before adding money-specific behavior. | Student/maintainer | Decide expected behavior for totals not divisible into cents and add a test. |

### 6.2 The top two for action

1. **R1** — score 9, highest: baseline zero-person CLI run raised `ZeroDivisionError`; a group size of zero is a likely user mistake and blocks the program.
2. **R2** — score 4: baseline R2 tests failed to raise for negative or NaN amount, violating the intended non-negative expense contract. It ties R3/R4/R5 numerically; R2 was selected because invalid amount data directly violates input validation.

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `project/tests/test_app.py`; unittest command runs 8 tests. |
| 1b | Lint or type check | yes | `project/lint.py`; `python3 lint.py` passes. |
| 1c | Build or run from a clean copy | yes | Python source has no install/build; documented `python3 app.py` works. |
| 1d | Pinned dependencies | yes | No third-party dependencies; standard library only. |
| 2a | README accurate | yes | `project/README.md`; test/lint/compile commands run successfully. |
| 2b | Reproducible setup | yes | Python 3.10+; no package installation; commands documented and verified in Python 3.12.3. |
| 2c | AGENTS.md with safe commands and forbidden actions | yes | `project/AGENTS.md`, all seven headings and prohibitions. |
| 3a | CI | no | No CI workflow is configured in this project. |
| 3b | Logging an agent can read | yes | CLI prints success or `Invalid input: ...` to stdout; unittest reports named failures. |
| 3c | Security safeguards | yes | `project/app.py` rejects invalid participant counts and negative/non-finite amounts; no automated secret scanner or dependency audit is configured. |
| 3d | Review gate before merge | yes | AGENTS.md forbids direct main/merge without human approval; repository branch protection was not verified. |

### 7.2 The level and the missing evidence

**Level:** 2

Level 1 is 4/4 and Level 2 is 3/3, so both pass the 80% threshold. Level 3 is 2/4 and is not reached.

**Missing evidence for the next level:** Add a CI workflow that runs tests and lint on each push; add automated secret scanning and an explicit dependency audit workflow. Keep a human review gate enforced by repository settings, not only described in AGENTS.md, and verify branch protection before claiming the full agent-ready level.

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:** I validate that people is a positive integer, reject booleans/fractions, and turn ValueError/EOFError into a concise CLI message. I did not add Strategy classes or external validation libraries; the small pure function and standard library suffice.

The test that fails before the fix:

```text
ERROR: test_R1_zero_people_rejected
ZeroDivisionError: float division by zero
FAIL: test_R1_fractional_people_rejected
AssertionError: ValueError not raised
FAILED (failures=3, errors=1)
```

The diff (`git diff`):

```diff
 def calculate_share(total, people):
     """Return the amount each person pays."""
+    if isinstance(people, bool) or not isinstance(people, int) or people <= 0:
+        raise ValueError("number of people must be a positive integer")
     return total / people
@@
-    total = float(input("Total amount: "))
-    people = int(input("Number of people: "))
-    print(f"Each person pays: {calculate_share(total, people):.2f}")
+    try:
+        total = float(input("Total amount: "))
+        people = int(input("Number of people: "))
+        share = calculate_share(total, people)
+    except (ValueError, EOFError) as error:
+        print(f"Invalid input: {error}")
+        return
+    print(f"Each person pays: {share:.2f}")
```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:** I require a numeric, finite, non-negative total and normalize `math.isfinite` overflow for an oversized integer to the documented `ValueError`. I added a targeted test for the oversized input. I rejected a money package or currency/rounding policy because that would expand the defined feature.

The test that fails before the fix:

```text
ERROR: test_R2_oversized_integer_total_rejected
OverflowError: int too large to convert to float
FAILED (errors=1)
```

The diff (`git diff`):

```diff
 def calculate_share(total, people):
     """Return the amount each person pays."""
-    if (
-        isinstance(total, bool)
-        or not isinstance(total, (int, float))
-        or not math.isfinite(total)
-        or total < 0
-    ):
+    if isinstance(total, bool) or not isinstance(total, (int, float)):
+        raise ValueError("total amount must be a finite, non-negative number")
+    try:
+        is_finite = math.isfinite(total)
+    except OverflowError:
+        is_finite = False
+    if not is_finite or total < 0:
         raise ValueError("total amount must be a finite, non-negative number")
+
+    def test_R2_oversized_integer_total_rejected(self):
+        with self.assertRaises(ValueError):
+            calculate_share(10**10000, 2)
```

### 8.3 The final checks

```text
$ python3 -m unittest discover -s tests -v
Ran 8 tests in 0.001s
OK
$ python3 lint.py
lint: PASS (Python files have no tabs, trailing whitespace or lines over 100 characters)
$ python3 -m compileall -q .
(exit 0)
$ printf '100\n4\n' | python3 app.py
Total amount: Number of people: Each person pays: 25.00
$ printf 'nonsense\n2\n' | python3 app.py
Total amount: Invalid input: could not convert string to float: 'nonsense'
$ printf 'nan\n2\n' | python3 app.py
Total amount: Number of people: Invalid input: total amount must be a finite, non-negative number
$ printf '10\n0\n' | python3 app.py
Total amount: Number of people: Invalid input: number of people must be a positive integer
```

Tests and checks I did not run, and why: `ruff` and `pip-audit` are not installed or configured; there are no external packages to audit. No coverage tool, CI, deployment or secret-scanner was run/configured. The exact project checks above were run locally.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| R1 | 3 | 3 | 9 | 1 | 3 | 3 | Both named R1 tests pass; CLI zero count gives controlled Invalid input message. |
| R2 | 2 | 2 | 4 | 1 | 2 | 2 | Negative, NaN and oversized integer tests pass; oversized integer now raises the documented ValueError. |

Remaining limitations and trade-offs: There is no CI, external security scanner, dependency-audit tool or enforced branch protection. The CLI is local and fictional-only; it does not handle currency precision, multiple currencies, or payment processing. Human review remains required before any merge or real use.

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Add one validation edge case and its regression test to SplitSimple. |
| Isolation (branch or worktree) | Use a dedicated `agent/R<n>` branch or isolated worktree from the reviewed commit. |
| Allowed files | `project/app.py`, `project/tests/test_app.py`, and a narrowly needed test note. |
| Commands | Only `python3 -m unittest discover -s tests -v`, `python3 lint.py`, `python3 -m compileall -q .`. |
| Time limit | Stop after 10 minutes and report partial work rather than expanding scope. |
| Prohibited operations | No secrets, deployments, destructive commands, dependency changes, force push, or edits outside allowed files. |
| Required artifacts | Change summary, reviewed diff, exact test/lint logs, compile result, and residual risk note. |
| Human approval, failure and rollback | Human inspects diff and logs before cherry-pick; on failure discard only the isolated worktree after approval and keep main unchanged. |

### 9.2 Release decision

**Decision:** CONDITIONAL

The seven final unit tests pass, the local lint check passes, compilation succeeds, and the CLI now rejects a zero participant count and non-finite or negative totals with a readable error. R1 fell from 9 to 3 and R2 from 4 to 2 after separately committed mitigations; neither confirmed risk remains at the prohibited score of 6 or higher. The repository reaches readiness Level 2: tests, lint, a reproducible run, dependency discipline, README and AGENTS instructions are present. Release remains conditional because there is no CI, automated secret scanner or dependency-audit workflow, and repository-enforced review settings were not verified. Keep the tool restricted to fictional local demonstrations; do not use it for payments or sensitive records. R3 and R5 also remain documented as regression and malformed-input risks, with tests and CLI handling now reducing their likelihood.

## 10. AI reflection

**Student-authored reflection required (200–300 words).** Intentionally left for Tajikossov Nurbolsyn to write without AI, as required by the assignment. This section is incomplete until the student answers the four questions in their own words.

## 11. AI evidence appendix

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Manus coding assistant, 2026-12-07. |
| Exact model | not displayed. |
| Prompt (summary) | User asked to complete SIS 05 “the same way” as SIS 06 and upload the result; assistant inspected the archive and chose a small local project. |
| Output I used | Created the SplitSimple baseline, README and initial runnable CLI. |
| Problems I found in it | Baseline allowed zero/negative people and had no tests; these were intentionally preserved in the baseline, not hidden. |
| Changes I made | Kept baseline untouched in `a64db57`; later added input guards and tests as separate commits. |
| How I verified it | `git show a64db57`; baseline valid and zero-person CLI runs in §2.3. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Manus read-only review subagent, 2026-12-07. |
| Exact model | not displayed. |
| Prompt (summary) | Exact prompt and answer are pasted verbatim in §5.1; required no file modifications and no invented test output. |
| Output I used | Seven risk candidates across correctness, maintainability, agent operations, security and dependency. |
| Problems I found in it | Reviewer explicitly did not run tests or reproduce runtime behavior; code-inspection candidates needed independent verification. |
| Changes I made | Verified zero, negative and NaN cases with baseline outputs/tests; retained misuse and version-control concerns as plausible. |
| How I verified it | Opened `app.py`, baseline tree/history and tests; checked `git status` after review. |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Manus coding assistant, 2026-12-07. |
| Exact model | not displayed. |
| Prompt (summary) | After R1/R2 tests failed before fixes, the assistant was asked to mitigate each risk separately, preserve the pure function and avoid unnecessary dependencies/patterns. |
| Output I used | Two focused validation changes and named unittest cases; each mitigation has its own commit. |
| Problems I found in it | The first final lint run found one >100-character condition line; it was reformatted before the R2 commit and final passing lint run. |
| Changes I made | Added positive-integer and finite-nonnegative guards, CLI error feedback, tests and dependency-free lint. |
| How I verified it | Pre-fix failure output, per-commit diff, seven passing tests, lint, compileall and CLI outputs in §8. |

### 11.4 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| L14 | The 200–300-word personal AI reflection must be written by the student without the assistant. |
