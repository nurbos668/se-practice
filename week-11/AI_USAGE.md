# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
The code, prompt experiment, review and tests were performed by AI tools in this session. The student remains responsible for independent review and the personal reflection before final course submission.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Manus coding assistant | not displayed | Feature implementation, test generation, and two focused review fixes (Tasks 3 and 7) | `app/src/booking.ts`, `app/src/App.tsx`, `app/src/index.css`, `app/src/explain.ts`, `app/src/explain.test.ts` |
| Manus LLM proxy | `gpt-6-luna` | Three prompt variants tested on the same three fictional JSON cases; results recorded in §5 | No project files directly; outputs recorded in `lab-report.md` |
| Manus read-only review subagent | not displayed | Read-only agentic review (Task 6); supplied review findings copied into `lab-report.md` | No files; it was instructed not to edit |
| Manus coding assistant | not displayed | Review-finding fixes and regression tests (Task 7) | `app/src/App.tsx`, `app/src/explain.ts`, `app/src/explain.test.ts` |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** no — Manus inspected and tested these changes, but the student still needs to do an independent review before submission.

**No API key, token or provider call is anywhere in `app/src/`:** yes.

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no change afterwards:** yes — it was a read-only subagent task; the working tree was clean before review, and no reviewer edits were reported.

**I labelled every finding in §7.3 after verifying it myself:** no — Manus verified and labelled the findings; the student should independently confirm them.

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes — `gpt-6-luna` was used for the three prompt comparison calls; a separate Manus review subagent performed the read-only review.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes — the reported test runs are actual terminal output. The prompt answers and review text are copied from their calls.

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the assistant:** not attested by the student; please verify this yourself before submission.

**Anything I accepted from the AI without fully understanding it:**
The student has not yet confirmed full understanding of the implementation; please review `availabilityReason`, timeout handling, strict output validation, and the UI invalidation logic before submitting.

Signed: student signature pending  
Date: 2026-11-30 (prepared by AI; student sign-off pending)
