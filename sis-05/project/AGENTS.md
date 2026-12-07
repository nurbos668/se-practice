# Agent instructions — SplitSimple

## Purpose
Split one fictional, non-negative expense evenly among a positive whole number of people. This is a local learning CLI, not payment software.

## Architecture
- `app.py`: `calculate_share` business rule, terminal input and output.
- `tests/test_app.py`: standard-library automated behavior tests.
- `lint.py`: dependency-free whitespace and line-length check.
- `README.md`: setup and user commands.

## Setup
Requires Python 3.10+ and only the standard library. No install step or build step is needed. Work from `project/`.

## Safe commands
- Tests: `python3 -m unittest discover -s tests -v`
- Lint: `python3 lint.py`
- Syntax/build check: `python3 -m compileall -q .` (there is no packaging/build artifact)
- Run the CLI: `python3 app.py`

## Coding conventions
Keep the core calculation as a small pure function; reject invalid amounts and participant counts with `ValueError`; keep terminal I/O in `main`; use descriptive names and standard-library-only code; format output to two decimal places.

## Test expectations
Run all three checks above before finishing a change. Add or update a named test for each behavior change; confirm it fails before a relevant fix when practical. Do not report a check as passing unless it was run.

## Forbidden actions
- Never commit secrets, credentials, confidential data or real personal data.
- Never deploy this demo to production or use it to collect or process real payments.
- Never run destructive commands (including recursive deletion, force-reset, or destructive cleanup) without explicit human authorization.
- Never add, upgrade or remove dependencies without human review; prefer the Python standard library.
- Do not commit directly to `main`, merge a pull request, or publish a release without human approval.
