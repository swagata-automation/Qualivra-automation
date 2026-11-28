export const playwrightLessons = [
  {
    id: 401, title: "What is Web Automation?", subtitle: "Teach a browser to repeat a tester's work", duration: "14 min", emoji: "🌐",
    analogy: "Imagine a tester checking the same login flow every morning. Instead of asking a person to click the same buttons again and again, a browser automation tool can perform those steps and report what happened.",
    simple: "Web automation means using code to control a browser, perform actions, and verify expected results.",
    whyTester: ["Automate repetitive regression checks", "Verify critical user journeys", "Run tests across browsers and environments", "Build reliable end-to-end coverage"],
    visual: [{label:"Browser",value:"Open",detail:"start page"},{label:"Action",value:"Click / Fill",detail:"user behavior"},{label:"Check",value:"Assert",detail:"expected result"},{label:"Report",value:"Pass / Fail",detail:"evidence"}],
    code: `from playwright.sync_api import sync_playwright\n\nwith sync_playwright() as p:\n    browser = p.chromium.launch()\n    page = browser.new_page()\n    page.goto("https://example.com")\n    assert page.title() == "Example Domain"\n    browser.close()`,
    codeExplain: [
      {line:"from playwright.sync_api import sync_playwright", meaning:"Load Playwright's Python browser automation API."},
      {line:"browser = p.chromium.launch()", meaning:"Start a Chromium browser."},
      {line:"page = browser.new_page()", meaning:"Create a fresh browser page, similar to a new tab."},
      {line:"page.goto(...) ", meaning:"Navigate to the target website."},
      {line:"assert page.title() == ...", meaning:"Verify that the page shows the expected title."},
      {line:"browser.close()", meaning:"Close the browser and release the resource."}
    ],
    testerProblem: "Open a browser, visit a website, and verify that the page title contains the word 'Example'.",
    testerHint: "Use page.goto(), page.title(), and the Python 'in' operator.",
    testerSolution: `from playwright.sync_api import sync_playwright\n\nwith sync_playwright() as p:\n    browser = p.chromium.launch()\n    page = browser.new_page()\n    page.goto("https://example.com")\n    assert "Example" in page.title()\n    browser.close()`,
    interview: ["What is web automation?", "Why automate regression tests?", "What is the difference between UI and API testing?", "What makes a UI test flaky?"],
    mistakes: ["Automating every test instead of choosing stable high-value scenarios", "Using fixed sleeps everywhere", "Not cleaning up browser resources", "Testing implementation details instead of user-visible behavior"],
    remember: "A good UI automation test behaves like a careful user: do an action, observe the result, and verify the expected behavior.",
    next: "Next, learn locators: how automation finds the correct button, field, link or element."
  },
  {
    id: 402, title: "Locators", subtitle: "Teach automation how to find the right element", duration: "18 min", emoji: "🎯",
    analogy: "If a classroom has 30 chairs, saying 'click a chair' is unclear. Saying 'the chair with the name tag Rahul' is precise. A locator is the instruction that tells automation exactly which element to use.",
    simple: "A locator identifies an element on a webpage so automation can interact with it.",
    whyTester: ["Click buttons and links reliably", "Fill forms", "Avoid brittle selectors", "Explain locator strategy in interviews"],
    visual: [{label:"Best",value:"Role",detail:"button, textbox"},{label:"Good",value:"Label",detail:"form labels"},{label:"Useful",value:"Test ID",detail:"stable attribute"},{label:"Risky",value:"XPath",detail:"complex structure"}],
    code: `page.get_by_role("button", name="Login").click()\npage.get_by_label("Username").fill("tester")\npage.get_by_label("Password").fill("secret")`,
    codeExplain: [
      {line:'get_by_role("button", name="Login")', meaning:"Find a button using how a user/accessibility tree identifies it."},
      {line:'get_by_label("Username")', meaning:"Find the form control connected to the visible label."},
      {line:'.fill("tester")', meaning:"Enter test data into the field."}
    ],
    testerProblem: "A login page has a Username textbox, Password textbox, and Login button. Write the three locator actions.",
    testerHint: "Prefer role/label locators that describe the user-facing element.",
    testerSolution: `page.get_by_label("Username").fill("tester")\npage.get_by_label("Password").fill("secret")\npage.get_by_role("button", name="Login").click()`,
    interview: ["What makes a good locator?", "CSS selector vs XPath?", "Why are user-facing locators often more maintainable?", "What would you do if an element has no stable identifier?"],
    mistakes: ["Using long absolute XPath", "Selecting elements by fragile CSS classes", "Ignoring accessible names", "Adding arbitrary waits because a locator is unreliable"],
    remember: "Prefer locators that describe the element's meaning, not its accidental position in the DOM.",
    next: "Next, learn waits and assertions so tests can handle real browser timing."
  },
  {
    id: 403, title: "Waits & Assertions", subtitle: "Make browser tests reliable instead of flaky", duration: "20 min", emoji: "⏱️",
    analogy: "Imagine asking a person to check a package before it arrives. They might fail if they look too early. A good test waits for the condition it actually needs instead of blindly sleeping for five seconds.",
    simple: "Reliable automation waits for meaningful conditions and then asserts the expected result.",
    whyTester: ["Reduce flaky failures", "Handle dynamic web pages", "Verify visible behavior", "Diagnose timing problems instead of hiding them"],
    visual: [{label:"Bad",value:"sleep(5)",detail:"guess timing"},{label:"Better",value:"wait for state",detail:"condition"},{label:"Then",value:"assert",detail:"expected result"},{label:"Result",value:"stable",detail:"repeatable test"}],
    code: `page.get_by_role("button", name="Login").click()\npage.get_by_text("Welcome, tester").wait_for()\nassert page.get_by_text("Welcome, tester").is_visible()`,
    codeExplain: [
      {line:'button.click()', meaning:"Trigger the user action."},
      {line:'wait_for()', meaning:"Wait for the expected UI element to reach the needed state."},
      {line:'is_visible()', meaning:"Check whether the expected user-visible result is present."}
    ],
    testerProblem: "After login, the dashboard appears asynchronously. Write a test that waits for the Dashboard text and verifies it is visible.",
    testerHint: "Do not use time.sleep(). Wait for the expected element/state.",
    testerSolution: `dashboard = page.get_by_text("Dashboard")\ndashboard.wait_for()\nassert dashboard.is_visible()`,
    interview: ["Why do UI tests become flaky?", "Explicit wait vs hard sleep?", "What should you wait for after a click?", "How would you investigate a test that fails only sometimes?"],
    mistakes: ["Using sleep everywhere", "Waiting longer instead of finding the real synchronization point", "Assertions that are too weak", "Ignoring network or UI state changes"],
    remember: "Wait for a condition, not for a number of seconds.",
    next: "Next, combine navigation, locators, actions and assertions into a realistic login test."
  },
  {
    id: 404, title: "Build a Login Test", subtitle: "Turn individual skills into a real test", duration: "22 min", emoji: "🔐",
    analogy: "A real test is a story: start in a known state, perform the user's actions, observe what happens, and prove the expected result.",
    simple: "A good end-to-end test has clear setup, actions, verification and cleanup.",
    whyTester: ["Automate critical business journeys", "Create readable regression tests", "Separate test intent from browser plumbing", "Explain a complete automation scenario in interviews"],
    visual: [{label:"Arrange",value:"Open login",detail:"known state"},{label:"Act",value:"Login",detail:"user actions"},{label:"Assert",value:"Dashboard",detail:"expected result"},{label:"Cleanup",value:"Close",detail:"release resources"}],
    code: `def test_valid_login(page):\n    page.goto("https://example.com/login")\n    page.get_by_label("Username").fill("tester")\n    page.get_by_label("Password").fill("secret")\n    page.get_by_role("button", name="Login").click()\n\n    assert page.get_by_text("Dashboard").is_visible()`,
    codeExplain: [
      {line:'def test_valid_login(page):', meaning:"Name the scenario by the business behavior being tested."},
      {line:'page.goto(...)', meaning:"Start at the login page."},
      {line:'fill(...)', meaning:"Enter the test credentials."},
      {line:'click()', meaning:"Perform the login action."},
      {line:'assert ...is_visible()', meaning:"Prove that successful login leads to the expected dashboard."}
    ],
    testerProblem: "Write a negative login test: enter an invalid password, click Login, and verify that an error message is visible.",
    testerHint: "The structure is the same as the happy path; only the test data and expected result change.",
    testerSolution: `def test_invalid_login(page):\n    page.goto("https://example.com/login")\n    page.get_by_label("Username").fill("tester")\n    page.get_by_label("Password").fill("wrong")\n    page.get_by_role("button", name="Login").click()\n\n    assert page.get_by_text("Invalid username or password").is_visible()`,
    interview: ["How do you design a login test suite?", "Positive vs negative scenarios?", "What belongs in setup/teardown?", "How would you make this test data-driven?"],
    mistakes: ["Only testing the happy path", "Putting credentials directly into source control", "Making one test cover too many unrelated behaviors", "Using selectors that depend on page layout"],
    remember: "A UI test should clearly tell the business story: what the user does and what the user should see.",
    next: "Next, learn Page Object Model and framework design."
  },
  {
    id: 405, title: "Page Object Model", subtitle: "Organize UI automation so teams can maintain it", duration: "24 min", emoji: "🏗️",
    analogy: "If every test knows the exact location of every button, changing one page can break dozens of tests. A page object is like a map: tests ask for meaningful actions, while the map owns the locator details.",
    simple: "Page Object Model separates page interactions from test scenarios so locators and reusable actions can be maintained in one place.",
    whyTester: ["Reduce duplicated locators", "Make tests readable", "Handle UI changes in one place", "Demonstrate framework design in interviews"],
    visual: [{label:"Test",value:"Login test",detail:"business intent"},{label:"Page",value:"LoginPage",detail:"UI actions"},{label:"Locator",value:"Username",detail:"element detail"},{label:"Result",value:"Dashboard",detail:"assertion"}],
    code: `class LoginPage:\n    def __init__(self, page):\n        self.page = page\n\n    def login(self, username, password):\n        self.page.get_by_label("Username").fill(username)\n        self.page.get_by_label("Password").fill(password)\n        self.page.get_by_role("button", name="Login").click()\n\ndef test_login(page):\n    LoginPage(page).login("tester", "secret")\n    assert page.get_by_text("Dashboard").is_visible()`,
    codeExplain: [
      {line:'class LoginPage:', meaning:"Create a reusable object representing the login page."},
      {line:'self.page = page', meaning:"Store the browser page so methods can interact with it."},
      {line:'def login(...)', meaning:"Expose one meaningful business action instead of repeating locators in every test."},
      {line:'LoginPage(page).login(...)', meaning:"The test reads like a business scenario."}
    ],
    testerProblem: "Create a SearchPage class with a search(term) method that fills a Search textbox and clicks a Search button.",
    testerHint: "Put the locators inside the class and keep the test itself short.",
    testerSolution: `class SearchPage:\n    def __init__(self, page):\n        self.page = page\n\n    def search(self, term):\n        self.page.get_by_label("Search").fill(term)\n        self.page.get_by_role("button", name="Search").click()`,
    interview: ["What is Page Object Model?", "Why use POM?", "What should a page object contain?", "How would you structure a scalable UI automation framework?"],
    mistakes: ["Putting assertions everywhere inside page objects", "Making page objects huge", "Duplicating locators in tests", "Mixing environment configuration with page behavior"],
    remember: "Tests describe behavior; page objects hide UI implementation details.",
    next: "Next, connect web automation to pytest fixtures, configuration and CI-friendly execution."
  }
];
