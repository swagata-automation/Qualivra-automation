export type PytestLesson = {
  id: number;
  title: string;
  subtitle: string;
  duration: string;
  emoji: string;
  analogy: string;
  simple: string;
  whyTester: string[];
  visual: { label: string; value: string; detail: string }[];
  code: string;
  codeExplain: { line: string; meaning: string }[];
  testerProblem: string;
  testerHint: string;
  testerSolution: string;
  interview: string[];
  mistakes: string[];
  remember: string;
  next: string;
};

export const pytestLessons: PytestLesson[] = [
  {
    id: 201,
    title: "Your first pytest test",
    subtitle: "Turn a Python check into a real automated test",
    duration: "15 min",
    emoji: "🧪",
    analogy: "Imagine a teacher checking an answer sheet. The teacher needs a clear question, an expected answer, and a pass/fail rule. pytest gives your Python checks a structure so a test runner can discover and report them.",
    simple: "pytest is a Python testing framework. You write functions that contain checks, and pytest finds those tests, runs them, and reports what passed or failed.",
    whyTester: ["Create repeatable regression tests", "Get clear pass/fail results instead of reading print statements", "Run one test, a file, a folder, or a complete suite", "Build the foundation for fixtures, parametrization and automation frameworks"],
    visual: [
      { label: "File", value: "test_*.py", detail: "pytest discovers it" },
      { label: "Test", value: "test_...()", detail: "one scenario" },
      { label: "Check", value: "assert", detail: "pass/fail rule" },
      { label: "Runner", value: "pytest", detail: "executes tests" }
    ],
    code: `def add(a, b):\n    return a + b\n\ndef test_addition():\n    result = add(2, 3)\n    assert result == 5`,
    codeExplain: [
      { line: "def add(a, b):", meaning: "This is normal application/helper code that returns a result." },
      { line: "def test_addition():", meaning: "pytest recognizes a test function because its name starts with test_." },
      { line: "result = add(2, 3)", meaning: "The test performs the action and stores the actual result." },
      { line: "assert result == 5", meaning: "The assertion is the expected-result check. If it is false, the test fails." }
    ],
    testerProblem: "Write a pytest test for a function is_valid_email(email) that returns True for a valid email. Your test should verify that is_valid_email('tester@example.com') is True.",
    testerHint: "Create a function named test_valid_email and use assert with is True.",
    testerSolution: `def test_valid_email():\n    assert is_valid_email("tester@example.com") is True`,
    interview: ["What is pytest?", "How does pytest discover tests?", "What is an assertion?", "Why is assert better than print() for automated verification?", "How would you run one pytest test?"],
    mistakes: ["Naming tests without the test_ convention", "Using print instead of an assertion", "Writing tests that depend on execution order", "Testing several unrelated behaviors in one test"],
    remember: "A pytest test should perform an action, make an assertion, and give the runner a clear pass/fail result.",
    next: "Real suites repeat setup. Fixtures let pytest prepare and clean up things your tests need."
  },
  {
    id: 202,
    title: "Assertions",
    subtitle: "Tell the test exactly what success means",
    duration: "12 min",
    emoji: "🎯",
    analogy: "A security guard does not ask 'Did something happen?' They check a rule: 'Does this person have a valid pass?' An assertion is your test's rule for deciding whether the result is acceptable.",
    simple: "An assertion compares an actual result with an expected condition. A false assertion fails the test and gives you a signal that something is wrong.",
    whyTester: ["Validate UI text, URLs, API status codes and database values", "Make expected behavior explicit", "Prevent false-positive tests", "Create useful failure messages"],
    visual: [
      { label: "Actual", value: "200", detail: "what system returned" },
      { label: "Expected", value: "200", detail: "what should happen" },
      { label: "Assert", value: "==", detail: "compare" },
      { label: "Result", value: "PASS", detail: "if condition is true" }
    ],
    code: `status_code = 200\nmessage = "Login successful"\n\nassert status_code == 200\nassert "successful" in message`,
    codeExplain: [
      { line: "status_code = 200", meaning: "This represents the actual value received from the system." },
      { line: "assert status_code == 200", meaning: "The test expects exactly HTTP 200." },
      { line: 'assert "successful" in message', meaning: "The test checks that important text exists without requiring the entire message to match." }
    ],
    testerProblem: "An API returns status 201 and message 'User created successfully'. Write two assertions: one for status and one that checks 'created' appears in the message.",
    testerHint: "Use == for the exact status and the in operator for the important word.",
    testerSolution: `assert status == 201\nassert "created" in message.lower()`,
    interview: ["What makes a good assertion?", "When would you use == versus in?", "How do you avoid brittle assertions?", "What information should a failure message provide?"],
    mistakes: ["Asserting implementation details instead of behavior", "Checking too much in one assertion", "Using exact full-text matching when only a key phrase matters", "Forgetting to assert the important outcome"],
    remember: "Every automated test needs a clear definition of success.",
    next: "When many tests need the same setup, fixtures remove duplication and keep tests clean."
  },
  {
    id: 203,
    title: "Fixtures",
    subtitle: "Prepare reusable test setup and cleanup",
    duration: "18 min",
    emoji: "🧰",
    analogy: "Before a cooking class, someone puts ingredients and tools on every student's table. A fixture does something similar: it prepares a known starting point before the test and can clean things afterward.",
    simple: "A pytest fixture is reusable setup code that tests can request by naming it as a function argument. Fixtures can also handle cleanup and control scope.",
    whyTester: ["Create browser/page/API clients", "Prepare test data", "Log in before tests when appropriate", "Clean up temporary data and resources", "Avoid copying setup into every test"],
    visual: [
      { label: "Fixture", value: "setup", detail: "prepare" },
      { label: "Test", value: "use it", detail: "focus on behavior" },
      { label: "Yield", value: "resource", detail: "hand it over" },
      { label: "Cleanup", value: "teardown", detail: "finish safely" }
    ],
    code: `import pytest\n\n@pytest.fixture\ndef user():\n    return {"name": "tester", "active": True}\n\ndef test_user_is_active(user):\n    assert user["active"] is True`,
    codeExplain: [
      { line: "@pytest.fixture", meaning: "Marks the function below as a fixture that pytest can inject into tests." },
      { line: "def user():", meaning: "The fixture prepares reusable test data." },
      { line: "return {...}", meaning: "The fixture gives the test a ready-to-use user object." },
      { line: "def test_user_is_active(user):", meaning: "Because the test asks for user, pytest supplies the fixture result automatically." }
    ],
    testerProblem: "Create a fixture called api_status that returns 200, then write a test that receives api_status and asserts it equals 200.",
    testerHint: "Put @pytest.fixture above the fixture and use api_status as the test function argument.",
    testerSolution: `import pytest\n\n@pytest.fixture\ndef api_status():\n    return 200\n\ndef test_api_status(api_status):\n    assert api_status == 200`,
    interview: ["What is a fixture?", "Why use fixtures instead of setup code in every test?", "What does fixture scope mean?", "How would you use a fixture for a browser or API client?", "What is the difference between setup and teardown?"],
    mistakes: ["Putting business assertions inside generic fixtures", "Making fixtures too large and difficult to understand", "Using the wrong scope for expensive resources", "Creating hidden dependencies between tests"],
    remember: "Fixtures prepare the world; tests verify the behavior.",
    next: "Now make one test run against many inputs without copy-pasting the test."
  },
  {
    id: 204,
    title: "Parametrization",
    subtitle: "Run one test with many test-data combinations",
    duration: "16 min",
    emoji: "🔢",
    analogy: "Instead of writing ten nearly identical exam questions, you create one question and give it ten different values. Parametrization does that for tests.",
    simple: "pytest.mark.parametrize lets you run the same test function multiple times with different input values.",
    whyTester: ["Test valid and invalid login combinations", "Cover boundary values", "Run many API inputs efficiently", "Keep test code small while increasing coverage"],
    visual: [
      { label: "One test", value: "test_login", detail: "same behavior" },
      { label: "Data", value: "admin / guest", detail: "different inputs" },
      { label: "Runs", value: "2+", detail: "separate cases" },
      { label: "Report", value: "each case", detail: "clear failures" }
    ],
    code: `import pytest\n\n@pytest.mark.parametrize("role, allowed", [\n    ("admin", True),\n    ("guest", False),\n])\ndef test_access(role, allowed):\n    assert check_access(role) is allowed`,
    codeExplain: [
      { line: "@pytest.mark.parametrize(\"role, allowed\", [...])", meaning: "Give pytest a set of input/expected-value pairs." },
      { line: '("admin", True)', meaning: "First test case: admin should be allowed." },
      { line: '("guest", False)', meaning: "Second test case: guest should not be allowed." },
      { line: "def test_access(role, allowed):", meaning: "pytest supplies each pair to the same test function." },
      { line: "assert check_access(role) is allowed", meaning: "Verify the actual result matches the expected result for each case." }
    ],
    testerProblem: "Parametrize a test for status codes 200, 201 and 400 with expected values True, True and False for a function is_success(status).",
    testerHint: "Create three tuples inside the parametrize list.",
    testerSolution: `@pytest.mark.parametrize("status, expected", [\n    (200, True),\n    (201, True),\n    (400, False),\n])\ndef test_is_success(status, expected):\n    assert is_success(status) is expected`,
    interview: ["Why use parametrization?", "How does it improve test coverage?", "When would you use parametrization versus separate tests?", "How do you give parameterized cases readable IDs?"],
    mistakes: ["Putting unrelated scenarios into one parameterized test", "Using unclear data that makes failures hard to understand", "Forgetting that each parameter set should be independently meaningful"],
    remember: "One behavior + many meaningful inputs = a strong candidate for parametrization.",
    next: "Good tests also need organization. Markers and test selection help you run smoke, regression and API groups."
  },
  {
    id: 205,
    title: "Markers & test selection",
    subtitle: "Run the right tests at the right time",
    duration: "14 min",
    emoji: "🏷️",
    analogy: "A library puts labels on books so you can quickly find science books, children's books or reference books. Test markers label tests so teams can select the right group.",
    simple: "pytest markers attach labels to tests. Teams can use them to select groups such as smoke, regression, API or slow tests.",
    whyTester: ["Run fast smoke tests after every build", "Run broader regression suites before release", "Separate slow tests from quick checks", "Make CI pipelines faster and easier to control"],
    visual: [
      { label: "Test", value: "login", detail: "behavior" },
      { label: "Marker", value: "@smoke", detail: "label" },
      { label: "Command", value: "-m smoke", detail: "select" },
      { label: "CI", value: "fast", detail: "feedback" }
    ],
    code: `import pytest\n\n@pytest.mark.smoke\ndef test_login():\n    assert login("tester", "secret") is True\n\n@pytest.mark.regression\ndef test_password_reset():\n    assert reset_password("tester") is True`,
    codeExplain: [
      { line: "@pytest.mark.smoke", meaning: "Label this test as part of the smoke suite." },
      { line: "def test_login():", meaning: "The test itself stays focused on one behavior." },
      { line: "@pytest.mark.regression", meaning: "Label a broader regression scenario." },
      { line: "pytest -m smoke", meaning: "At the command line, this selects tests marked smoke." }
    ],
    testerProblem: "You have tests marked smoke and regression. Which command should you use to run only smoke tests? Which command runs regression tests?",
    testerHint: "pytest uses -m followed by the marker expression.",
    testerSolution: `pytest -m smoke\npytest -m regression`,
    interview: ["What are pytest markers?", "How would you run only smoke tests?", "How would you organize smoke versus regression?", "Why is test selection important in CI?"],
    mistakes: ["Creating too many meaningless markers", "Using marker names inconsistently", "Making smoke suites too large and slow", "Forgetting to register custom markers in project configuration"],
    remember: "Markers turn a large test suite into selectable test groups.",
    next: "The final foundation is clean reporting and failure debugging so a CI failure tells you what happened, not just that something failed."
  },
  {
    id: 206,
    title: "Reports, debugging & framework habits",
    subtitle: "Make failures useful to the whole team",
    duration: "18 min",
    emoji: "🔎",
    analogy: "If a mechanic says 'the car is broken' and walks away, that is not useful. A good automation failure tells you what was tested, what was expected, what happened, and where to look next.",
    simple: "Professional automation is not only about making tests pass. It is about making failures understandable, reproducible and actionable.",
    whyTester: ["Debug CI failures faster", "Separate product bugs from automation bugs", "Create readable logs and reports", "Keep tests stable and maintainable as the suite grows"],
    visual: [
      { label: "Failure", value: "What?", detail: "test + case" },
      { label: "Evidence", value: "Why?", detail: "actual/expected" },
      { label: "Context", value: "Where?", detail: "logs/screenshots" },
      { label: "Action", value: "Fix", detail: "reproduce" }
    ],
    code: `def test_login_message():\n    actual = login("tester", "wrong")\n    expected = "Invalid credentials"\n\n    assert actual == expected, (\n        f"Expected: {expected!r}; Actual: {actual!r}"\n    )`,
    codeExplain: [
      { line: "actual = login(\"tester\", \"wrong\")", meaning: "Capture what the system actually returned." },
      { line: 'expected = "Invalid credentials"', meaning: "State the behavior the test expects." },
      { line: "assert actual == expected, (...) ", meaning: "If the assertion fails, include useful context in the failure output." },
      { line: "f\"Expected: ... Actual: ...\"", meaning: "An f-string creates a readable diagnostic message using the current values." }
    ],
    testerProblem: "A login test fails because the actual message is 'Invalid username or password' while the expected message is 'Invalid credentials'. Write an assertion with a useful failure message that shows both values.",
    testerHint: "Use assert actual == expected, followed by an f-string describing Expected and Actual.",
    testerSolution: `assert actual == expected, (\n    f"Expected: {expected!r}; Actual: {actual!r}"\n)`,
    interview: ["How do you debug a failed automation test?", "How do you decide whether a failure is a product bug or automation bug?", "What makes an automation framework maintainable?", "What evidence would you capture for a UI failure?", "How should tests behave in CI?"],
    mistakes: ["Retrying every failure without understanding the cause", "Ignoring flaky tests", "Using sleeps everywhere instead of proper waits", "Writing tests that pass locally but depend on local machine state", "Logging secrets such as passwords or tokens"],
    remember: "A professional test does not only say FAIL. It leaves enough evidence for the next person to understand and reproduce the problem.",
    next: "You are ready to connect pytest with API testing, Playwright/Selenium, test data and CI/CD."
  },
{
  "id": 207,
  "title": "Test discovery",
  "subtitle": "Understand naming rules and collection",
  "duration": "20 min",
  "emoji": "🔎",
  "analogy": "pytest is the test coordinator. Test discovery is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "Test discovery is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Test",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the test discovery workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the test discovery workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the test discovery workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the test discovery workflow."
    }
  ],
  "testerProblem": "Design a pytest example for test discovery. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for test discovery?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 208,
  "title": "Test classes",
  "subtitle": "Group related tests without creating unnecessary state",
  "duration": "20 min",
  "emoji": "🧱",
  "analogy": "pytest is the test coordinator. Test classes is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "Test classes is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Test",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the test classes workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the test classes workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the test classes workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the test classes workflow."
    }
  ],
  "testerProblem": "Design a pytest example for test classes. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for test classes?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 209,
  "title": "Fixtures scopes",
  "subtitle": "Choose function, class, module or session scope",
  "duration": "20 min",
  "emoji": "🎯",
  "analogy": "pytest is the test coordinator. Fixtures scopes is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "Fixtures scopes is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Fixtures",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the fixtures scopes workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the fixtures scopes workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the fixtures scopes workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the fixtures scopes workflow."
    }
  ],
  "testerProblem": "Design a pytest example for fixtures scopes. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for fixtures scopes?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 210,
  "title": "conftest.py",
  "subtitle": "Share fixtures without importing them everywhere",
  "duration": "20 min",
  "emoji": "🗂️",
  "analogy": "pytest is the test coordinator. conftest.py is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "conftest.py is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "conftest.py",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the conftest.py workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the conftest.py workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the conftest.py workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the conftest.py workflow."
    }
  ],
  "testerProblem": "Design a pytest example for conftest.py. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for conftest.py?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 211,
  "title": "Parametrization advanced",
  "subtitle": "Cover combinations without copy-paste",
  "duration": "20 min",
  "emoji": "🧮",
  "analogy": "pytest is the test coordinator. Parametrization advanced is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "Parametrization advanced is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Parametrization",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the parametrization advanced workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the parametrization advanced workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the parametrization advanced workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the parametrization advanced workflow."
    }
  ],
  "testerProblem": "Design a pytest example for parametrization advanced. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for parametrization advanced?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 212,
  "title": "Markers",
  "subtitle": "Select smoke, regression and feature tests",
  "duration": "20 min",
  "emoji": "🏷️",
  "analogy": "pytest is the test coordinator. Markers is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "Markers is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Markers",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the markers workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the markers workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the markers workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the markers workflow."
    }
  ],
  "testerProblem": "Design a pytest example for markers. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for markers?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 213,
  "title": "Skip and xfail",
  "subtitle": "Represent known environment or expected failures honestly",
  "duration": "20 min",
  "emoji": "🚦",
  "analogy": "pytest is the test coordinator. Skip and xfail is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "Skip and xfail is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Skip",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the skip and xfail workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the skip and xfail workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the skip and xfail workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the skip and xfail workflow."
    }
  ],
  "testerProblem": "Design a pytest example for skip and xfail. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for skip and xfail?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 214,
  "title": "Monkeypatch",
  "subtitle": "Control dependencies safely in unit-style tests",
  "duration": "20 min",
  "emoji": "🪄",
  "analogy": "pytest is the test coordinator. Monkeypatch is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "Monkeypatch is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Monkeypatch",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the monkeypatch workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the monkeypatch workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the monkeypatch workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the monkeypatch workflow."
    }
  ],
  "testerProblem": "Design a pytest example for monkeypatch. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for monkeypatch?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 215,
  "title": "tmp_path and temp data",
  "subtitle": "Create isolated temporary files",
  "duration": "20 min",
  "emoji": "📁",
  "analogy": "pytest is the test coordinator. tmp_path and temp data is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "tmp_path and temp data is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "tmp_path",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the tmp_path and temp data workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the tmp_path and temp data workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the tmp_path and temp data workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the tmp_path and temp data workflow."
    }
  ],
  "testerProblem": "Design a pytest example for tmp_path and temp data. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for tmp_path and temp data?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 216,
  "title": "capsys",
  "subtitle": "Validate CLI output when appropriate",
  "duration": "20 min",
  "emoji": "🖥️",
  "analogy": "pytest is the test coordinator. capsys is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "capsys is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "capsys",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the capsys workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the capsys workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the capsys workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the capsys workflow."
    }
  ],
  "testerProblem": "Design a pytest example for capsys. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for capsys?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 217,
  "title": "Exception testing",
  "subtitle": "Prove expected errors are raised correctly",
  "duration": "20 min",
  "emoji": "🧯",
  "analogy": "pytest is the test coordinator. Exception testing is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "Exception testing is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Exception",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the exception testing workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the exception testing workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the exception testing workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the exception testing workflow."
    }
  ],
  "testerProblem": "Design a pytest example for exception testing. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for exception testing?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 218,
  "title": "Warnings",
  "subtitle": "Treat important warnings as test signals",
  "duration": "20 min",
  "emoji": "⚠️",
  "analogy": "pytest is the test coordinator. Warnings is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "Warnings is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Warnings",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the warnings workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the warnings workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the warnings workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the warnings workflow."
    }
  ],
  "testerProblem": "Design a pytest example for warnings. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for warnings?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 219,
  "title": "Mocks",
  "subtitle": "Replace expensive or unstable dependencies",
  "duration": "20 min",
  "emoji": "🎭",
  "analogy": "pytest is the test coordinator. Mocks is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "Mocks is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Mocks",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the mocks workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the mocks workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the mocks workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the mocks workflow."
    }
  ],
  "testerProblem": "Design a pytest example for mocks. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for mocks?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 220,
  "title": "Mock call assertions",
  "subtitle": "Verify how collaborators were used",
  "duration": "20 min",
  "emoji": "🔎",
  "analogy": "pytest is the test coordinator. Mock call assertions is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "Mock call assertions is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Mock",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the mock call assertions workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the mock call assertions workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the mock call assertions workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the mock call assertions workflow."
    }
  ],
  "testerProblem": "Design a pytest example for mock call assertions. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for mock call assertions?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 221,
  "title": "API tests with pytest",
  "subtitle": "Build reusable request fixtures and assertions",
  "duration": "20 min",
  "emoji": "🔌",
  "analogy": "pytest is the test coordinator. API tests with pytest is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "API tests with pytest is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "API",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the api tests with pytest workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the api tests with pytest workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the api tests with pytest workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the api tests with pytest workflow."
    }
  ],
  "testerProblem": "Design a pytest example for api tests with pytest. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for api tests with pytest?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 222,
  "title": "UI tests with pytest",
  "subtitle": "Combine browser fixtures with readable scenarios",
  "duration": "20 min",
  "emoji": "🌐",
  "analogy": "pytest is the test coordinator. UI tests with pytest is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "UI tests with pytest is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "UI",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the ui tests with pytest workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the ui tests with pytest workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the ui tests with pytest workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the ui tests with pytest workflow."
    }
  ],
  "testerProblem": "Design a pytest example for ui tests with pytest. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for ui tests with pytest?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 223,
  "title": "Database fixtures",
  "subtitle": "Prepare and clean database state safely",
  "duration": "20 min",
  "emoji": "🗄️",
  "analogy": "pytest is the test coordinator. Database fixtures is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "Database fixtures is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Database",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the database fixtures workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the database fixtures workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the database fixtures workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the database fixtures workflow."
    }
  ],
  "testerProblem": "Design a pytest example for database fixtures. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for database fixtures?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 224,
  "title": "Test ordering",
  "subtitle": "Avoid hidden order dependencies",
  "duration": "20 min",
  "emoji": "↕️",
  "analogy": "pytest is the test coordinator. Test ordering is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "Test ordering is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Test",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the test ordering workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the test ordering workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the test ordering workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the test ordering workflow."
    }
  ],
  "testerProblem": "Design a pytest example for test ordering. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for test ordering?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 225,
  "title": "Parallel pytest",
  "subtitle": "Use workers safely with isolated data",
  "duration": "20 min",
  "emoji": "⚡",
  "analogy": "pytest is the test coordinator. Parallel pytest is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "Parallel pytest is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Parallel",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the parallel pytest workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the parallel pytest workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the parallel pytest workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the parallel pytest workflow."
    }
  ],
  "testerProblem": "Design a pytest example for parallel pytest. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for parallel pytest?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 226,
  "title": "Retry strategy",
  "subtitle": "Distinguish flaky infrastructure from product failures",
  "duration": "20 min",
  "emoji": "🔁",
  "analogy": "pytest is the test coordinator. Retry strategy is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "Retry strategy is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Retry",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the retry strategy workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the retry strategy workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the retry strategy workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the retry strategy workflow."
    }
  ],
  "testerProblem": "Design a pytest example for retry strategy. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for retry strategy?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 227,
  "title": "JUnit XML and reports",
  "subtitle": "Publish machine-readable CI results",
  "duration": "20 min",
  "emoji": "📊",
  "analogy": "pytest is the test coordinator. JUnit XML and reports is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "JUnit XML and reports is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "JUnit",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the junit xml and reports workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the junit xml and reports workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the junit xml and reports workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the junit xml and reports workflow."
    }
  ],
  "testerProblem": "Design a pytest example for junit xml and reports. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for junit xml and reports?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 228,
  "title": "Logging and failure evidence",
  "subtitle": "Capture useful context without secrets",
  "duration": "20 min",
  "emoji": "📝",
  "analogy": "pytest is the test coordinator. Logging and failure evidence is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "Logging and failure evidence is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Logging",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the logging and failure evidence workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the logging and failure evidence workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the logging and failure evidence workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the logging and failure evidence workflow."
    }
  ],
  "testerProblem": "Design a pytest example for logging and failure evidence. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for logging and failure evidence?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 229,
  "title": "Coverage and quality",
  "subtitle": "Use coverage as a signal, not a vanity metric",
  "duration": "20 min",
  "emoji": "📈",
  "analogy": "pytest is the test coordinator. Coverage and quality is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "Coverage and quality is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Coverage",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the coverage and quality workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the coverage and quality workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the coverage and quality workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the coverage and quality workflow."
    }
  ],
  "testerProblem": "Design a pytest example for coverage and quality. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for coverage and quality?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 230,
  "title": "pytest capstone",
  "subtitle": "Build a maintainable API/UI regression suite",
  "duration": "20 min",
  "emoji": "🏆",
  "analogy": "pytest is the test coordinator. pytest capstone is a coordination rule that keeps the suite predictable instead of turning every test into a one-off script.",
  "simple": "pytest capstone is a pytest practice that makes automated tests easier to organize, execute and maintain.",
  "whyTester": [
    "Build repeatable regression suites",
    "Reduce duplicated test code",
    "Run targeted tests locally and in CI",
    "Explain pytest design decisions in interviews"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "pytest",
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
  "code": "import pytest\n\n@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])\ndef test_status(status, expected):\n    assert (200 <= status < 300) is expected",
  "codeExplain": [
    {
      "line": "import pytest",
      "meaning": "Understand this step as part of the pytest capstone workflow."
    },
    {
      "line": "@pytest.mark.parametrize(\"status, expected\", [(200, True), (201, True), (400, False)])",
      "meaning": "Understand this step as part of the pytest capstone workflow."
    },
    {
      "line": "def test_status(status, expected):",
      "meaning": "Understand this step as part of the pytest capstone workflow."
    },
    {
      "line": "    assert (200 <= status < 300) is expected",
      "meaning": "Understand this step as part of the pytest capstone workflow."
    }
  ],
  "testerProblem": "Design a pytest example for pytest capstone. Explain setup, assertion, cleanup and how you would run it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Use pytest features to keep test intent clear, isolate setup, parameterize repeated cases, and collect useful evidence on failure.",
  "interview": [
    "How would you use pytest for pytest capstone?",
    "Which fixture or marker would help?",
    "How would you debug a failure?",
    "How would this scale in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Good pytest code makes test intent obvious and keeps setup, data, execution and evidence reusable without hiding behavior.",
  "next": "Next, apply this idea in a realistic tester scenario."
}
];
