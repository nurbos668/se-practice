# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**). This submission was substantially prepared with AI assistance. The student must independently inspect and approve the technical judgements and write the personal reflection before treating the submission as complete.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Manus coding assistant | not displayed | Project scaffolding, tests, mitigations, report and disclosure drafts | `project/app.py`, `project/tests/test_app.py`, `project/lint.py`, `project/AGENTS.md`, `project/README.md`, `project/.gitignore`, `report.md`, `submission.yml`, this file |
| Manus read-only review subagent | not displayed | Read-only candidate risk review (Task 4) | none; prompt explicitly prohibited file modifications |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed no change afterwards:** yes

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** no — these checks were performed by the assistant in this session; the student still needs to inspect them independently.

**Every change to `project/` was reviewed by me as a diff before I accepted it:** no — the assistant inspected diffs, but student review is still required.

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:** I pasted the relevant instructions and constraints into the reviewer prompt; automatic loading was not assumed.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement, written by me:** no — the report currently contains AI-drafted judgements, and §10 is intentionally reserved for the student. The student must personally review, revise and approve their judgements and write the reflection without AI.

**Every output in report.md was pasted from a real run, unedited:** yes — the reported command output excerpts and pre-fix failures came from recorded runs; the read-only reviewer did not claim runtime output.

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes — only the student name/ID supplied for this assignment are included in the required declaration; no unrelated personal/confidential data or credentials are included.

**Anything I accepted from the AI without fully understanding it:**
The initial assistant-generated risk scores and report wording are drafts, not student-approved conclusions. The student should inspect the associated code, outputs and diffs before submission. No AI-generated personal reflection was accepted.

**Student signature:** pending student review (not signed by assistant)  
**Date prepared:** 2026-12-07
