# Qualivra-Automation — Curriculum Completion

This version completes the requested learning tracks and keeps the existing navigation/UI structure.

## Track coverage

| Track | Lessons | IDs |
|---|---:|---|
| Python for Testers | 39 combined | 101–139 (Python + Python System Design) |
| pytest for Testers | 30 | 201–230 |
| API Automation | 30 | 301–330 |
| Web Automation | 50 | 401–450 |
| Automation Framework | 33 | 501–533 |
| SQL for Testers | 30 | 601–630 |
| Git, Linux & CI/CD | 30 | 701–730 |
| Interview Lab lessons | 30 | 801–830 |
| Playwright | 48 | 901–948 |
| Mock Interview question bank | 197 | 5 experience bands |

## UI wiring

All tracks are imported by `app/learning-app.tsx` and are part of the `LESSONS` map used by the learner UI. Existing track IDs and first-lesson routing are preserved.

## Interview Lab

The mock interview center remains separate from the lesson track and includes the existing experience bands, role selection, interview rounds, practice/simulation modes, timer, answer coach, follow-ups, ratings, skill scoring, recommendations and history.

Performance/JMeter is not included as an interview round, per the requested interview scope.

## Name

User-facing branding is `Qualivra-Automation`. The npm/package-lock package name is `qualivra-automation`.

Legacy `testcraft-*` localStorage keys remain only as migration keys so previously saved browser progress can still be recovered; they are not user-facing branding.
