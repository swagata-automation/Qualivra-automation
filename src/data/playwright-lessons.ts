export const playwrightLessons = [
  {
    id: 401, title: "What is Web Automation?", subtitle: "Teach a browser to repeat a tester's work", duration: "18 min", emoji: "🌐",
    analogy: "Imagine a tester checking the same login, search, checkout and logout flow every morning. Instead of asking a person to repeat those clicks, browser automation controls the browser, performs the actions and checks the results for you.",
    simple: "Web automation means using code to control a real browser, interact with web elements, and verify expected behavior.",
    whyTester: ["Automate repetitive regression checks", "Verify critical customer journeys", "Run the same scenarios across browsers and environments", "Catch UI regressions quickly in CI/CD", "Create repeatable evidence for important workflows"],
    visual: [{label:"Browser",value:"Launch",detail:"Chrome / Edge / Firefox"},{label:"Navigate",value:"URL",detail:"open application"},{label:"Interact",value:"Click / Fill",detail:"user behavior"},{label:"Verify",value:"Assert",detail:"expected result"}],
    code: `from playwright.sync_api import sync_playwright\n\nwith sync_playwright() as p:\n    browser = p.chromium.launch()\n    page = browser.new_page()\n    page.goto("https://example.com")\n    assert "Example" in page.title()\n    browser.close()`,
    codeExplain: [
      {line:"sync_playwright", meaning:"Start Playwright's Python API so the test can control browsers."},
      {line:"p.chromium.launch()", meaning:"Launch a Chromium browser instance. In real projects this can be configured for headed or headless execution."},
      {line:"browser.new_page()", meaning:"Create an isolated browser page/context for the test."},
      {line:"page.goto(...) ", meaning:"Navigate to the application under test."},
      {line:'assert "Example" in page.title()', meaning:"Verify an observable result instead of assuming the navigation worked."},
      {line:"browser.close()", meaning:"Release the browser resource after the test."}
    ],
    testerProblem: "Open a browser, visit a website, and verify that the page title contains the word 'Example'.",
    testerHint: "Use page.goto(), page.title(), and the Python 'in' operator.",
    testerSolution: `from playwright.sync_api import sync_playwright\n\nwith sync_playwright() as p:\n    browser = p.chromium.launch()\n    page = browser.new_page()\n    page.goto("https://example.com")\n    assert "Example" in page.title()\n    browser.close()`,
    interview: ["What is web automation?", "Why automate regression tests?", "UI automation vs API automation?", "What makes a UI test flaky?", "When should you not automate a UI scenario?"],
    mistakes: ["Automating every test instead of choosing stable high-value scenarios", "Using fixed sleeps everywhere", "Checking implementation details instead of business behavior", "Ignoring test isolation and cleanup"],
    remember: "A good UI automation test tells a business story: start from a known state, perform a user action, observe the result, and prove the expected behavior.",
    next: "Next, learn how locators identify the exact element you want to control."
  },
  {
    id: 402, title: "Locators — Deep Dive", subtitle: "Teach automation exactly which element to use", duration: "30 min", emoji: "🎯",
    analogy: "Imagine a shopping mall with 20 buttons saying 'Buy'. Saying 'click Buy' may be ambiguous. A locator is the precise instruction that tells automation which element matters: a role and name, a label, a test id, text, CSS selector, or XPath.",
    simple: "A locator is a query that identifies one or more elements on a web page so your test can interact with them or inspect them.",
    whyTester: ["Click the correct button when many similar elements exist", "Fill the correct field in large forms", "Make tests readable for another engineer", "Avoid selectors that break after harmless UI changes", "Explain locator strategy confidently in interviews"],
    visual: [{label:"1st choice",value:"Role",detail:"user-facing meaning"},{label:"2nd choice",value:"Label",detail:"form controls"},{label:"3rd choice",value:"Test ID",detail:"stable test contract"},{label:"Fallback",value:"CSS / XPath",detail:"structural targeting"}],
    code: `# Role + accessible name\npage.get_by_role("button", name="Login").click()\n\n# Label connected to a form control\npage.get_by_label("Username").fill("tester")\n\n# Stable test contract\npage.get_by_test_id("checkout-button").click()\n\n# CSS / XPath when needed\npage.locator("button.primary").click()\npage.locator("//button[@data-action='login']").click()`,
    codeExplain: [
      {line:'get_by_role("button", name="Login")', meaning:"Targets the element by its semantic role and accessible name. This is usually close to how a user or assistive technology understands the control."},
      {line:'get_by_label("Username")', meaning:"Targets a form control associated with the visible 'Username' label. This is excellent for forms because the locator describes the field's purpose."},
      {line:'get_by_test_id("checkout-button")', meaning:"Uses a deliberately stable test attribute. This is useful when the product team provides a test contract that should not change with styling."},
      {line:'locator("button.primary")', meaning:"Uses CSS. It is powerful, but class names can change when the UI is redesigned."},
      {line:'locator("//button[@data-action=\'login\']")', meaning:"Uses XPath. Useful for complex relationships or attributes, but avoid long absolute XPath tied to DOM position."}
    ],
    testerProblem: "A page contains two buttons named 'Save', a Username textbox, a Password textbox, and a Login button. Explain how you would choose locators and write the actions.",
    testerHint: "Prefer meaning and stable contracts first. Use role/name for buttons, labels for form fields, and test IDs when the application intentionally exposes them.",
    testerSolution: `page.get_by_label("Username").fill("tester")\npage.get_by_label("Password").fill("secret")\npage.get_by_role("button", name="Login").click()\n\n# If two Save buttons exist, add context rather than guessing.\npage.get_by_role("dialog").get_by_role("button", name="Save").click()`,
    interview: ["What is a locator?", "Which Playwright locator would you prefer first and why?", "Role vs label vs test id?", "When would you use CSS?", "When would you use XPath?", "How do you handle duplicate elements?", "What makes a locator brittle?"],
    mistakes: ["Using absolute XPath such as /html/body/div[2]/div[3]", "Using generated CSS classes that change every build", "Using text when a stable role/name or test id exists", "Adding nth() everywhere instead of making the target unique", "Using a locator that matches multiple elements without checking strictness"],
    remember: "A locator should be stable, meaningful and unique enough for the intended action. Prefer user-facing semantics or an intentional test contract before DOM structure.",
    next: "Next, learn every major locator strategy and when to use it."
  },
  {
    id: 403, title: "Locator Strategies", subtitle: "Role, label, text, test id, CSS and XPath — when to use each", duration: "32 min", emoji: "🧭",
    analogy: "Finding an element is like finding a person in a company. You can use their job role, name, department, employee ID, or physical location. Some identifiers survive organizational changes; others break when the office moves.",
    simple: "Different locator strategies solve different problems. Good automation chooses the most stable and meaningful locator available rather than using one selector type for everything.",
    whyTester: ["Choose selectors based on stability and intent", "Handle duplicate controls", "Build maintainable Page Objects", "Debug locator failures faster", "Explain selector trade-offs in interviews"],
    visual: [{label:"Role",value:"Best for controls",detail:"button, link, textbox"},{label:"Label",value:"Best for forms",detail:"Username, Password"},{label:"Text",value:"Visible content",detail:"messages / headings"},{label:"Test ID",value:"Stable contract",detail:"data-testid"},{label:"CSS",value:"Flexible",detail:"attributes / classes"},{label:"XPath",value:"Powerful",detail:"relationships / structure"}],
    code: `# Semantic locators\npage.get_by_role("link", name="Orders").click()\npage.get_by_role("textbox", name="Email").fill("qa@example.com")\n\n# Label / text\npage.get_by_label("Password").fill("secret")\npage.get_by_text("Payment successful").is_visible()\n\n# Test contract\npage.get_by_test_id("order-status").click()\n\n# CSS\npage.locator("input[name='email']").fill("qa@example.com")\n\n# XPath\npage.locator("//button[normalize-space()='Submit']").click()`,
    codeExplain: [
      {line:'get_by_role()', meaning:"Use semantic HTML/accessibility meaning. Excellent for buttons, links, checkboxes, headings and other user-facing controls."},
      {line:'get_by_label()', meaning:"Use the visible form label connected to the control. Usually more readable than an input class or generated id."},
      {line:'get_by_text()', meaning:"Useful when the visible message or content itself is the behavior you want to verify. Be careful if the same text appears many times."},
      {line:'get_by_test_id()', meaning:"Use when the application deliberately provides a stable automation hook. This can be the strongest choice for complex widgets."},
      {line:'locator("CSS")', meaning:"Use CSS for stable attributes or structures when semantic locators are insufficient."},
      {line:'locator("XPath")', meaning:"Use XPath when you genuinely need DOM relationships or expressions that are awkward in CSS. Keep it short and resilient."}
    ],
    testerProblem: "A table has 20 rows. Each row has an Order ID, Status and a 'View' button. How would you click View for order ORD-1042 without relying on row number?",
    testerHint: "Locate the row using the order ID, then locate the button inside that row.",
    testerSolution: `row = page.get_by_role("row").filter(has_text="ORD-1042")\nrow.get_by_role("button", name="View").click()`,
    interview: ["Role vs CSS selector?", "Why is test id sometimes better than text?", "How do you locate an element relative to another element?", "How do you handle duplicate locators?", "What is strictness in Playwright locators?", "Why should you avoid absolute XPath?"],
    mistakes: ["Choosing selectors because they are short rather than stable", "Using nth(0) as the first solution to duplicate elements", "Coupling tests to visual layout", "Assuming every generated id is stable", "Using XPath for everything because it is familiar"],
    remember: "Think: semantic meaning → stable test contract → stable attribute → CSS/XPath only when necessary.",
    next: "Next, learn locator filtering, chaining and handling dynamic lists and duplicate elements."
  },
  {
    id: 404, title: "Advanced Locators & Dynamic Elements", subtitle: "Handle tables, lists, duplicate buttons and changing UI", duration: "28 min", emoji: "🧩",
    analogy: "Real applications are messy: repeated cards, dynamic IDs, loading rows and buttons with the same label. Good locators narrow the search step by step instead of guessing which element is first.",
    simple: "Advanced locator work means combining locators, filtering by content, checking counts and selecting an element based on meaningful context.",
    whyTester: ["Automate dynamic tables and cards", "Avoid fragile nth-based selectors", "Handle repeated controls", "Debug 'locator resolved to multiple elements' failures", "Build robust reusable page objects"],
    visual: [{label:"Scope",value:"Page",detail:"start broad"},{label:"Narrow",value:"Row / Card",detail:"business identity"},{label:"Filter",value:"Text / State",detail:"meaningful condition"},{label:"Act",value:"Button",detail:"target action"}],
    code: `# Find the row containing a business identifier\nrow = page.get_by_role("row").filter(has_text="ORD-1042")\nrow.get_by_role("button", name="View").click()\n\n# Find a card with a specific product\ncard = page.locator(".product-card").filter(has_text="Laptop")\ncard.get_by_role("button", name="Add to cart").click()\n\n# Check how many matching elements exist\ncount = page.get_by_role("button", name="Delete").count()\nassert count == 1`,
    codeExplain: [
      {line:'get_by_role("row").filter(has_text="ORD-1042")', meaning:"First identify the business row, then search inside that row. This is safer than clicking the 42nd button on the page."},
      {line:'locator(".product-card").filter(has_text="Laptop")', meaning:"Narrow a repeated component using meaningful content before interacting with its child button."},
      {line:'.count()', meaning:"Use counts to diagnose duplicate or missing matches rather than hiding the problem with nth()."}
    ],
    testerProblem: "A page contains multiple 'Delete' buttons. Only the row for user 'Swagata' should be deleted. How would you design the locator?",
    testerHint: "Find the user's row first, then find Delete inside that row.",
    testerSolution: `user_row = page.get_by_role("row").filter(has_text="Swagata")\nuser_row.get_by_role("button", name="Delete").click()`,
    interview: ["How do you handle duplicate elements?", "Why is nth() risky?", "How would you locate a table row by data?", "How do you debug a strict mode violation?", "How do you handle dynamic IDs?"],
    mistakes: ["Using nth() without understanding why elements are duplicated", "Depending on row position when rows can be sorted", "Searching the entire page when a parent container can scope the locator", "Ignoring duplicate-match failures"],
    remember: "Scope first, filter second, act last. Business context is usually more stable than DOM position.",
    next: "Next, learn actions and synchronization: click, fill, check, select, hover and wait for real states."
  },
  {
    id: 405, title: "Web Actions & Synchronization", subtitle: "Click, fill, check, select and wait for real browser states", duration: "28 min", emoji: "🖱️",
    analogy: "A real user does not click a button that is still disabled or type into a field that has not appeared. Automation should synchronize with meaningful application state rather than sleeping for an arbitrary number of seconds.",
    simple: "Reliable browser automation combines user actions with condition-based synchronization and clear assertions.",
    whyTester: ["Reduce flaky tests", "Handle asynchronous UI updates", "Test forms and interactive controls", "Understand why a click fails", "Create stable CI execution"],
    visual: [{label:"Action",value:"Click",detail:"button / link"},{label:"Input",value:"Fill",detail:"text fields"},{label:"Choice",value:"Check / Select",detail:"controls"},{label:"Sync",value:"State",detail:"visible / enabled / attached"}],
    code: `page.get_by_label("Email").fill("qa@example.com")\npage.get_by_label("Remember me").check()\npage.get_by_label("Country").select_option("IN")\npage.get_by_role("button", name="Submit").click()\n\nmessage = page.get_by_text("Saved successfully")\nmessage.wait_for(state="visible")\nassert message.is_visible()`,
    codeExplain: [
      {line:'fill()', meaning:"Replace the field's current value with the supplied test data."},
      {line:'check()', meaning:"Set a checkbox or similar checkable control to checked state."},
      {line:'select_option()', meaning:"Choose an option from a native select control."},
      {line:'wait_for(state="visible")', meaning:"Synchronize with the actual UI condition you need rather than sleeping for a guessed duration."}
    ],
    testerProblem: "After clicking Submit, a spinner appears and then a success message. Explain what you would wait for and what you would assert.",
    testerHint: "Do not simply sleep for five seconds. Identify the meaningful completion signal.",
    testerSolution: `page.get_by_role("button", name="Submit").click()\nsuccess = page.get_by_text("Saved successfully")\nsuccess.wait_for(state="visible")\nassert success.is_visible()`,
    interview: ["Why is time.sleep() usually a poor synchronization strategy?", "What should you wait for after clicking Submit?", "What causes flaky UI automation?", "How do you investigate a timeout?"],
    mistakes: ["sleep(5) everywhere", "Waiting for a spinner when the business result is the real condition", "Weak assertions that only check the page did not crash", "Ignoring disabled or hidden states"],
    remember: "Synchronize on the condition that proves the business action completed.",
    next: "Next, learn assertions and how to prove the right thing happened."
  },
  {
    id: 406, title: "Assertions & Reliable UI Validation", subtitle: "Prove the browser did the right thing", duration: "24 min", emoji: "✅",
    analogy: "Clicking Login is not a test by itself. The test becomes valuable when you prove the expected outcome: the dashboard appears, the account name is correct, the error is shown, or the transaction status changed.",
    simple: "An assertion compares actual application behavior with an expected result.",
    whyTester: ["Turn actions into real verification", "Catch regressions", "Validate positive and negative flows", "Make failures meaningful to the team"],
    visual: [{label:"Action",value:"Submit",detail:"user intent"},{label:"Expected",value:"Success",detail:"business rule"},{label:"Actual",value:"UI state",detail:"observed behavior"},{label:"Assert",value:"Match",detail:"pass / fail"}],
    code: `page.get_by_role("button", name="Login").click()\n\n# Positive validation\nexpect(page.get_by_text("Welcome, tester")).to_be_visible()\n\n# Negative validation\nexpect(page.get_by_text("Invalid password")).to_be_visible()`,
    codeExplain: [
      {line:'expect(...).to_be_visible()', meaning:"Assert the user-visible outcome. Playwright assertions can auto-wait for the expected condition."},
      {line:'Positive validation', meaning:"Verify the expected success behavior."},
      {line:'Negative validation', meaning:"Verify that invalid input produces the correct safe error behavior."}
    ],
    testerProblem: "A checkout button is clicked. The expected behavior is that the order confirmation shows the order number and total amount. What would you assert?",
    testerHint: "Assert business-visible outcomes, not just that the button was clicked.",
    testerSolution: `page.get_by_role("button", name="Place order").click()\nexpect(page.get_by_text("Order confirmed")).to_be_visible()\nexpect(page.get_by_test_id("order-number")).to_be_visible()\nexpect(page.get_by_test_id("order-total")).to_have_text("₹1,499")`,
    interview: ["What makes a good UI assertion?", "Should assertions live in page objects?", "How do you test error messages?", "How do you avoid weak assertions?"],
    mistakes: ["Asserting only URL when the business result is more important", "Checking that a click happened instead of checking its outcome", "Overusing exact text when only a stable business value matters", "Making assertions so broad that failures are hard to diagnose"],
    remember: "Every important action should lead to evidence of the expected business outcome.",
    next: "Next, combine locators, actions, assertions and test data into a complete login flow."
  },
  {
    id: 407, title: "Build a Complete Web Automation Test", subtitle: "Turn locator and browser skills into a realistic test", duration: "30 min", emoji: "🔐",
    analogy: "A production-style UI test is a story: prepare the data, open the page, perform the user's actions, verify the business result, and keep the test isolated enough to run again tomorrow.",
    simple: "A complete test combines navigation, stable locators, actions, synchronization, assertions and clean test data.",
    whyTester: ["Automate critical business journeys", "Create readable regression tests", "Demonstrate end-to-end thinking", "Prepare for Selenium/Playwright interviews"],
    visual: [{label:"Arrange",value:"Known state",detail:"data / page"},{label:"Act",value:"User flow",detail:"click / fill"},{label:"Assert",value:"Business result",detail:"expected state"},{label:"Isolate",value:"Repeatable",detail:"safe rerun"}],
    code: `def test_valid_login(page):\n    page.goto("https://example.com/login")\n    page.get_by_label("Username").fill("tester")\n    page.get_by_label("Password").fill("secret")\n    page.get_by_role("button", name="Login").click()\n\n    expect(page.get_by_text("Dashboard")).to_be_visible()\n    expect(page.get_by_text("Welcome, tester")).to_be_visible()`,
    codeExplain: [
      {line:'page.goto(...)', meaning:"Start the test from a known application state."},
      {line:'get_by_label(...).fill(...)', meaning:"Use meaningful form locators rather than DOM position."},
      {line:'get_by_role(...).click()', meaning:"Interact with the user-facing control."},
      {line:'expect(...).to_be_visible()', meaning:"Prove the business outcome after the action."}
    ],
    testerProblem: "Create a negative login test with an invalid password. Verify the error message and confirm the dashboard is not shown.",
    testerHint: "Negative tests should prove both the safe error behavior and the absence of the unintended success state.",
    testerSolution: `def test_invalid_login(page):\n    page.goto("https://example.com/login")\n    page.get_by_label("Username").fill("tester")\n    page.get_by_label("Password").fill("wrong")\n    page.get_by_role("button", name="Login").click()\n\n    expect(page.get_by_text("Invalid username or password")).to_be_visible()\n    expect(page.get_by_text("Dashboard")).not_to_be_visible()`,
    interview: ["How would you design a login test suite?", "Positive vs negative scenarios?", "How do you make UI tests data-driven?", "How would you run this in CI?", "How would you diagnose a flaky login test?"],
    mistakes: ["Only testing the happy path", "Hard-coding secrets into source control", "Using unstable selectors", "Mixing unrelated business scenarios into one giant test"],
    remember: "A good web test is readable, stable, isolated and focused on a meaningful business behavior.",
    next: "Next, learn Page Object Model and framework design."
  },
  {
    id: 408, title: "Page Object Model & Web Automation Framework", subtitle: "Separate business tests from UI implementation details", duration: "32 min", emoji: "🏗️",
    analogy: "If every test knows where every button lives, one UI change can break dozens of tests. A Page Object is like a service desk: the test asks for 'login', while the page object owns the locator and browser steps.",
    simple: "Page Object Model separates test intent from page interaction details so locators and reusable actions can be maintained in one place.",
    whyTester: ["Reduce duplicated locators", "Make tests readable", "Centralize UI changes", "Build reusable components", "Explain framework design in interviews"],
    visual: [{label:"Test",value:"Business intent",detail:"what to verify"},{label:"Page Object",value:"Actions",detail:"how to interact"},{label:"Locator",value:"Element",detail:"where it is"},{label:"Result",value:"Assertion",detail:"what happened"}],
    code: `class LoginPage:\n    def __init__(self, page):\n        self.page = page\n        self.username = page.get_by_label("Username")\n        self.password = page.get_by_label("Password")\n        self.login_button = page.get_by_role("button", name="Login")\n\n    def login(self, username, password):\n        self.username.fill(username)\n        self.password.fill(password)\n        self.login_button.click()\n\ndef test_login(page):\n    LoginPage(page).login("tester", "secret")\n    expect(page.get_by_text("Dashboard")).to_be_visible()`,
    codeExplain: [
      {line:'self.username = page.get_by_label("Username")', meaning:"Keep locator details in one reusable object."},
      {line:'def login(...)', meaning:"Expose a meaningful business action rather than repeating low-level browser commands in every test."},
      {line:'LoginPage(page).login(...)', meaning:"The test reads like a business scenario and remains easier to maintain."}
    ],
    testerProblem: "Create a SearchPage with a search(term) method. The page contains a Search textbox and a Search button. Explain where the locators should live and what the test should look like.",
    testerHint: "Keep locators and UI actions in the page object; keep business assertions in the test unless there is a strong reusable reason not to.",
    testerSolution: `class SearchPage:\n    def __init__(self, page):\n        self.page = page\n        self.search_box = page.get_by_label("Search")\n        self.search_button = page.get_by_role("button", name="Search")\n\n    def search(self, term):\n        self.search_box.fill(term)\n        self.search_button.click()`,
    interview: ["What is Page Object Model?", "What belongs in a page object?", "Where should assertions live?", "How would you structure a scalable Playwright framework?", "How do you handle shared components such as headers and menus?"],
    mistakes: ["Putting every assertion inside page objects", "Creating giant page objects", "Duplicating locators in tests", "Mixing environment configuration with page behavior", "Treating POM as a folder structure instead of a design principle"],
    remember: "Tests describe behavior. Page objects hide UI implementation details. Good framework design makes both easier to change.",
    next: "Next, connect this web automation foundation to pytest fixtures, configuration, parallel execution and CI."
  }
];
