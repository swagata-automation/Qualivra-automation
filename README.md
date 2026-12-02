# Qualivra-Automation — QA Automation Academy

Qualivra-Automation is a learner-first QA automation curriculum UI designed for a beginner tester who wants to grow into an industry-ready automation engineer.

## Screens

- **Learning path** — the overall QA automation journey and language architecture.
- **Learn Automation** — the student learning workspace. Tracks are intentionally separated inside the workspace.
- **Lesson Studio** — a separate author/review workspace so creator controls never overlap with student learning.

## Automation tracks

1. Python for Testers
2. pytest for Testers
3. API Automation
4. Web Automation (tool-neutral browser automation)
5. Playwright (dedicated framework track)
6. Automation Framework Engineering

## Framework Engineering module

The framework track covers:

- Framework thinking and project structure
- pytest fixtures and browser setup
- Configuration and test data
- Logging and failure evidence
- Page Object Model
- Shared API clients and utilities
- Parallel execution and flaky-test strategy
- Git, CI/CD and quality gates

## Java-ready architecture

The curriculum is intentionally language-neutral at the concept level. Web Automation is intentionally tool-neutral; Playwright has its own dedicated framework track. Python is the first implementation language. Java can later be added as another implementation track with the same concepts mapped to Java + JUnit/Selenium/Playwright.

The learner should therefore understand both:

> **the testing principle** and **the language/framework implementation**.

## Ownership & license

Copyright © 2026 Qualivra-Automation project owner. All rights reserved.

Qualivra-Automation is **proprietary software and original educational content**. Publicly viewing this repository does not grant permission to copy, redistribute, repackage, sell, or reuse the project or its original curriculum/content in another product.

See [`LICENSE`](./LICENSE) and [`COPYRIGHT.md`](./COPYRIGHT.md) for the project terms. Third-party dependencies remain under their respective licenses.

## Run locally

Requires Node.js 20.9+.

```bash
npm install
npm run dev
```

Open the local Next.js development URL shown by the terminal.

## Progress

Lesson completion is stored in the browser's localStorage so the prototype does not require a backend yet.

## v8 curriculum additions

The learner experience now includes three additional tracks under Learn Automation:

- SQL for Testers: SELECT, JOINs, defect investigation, aggregation/subqueries, and safe database checks in automation.
- Git, Linux & CI/CD: Git workflow, branches/PRs, Linux terminal skills, environment variables/secrets, and CI basics.
- Interview Lab: framework explanation, QA coding, flaky-test debugging, QA system design, and a high-bar mock interview.

The tracks use the same lesson model as the existing Python/pytest/API/Web/Framework modules: beginner explanation, visual model, tester use cases, code walkthrough, problem, hint, solution, interview questions, mistakes, and a memory rule.

## v9 Assessment Center

- Topic-aware knowledge checks across Python, pytest, API, Web, SQL and framework engineering.
- Easy/Medium/Hard questions with explanations after submission.
- Readiness score and review guidance.
- Mock interview prompts with a structured-answer coach.
- Assessment Center is a separate screen from Learning Path, Learn Automation, and Lesson Studio.

## Deploying Qualivra-Automation

### Local

```bash
npm install
npm run dev
```

### GitHub

Create an empty GitHub repository, then from this project folder:

```bash
git init
git add .
git commit -m "feat: Qualivra-Automation QA automation academy"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Do not commit secrets or API keys. Keep `.env*` files out of the repository unless they contain only safe example values.

### Vercel

1. Sign in to Vercel with GitHub.
2. Add New -> Project.
3. Import the Qualivra-Automation GitHub repository.
4. Keep Framework Preset as Next.js.
5. Use the default build command (`next build`) and output settings.
6. Deploy.

After the first deployment, pushes to the connected GitHub branch can trigger new deployments.
