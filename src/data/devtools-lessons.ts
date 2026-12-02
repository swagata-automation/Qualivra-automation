export const devtoolsLessons = [
  {id:701,title:"Git Basics",subtitle:"Save, compare and share automation work safely",duration:"18 min",emoji:"🌿",analogy:"Git is like a time machine for your project. You can save a known version, see what changed, and return to an earlier point when something goes wrong.",simple:"Git tracks changes to files so teams can collaborate and recover safely.",whyTester:["Share automation code","Review changes","Create branches for work","Recover from mistakes"],visual:[{label:"Change",value:"edit",detail:"modify code"},{label:"Stage",value:"add",detail:"choose changes"},{label:"Commit",value:"save",detail:"checkpoint"},{label:"Push",value:"share",detail:"remote repo"}],code:`git status\ngit add tests/login_test.py\ngit commit -m "Add login test"\ngit push origin feature/login-test`,codeExplain:[{line:"git status",meaning:"See what changed and what Git is tracking."},{line:"git add ...",meaning:"Select the change for the next commit."},{line:"git commit -m ...",meaning:"Create a named local checkpoint."},{line:"git push ...",meaning:"Send your committed changes to the remote repository."}],testerProblem:"You changed checkout tests. Write the four Git commands you would use to inspect, stage, commit and push the work.",testerHint:"Use status, add, commit and push in that order.",testerSolution:`git status\ngit add tests/checkout_test.py\ngit commit -m "Add checkout test"\ngit push origin feature/checkout-test`,interview:["What is a commit?","git pull vs git fetch?","Why use branches?","What would you do if you committed a secret?"],mistakes:["Committing secrets","Huge unclear commits","Working directly on main without team policy","Ignoring git status"],remember:"A good automation engineer can explain not only how tests run, but how code moves safely through a team.",next:"Next, learn branches, pull requests and merge conflicts."},
  {id:702,title:"Branches & Pull Requests",subtitle:"Work like a team without breaking main",duration:"20 min",emoji:"🌱",analogy:"A branch is a separate workbench. You can build your test there, ask teammates to review it, then merge it into the shared project when it is ready.",simple:"Branches isolate changes; pull requests provide review and controlled integration.",whyTester:["Develop features safely","Review automation code","Keep main stable","Explain team workflow in interviews"],visual:[{label:"main",value:"stable",detail:"shared branch"},{label:"feature",value:"work",detail:"your change"},{label:"PR",value:"review",detail:"team feedback"},{label:"Merge",value:"integrate",detail:"approved"}],code:`git switch -c feature/payment-tests\ngit add tests/payment_test.py\ngit commit -m "Add payment coverage"\ngit push -u origin feature/payment-tests`,codeExplain:[{line:"git switch -c ...",meaning:"Create and move to a new branch."},{line:"git add / commit",meaning:"Save the feature as a reviewable checkpoint."},{line:"git push -u ...",meaning:"Publish the branch so a pull request can be opened."}],testerProblem:"Create a branch named feature/search-tests and push it after committing your search test.",testerHint:"Use switch -c, then add, commit and push -u.",testerSolution:`git switch -c feature/search-tests\ngit add tests/search_test.py\ngit commit -m "Add search test"\ngit push -u origin feature/search-tests`,interview:["What is a pull request?","How do you resolve a merge conflict?","What should a tester review in an automation PR?","Why should main stay green?"],mistakes:["Merging unreviewed changes","Resolving conflicts without understanding the code","Ignoring failing CI checks"],remember:"Automation quality includes collaboration: readable changes, review, green checks and a clean history.",next:"Next, learn Linux commands that help you run and debug tests in CI environments."},
  {id:703,title:"Linux for Testers",subtitle:"Navigate, inspect and run tests in a terminal",duration:"18 min",emoji:"🐧",analogy:"A terminal is a text-based way to talk to a computer. You can move around folders, inspect files, start tests and read logs without a graphical interface.",simple:"Linux commands let testers work effectively on CI servers, containers and remote environments.",whyTester:["Run tests in CI","Inspect logs","Find files and processes","Debug environment problems"],visual:[{label:"Where am I?",value:"pwd",detail:"current folder"},{label:"See files",value:"ls",detail:"directory"},{label:"Read",value:"cat",detail:"file content"},{label:"Run",value:"pytest",detail:"tests"}],code:`pwd\nls -la\ncd tests\npytest -q\ncat report.log`,codeExplain:[{line:"pwd",meaning:"Show the current working directory."},{line:"ls -la",meaning:"List files, including hidden files, with details."},{line:"cd tests",meaning:"Move into the tests directory."},{line:"pytest -q",meaning:"Run pytest with quieter output."},{line:"cat report.log",meaning:"Read a log file in the terminal."}],testerProblem:"You are on a CI server. You need to enter the tests folder, run the login tests, and inspect a log file.",testerHint:"Use cd, pytest with a selection option, and cat.",testerSolution:`cd tests\npytest -q -k login\ncat report.log`,interview:["Why do QA engineers need Linux?","How do you inspect a log file?","How do you find the current directory?","What would you check if a test passes locally but fails in CI?"],mistakes:["Assuming CI has the same environment as local","Ignoring file permissions","Reading only the last error without context"],remember:"When automation fails in CI, your terminal and logs are often your first debugging tools.",next:"Next, learn environment variables, secrets and safe configuration."},
  {id:704,title:"Environment Variables & Secrets",subtitle:"Keep configuration flexible and credentials safe",duration:"20 min",emoji:"🔐",analogy:"A house key should not be taped to the front door. A secret like a password should not be hard-coded into a public repository either.",simple:"Environment variables let the same tests run against different environments without storing secrets in source code.",whyTester:["Switch dev/stage environments","Protect credentials","Configure CI jobs","Explain secure automation practices"],visual:[{label:"Code",value:"same",detail:"test logic"},{label:"ENV",value:"STAGE",detail:"target"},{label:"Secret",value:"token",detail:"outside git"},{label:"CI",value:"inject",detail:"runtime"}],code:`import os\n\nBASE_URL = os.environ["BASE_URL"]\nAPI_TOKEN = os.environ["API_TOKEN"]\n\nprint(BASE_URL)\n# Never print API_TOKEN`,codeExplain:[{line:'os.environ["BASE_URL"]',meaning:"Read the target environment from the process configuration."},{line:'os.environ["API_TOKEN"]',meaning:"Read a secret supplied securely at runtime."},{line:"# Never print API_TOKEN",meaning:"Avoid leaking credentials into logs."}],testerProblem:"Write Python configuration that reads TEST_ENV and BASE_URL from environment variables.",testerHint:"Use os.environ with the variable names.",testerSolution:`import os\n\ntest_env = os.environ["TEST_ENV"]\nbase_url = os.environ["BASE_URL"]`,interview:["Why not hard-code passwords?","What is an environment variable?","How would you manage secrets in CI?","What is the difference between config and test data?"],mistakes:["Committing .env files with secrets","Printing tokens in logs","Using production credentials in local examples"],remember:"Keep test logic in code and environment-specific values outside the code whenever possible.",next:"Next, learn how CI uses these pieces to run automation automatically."},
  {id:705,title:"CI Basics",subtitle:"Make tests run automatically when code changes",duration:"22 min",emoji:"🚦",analogy:"CI is like a robot teammate that checks the project every time someone proposes a change. It runs the agreed checks and tells the team if something broke.",simple:"Continuous Integration automatically builds and tests changes so problems are found early.",whyTester:["Run regression tests on every change","Prevent broken automation from merging","Publish test reports","Understand CI failures in interviews"],visual:[{label:"Push",value:"code",detail:"developer change"},{label:"CI",value:"run",detail:"pipeline starts"},{label:"Tests",value:"pytest",detail:"checks"},{label:"Gate",value:"pass/fail",detail:"merge decision"}],code:`python -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml`,codeExplain:[{line:"pip install ...",meaning:"Install the project's dependencies in the CI environment."},{line:"pytest -q ...",meaning:"Run automated tests and create machine-readable results."}],testerProblem:"Describe a CI pipeline for a Python test project in five steps.",testerHint:"Think checkout, install, configure, test, report.",testerSolution:`1. Checkout the code.\n2. Install dependencies.\n3. Load safe environment configuration.\n4. Run pytest.\n5. Publish results and fail the pipeline when required tests fail.`,interview:["What is CI?","What should happen when an automation test fails in CI?","What is a quality gate?","How would you reduce feedback time?"],mistakes:["Ignoring failed tests","Making pipelines too slow without prioritization","Publishing no evidence","Allowing secrets in logs"],remember:"CI turns automation from 'something I can run' into a team safety net that runs consistently.",next:"DevTools module complete. Next: interview lab — explain, solve and debug like a real QA Automation candidate."},
{
  "id": 706,
  "title": "Git basics",
  "subtitle": "Understand repositories, commits and working trees",
  "duration": "20 min",
  "emoji": "🌱",
  "analogy": "Imagine a delivery team: Git basics is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "Git basics is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Git",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the git basics workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the git basics workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the git basics workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the git basics workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around git basics. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use git basics in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 707,
  "title": "Branches",
  "subtitle": "Isolate work safely for features and fixes",
  "duration": "20 min",
  "emoji": "🌿",
  "analogy": "Imagine a delivery team: Branches is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "Branches is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Branches",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the branches workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the branches workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the branches workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the branches workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around branches. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use branches in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 708,
  "title": "Pull requests",
  "subtitle": "Review automation changes as a team",
  "duration": "20 min",
  "emoji": "🔎",
  "analogy": "Imagine a delivery team: Pull requests is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "Pull requests is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Pull",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the pull requests workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the pull requests workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the pull requests workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the pull requests workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around pull requests. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use pull requests in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 709,
  "title": "Merge conflicts",
  "subtitle": "Resolve competing changes without losing test behavior",
  "duration": "20 min",
  "emoji": "⚔️",
  "analogy": "Imagine a delivery team: Merge conflicts is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "Merge conflicts is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Merge",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the merge conflicts workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the merge conflicts workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the merge conflicts workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the merge conflicts workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around merge conflicts. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use merge conflicts in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 710,
  "title": "Merge vs rebase",
  "subtitle": "Choose a clean integration strategy",
  "duration": "20 min",
  "emoji": "🔀",
  "analogy": "Imagine a delivery team: Merge vs rebase is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "Merge vs rebase is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Merge",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the merge vs rebase workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the merge vs rebase workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the merge vs rebase workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the merge vs rebase workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around merge vs rebase. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use merge vs rebase in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 711,
  "title": ".gitignore",
  "subtitle": "Keep generated files, secrets and local artifacts out of Git",
  "duration": "20 min",
  "emoji": "🚫",
  "analogy": "Imagine a delivery team: .gitignore is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": ".gitignore is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": ".gitignore",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the .gitignore workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the .gitignore workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the .gitignore workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the .gitignore workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around .gitignore. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use .gitignore in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 712,
  "title": "Git history and bisect",
  "subtitle": "Find when a regression was introduced",
  "duration": "20 min",
  "emoji": "🕵️",
  "analogy": "Imagine a delivery team: Git history and bisect is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "Git history and bisect is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Git",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the git history and bisect workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the git history and bisect workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the git history and bisect workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the git history and bisect workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around git history and bisect. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use git history and bisect in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 713,
  "title": "Linux filesystem",
  "subtitle": "Navigate directories and inspect files on CI hosts",
  "duration": "20 min",
  "emoji": "🐧",
  "analogy": "Imagine a delivery team: Linux filesystem is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "Linux filesystem is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Linux",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the linux filesystem workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the linux filesystem workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the linux filesystem workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the linux filesystem workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around linux filesystem. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use linux filesystem in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 714,
  "title": "Permissions",
  "subtitle": "Understand chmod, ownership and executable scripts",
  "duration": "20 min",
  "emoji": "🔐",
  "analogy": "Imagine a delivery team: Permissions is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "Permissions is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Permissions",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the permissions workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the permissions workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the permissions workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the permissions workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around permissions. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use permissions in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 715,
  "title": "Processes and jobs",
  "subtitle": "Inspect, stop and diagnose running automation",
  "duration": "20 min",
  "emoji": "⚙️",
  "analogy": "Imagine a delivery team: Processes and jobs is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "Processes and jobs is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Processes",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the processes and jobs workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the processes and jobs workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the processes and jobs workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the processes and jobs workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around processes and jobs. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use processes and jobs in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 716,
  "title": "grep, tail and log analysis",
  "subtitle": "Find the useful line in a huge CI log",
  "duration": "20 min",
  "emoji": "🔍",
  "analogy": "Imagine a delivery team: grep, tail and log analysis is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "grep, tail and log analysis is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "grep,",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the grep, tail and log analysis workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the grep, tail and log analysis workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the grep, tail and log analysis workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the grep, tail and log analysis workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around grep, tail and log analysis. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use grep, tail and log analysis in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 717,
  "title": "Pipes and redirection",
  "subtitle": "Combine commands to transform and inspect output",
  "duration": "20 min",
  "emoji": "🔗",
  "analogy": "Imagine a delivery team: Pipes and redirection is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "Pipes and redirection is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Pipes",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the pipes and redirection workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the pipes and redirection workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the pipes and redirection workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the pipes and redirection workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around pipes and redirection. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use pipes and redirection in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 718,
  "title": "curl for API debugging",
  "subtitle": "Reproduce service calls from a terminal",
  "duration": "20 min",
  "emoji": "🌐",
  "analogy": "Imagine a delivery team: curl for API debugging is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "curl for API debugging is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "curl",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the curl for api debugging workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the curl for api debugging workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the curl for api debugging workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the curl for api debugging workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around curl for api debugging. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use curl for api debugging in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 719,
  "title": "Exit codes",
  "subtitle": "Make scripts communicate pass/fail to CI",
  "duration": "20 min",
  "emoji": "🚦",
  "analogy": "Imagine a delivery team: Exit codes is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "Exit codes is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Exit",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the exit codes workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the exit codes workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the exit codes workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the exit codes workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around exit codes. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use exit codes in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 720,
  "title": "Shell scripting for QA",
  "subtitle": "Automate repeatable environment and test commands",
  "duration": "20 min",
  "emoji": "📜",
  "analogy": "Imagine a delivery team: Shell scripting for QA is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "Shell scripting for QA is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Shell",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the shell scripting for qa workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the shell scripting for qa workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the shell scripting for qa workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the shell scripting for qa workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around shell scripting for qa. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use shell scripting for qa in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 721,
  "title": "Environment variables",
  "subtitle": "Configure tests without editing source",
  "duration": "20 min",
  "emoji": "🌍",
  "analogy": "Imagine a delivery team: Environment variables is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "Environment variables is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Environment",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the environment variables workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the environment variables workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the environment variables workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the environment variables workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around environment variables. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use environment variables in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 722,
  "title": "GitHub Actions",
  "subtitle": "Build a CI workflow for automation",
  "duration": "20 min",
  "emoji": "🐙",
  "analogy": "Imagine a delivery team: GitHub Actions is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "GitHub Actions is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "GitHub",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the github actions workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the github actions workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the github actions workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the github actions workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around github actions. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use github actions in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 723,
  "title": "Jenkins pipelines",
  "subtitle": "Understand controller/agent based CI execution",
  "duration": "20 min",
  "emoji": "🧰",
  "analogy": "Imagine a delivery team: Jenkins pipelines is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "Jenkins pipelines is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Jenkins",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the jenkins pipelines workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the jenkins pipelines workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the jenkins pipelines workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the jenkins pipelines workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around jenkins pipelines. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use jenkins pipelines in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 724,
  "title": "CI artifacts",
  "subtitle": "Preserve reports, screenshots and logs after a run",
  "duration": "20 min",
  "emoji": "📦",
  "analogy": "Imagine a delivery team: CI artifacts is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "CI artifacts is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "CI",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the ci artifacts workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the ci artifacts workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the ci artifacts workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the ci artifacts workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around ci artifacts. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use ci artifacts in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 725,
  "title": "CI caching",
  "subtitle": "Speed up dependency installation safely",
  "duration": "20 min",
  "emoji": "⚡",
  "analogy": "Imagine a delivery team: CI caching is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "CI caching is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "CI",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the ci caching workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the ci caching workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the ci caching workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the ci caching workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around ci caching. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use ci caching in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 726,
  "title": "CI secrets",
  "subtitle": "Inject credentials without exposing them",
  "duration": "20 min",
  "emoji": "🔐",
  "analogy": "Imagine a delivery team: CI secrets is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "CI secrets is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "CI",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the ci secrets workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the ci secrets workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the ci secrets workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the ci secrets workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around ci secrets. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use ci secrets in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 727,
  "title": "Quality gates",
  "subtitle": "Block bad changes while allowing useful feedback",
  "duration": "20 min",
  "emoji": "🚦",
  "analogy": "Imagine a delivery team: Quality gates is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "Quality gates is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Quality",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the quality gates workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the quality gates workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the quality gates workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the quality gates workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around quality gates. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use quality gates in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 728,
  "title": "Scheduled regression",
  "subtitle": "Run broader suites on a schedule",
  "duration": "20 min",
  "emoji": "🕐",
  "analogy": "Imagine a delivery team: Scheduled regression is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "Scheduled regression is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Scheduled",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the scheduled regression workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the scheduled regression workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the scheduled regression workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the scheduled regression workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around scheduled regression. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use scheduled regression in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 729,
  "title": "Deployment-aware testing",
  "subtitle": "Run smoke checks after deployment",
  "duration": "20 min",
  "emoji": "🚀",
  "analogy": "Imagine a delivery team: Deployment-aware testing is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "Deployment-aware testing is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Deployment-aware",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the deployment-aware testing workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the deployment-aware testing workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the deployment-aware testing workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the deployment-aware testing workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around deployment-aware testing. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use deployment-aware testing in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 730,
  "title": "End-to-end QA pipeline",
  "subtitle": "Connect checkout, build, test, report and gate",
  "duration": "20 min",
  "emoji": "🏁",
  "analogy": "Imagine a delivery team: End-to-end QA pipeline is part of the route from a developer change to trustworthy feedback. A broken handoff can make a good test look broken.",
  "simple": "End-to-end QA pipeline is an engineering practice around source control, Linux or CI/CD that makes automation repeatable and team-friendly.",
  "whyTester": [
    "Run automation on real CI infrastructure",
    "Debug failures outside the local machine",
    "Work safely with branches, secrets and artifacts",
    "Understand delivery pipelines in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "End-to-end",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "set -e\npython -m pip install -r requirements.txt\npytest -q --junitxml=reports/results.xml\nexit $?",
  "codeExplain": [
    {
      "line": "set -e",
      "meaning": "Understand this step as part of the end-to-end qa pipeline workflow."
    },
    {
      "line": "python -m pip install -r requirements.txt",
      "meaning": "Understand this step as part of the end-to-end qa pipeline workflow."
    },
    {
      "line": "pytest -q --junitxml=reports/results.xml",
      "meaning": "Understand this step as part of the end-to-end qa pipeline workflow."
    },
    {
      "line": "exit $?",
      "meaning": "Understand this step as part of the end-to-end qa pipeline workflow."
    }
  ],
  "testerProblem": "A pipeline is failing around end-to-end qa pipeline. Give a practical troubleshooting sequence.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Describe the command or pipeline step, what success/failure means, and what evidence should be preserved for debugging.",
  "interview": [
    "How would you use end-to-end qa pipeline in QA automation?",
    "What could fail in CI?",
    "What logs or artifacts would you inspect?",
    "How would you secure this workflow?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "When debugging CI, compare environment, command, inputs, permissions, dependencies, logs and artifacts before changing test code.",
  "next": "Next, apply this idea in a realistic tester scenario."
}
];
