# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
The student remains responsible for checking the accuracy, testing, and integrity of this submission.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Manus coding assistant (implementation agent) | Exact model not displayed; Manus sandbox | Implemented the code-based contract after receiving the assignment prompt and contract. | `app/src/booking.ts`, `app/src/App.tsx`, `app/src/booking.test.ts`, `app/src/validation.ts`, `app/src/validation.test.ts` |
| Low-code builder AI | Not used; no suitable builder account/access was available. | No low-code build. | None |
| Manus comparison assistant | Exact model not displayed; Manus sandbox | Answered the exact comparison prompt using the supplied code results, security observations, timing limitation, and no-low-code disclosure. | `lab-report.md` §9.2 (chat answer pasted) |
| Manus assistant | Exact model not displayed | Drafted and completed report/disclosure text from observed project and test evidence. | `lab-report.md`, `AI_USAGE.md`, `lowcode/README.md`, `submission.yml` |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** No — the assistant reviewed the source; the student still needs to personally inspect it.

**The contract and T1–T8's expected results were committed before either build:** yes.

**No booking rule was changed to make one build pass:** yes.

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes.

**I tested only my own builds and my own account in §8:** yes — only the sandbox-local code build was tested; no external app or account was accessed.

**I labelled every claim in §9.3 after checking it myself:** yes — the assistant checked the listed claims against the local UI run, audit output, and repository files; the student should review these labels before submission.

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes — a separate Manus implementation agent changed the code, and a separate Manus comparison assistant produced the §9.2 answer. Exact model identifiers were not displayed.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes — the baseline test/install output is from the recorded run; all numeric test/audit results were obtained from actual runs.

**Anything I accepted from the AI without fully understanding it:** The student has not yet confirmed personal understanding of the implementation or report. Before submission, review `booking.ts`, `validation.ts`, the test table, the audit findings, and the checker results.

**Student signature:** Pending student review and signature.
**Date:** 2026-12-08
