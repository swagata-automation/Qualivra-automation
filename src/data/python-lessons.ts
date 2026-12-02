export type PythonLesson = {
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

export const pythonLessons: PythonLesson[] = [
  {
    id: 101,
    title: "Data Types",
    subtitle: "Teach Python what kind of information you are holding",
    duration: "12 min",
    emoji: "🧩",
    analogy: "Think of a kitchen. A bottle may hold water, a box may hold rice, and a jar may hold sugar. The container matters because you use each thing differently. Python also needs to know what kind of value it is handling.",
    simple: "A data type is simply the kind of value stored in a variable. Text is a string, whole numbers are integers, decimal numbers are floats, true/false values are booleans, and groups of values can be stored in lists or dictionaries.",
    whyTester: ["Store usernames, URLs, error messages and test data", "Compare actual results with expected results", "Read API JSON and work with lists of test records", "Generate many test inputs without writing every value by hand"],
    visual: [
      { label: "Text", value: "str", detail: '"Login failed"' },
      { label: "Whole number", value: "int", detail: "200" },
      { label: "Decimal", value: "float", detail: "4.5" },
      { label: "Yes / No", value: "bool", detail: "True" },
      { label: "Many values", value: "list", detail: '["admin", "user"]' },
      { label: "Named values", value: "dict", detail: '{"status": 200}' }
    ],
    code: `username = "admin"\nstatus_code = 200\nresponse_time = 1.42\nlogin_success = True\nusers = ["admin", "tester"]\nresult = {"status": 200, "message": "OK"}\n\nprint(type(status_code))`,
    codeExplain: [
      { line: 'username = "admin"', meaning: "username stores text, so Python treats it as a string (str)." },
      { line: "status_code = 200", meaning: "HTTP status codes are whole numbers, so this is an integer (int)." },
      { line: "response_time = 1.42", meaning: "A decimal measurement is a float." },
      { line: "login_success = True", meaning: "True/False values are booleans (bool)." },
      { line: 'users = ["admin", "tester"]', meaning: "A list keeps multiple values together in order." },
      { line: 'result = {"status": 200, "message": "OK"}', meaning: "A dictionary stores values using names (keys). This is very common with API responses." },
      { line: "print(type(status_code))", meaning: "type() tells you what kind of value Python is holding." }
    ],
    testerProblem: "An API test receives this result: status = 201, response_time = 0.84, message = \"Created\". Create variables and write a check that passes only when status is 201.",
    testerHint: "Store the status as an int, then compare it with 201 using ==.",
    testerSolution: `status = 201\nresponse_time = 0.84\nmessage = "Created"\n\nassert status == 201\nprint("API test passed")`,
    interview: ["What is the difference between str, int, float and bool?", "What is the difference between a list and a dictionary?", "Why are dictionaries important in API testing?", "What is the difference between = and ==?", "What does type() do?"],
    mistakes: ["Using = when you mean comparison ==", "Putting numbers inside quotes and then expecting numeric comparison", "Trying to access a dictionary like a list", "Changing the data type without understanding the result"],
    remember: "Before writing a test, ask: What type of data am I receiving, and what type of comparison should I make?",
    next: "Once you can store test data, you need a way to repeat the same check for many values. That is where loops begin."
  },
  {
    id: 102,
    title: "Loops",
    subtitle: "Tell Python: do this again and again",
    duration: "15 min",
    emoji: "🔁",
    analogy: "Imagine checking 100 login users. You could manually repeat the same action 100 times. A loop is like telling a helper: 'Take each user from this box and do the same check.'",
    simple: "A loop repeats a block of code. A for loop is excellent when you have a collection of things to process. A while loop repeats while a condition remains true.",
    whyTester: ["Run the same test for many users or test-data rows", "Check every item in an API response", "Generate repeated test cases", "Avoid copy-pasting the same test steps"],
    visual: [
      { label: "Start", value: "users", detail: "[admin, guest, locked]" },
      { label: "Take one", value: "user", detail: "admin" },
      { label: "Run test", value: "check", detail: "login" },
      { label: "Repeat", value: "↻", detail: "until list ends" }
    ],
    code: `users = ["admin", "guest", "locked"]\n\nfor user in users:\n    print("Testing login for:", user)\n\nfor status in [200, 201, 400, 500]:\n    assert status in [200, 201, 400, 500]`,
    codeExplain: [
      { line: 'users = ["admin", "guest", "locked"]', meaning: "We have three pieces of test data." },
      { line: "for user in users:", meaning: "Take one user at a time from the list. The indented code belongs to the loop." },
      { line: 'print("Testing login for:", user)', meaning: "Run this same action for every user." },
      { line: "for status in [200, 201, 400, 500]:", meaning: "The loop can also process a list of expected HTTP status codes." },
      { line: "assert status in [...]", meaning: "Check that the value belongs to the allowed set." }
    ],
    testerProblem: "You have test data: [\"valid\", \"empty\", \"wrong\"]. Write a loop that prints 'Testing password: valid', then the same for the other two values.",
    testerHint: "Use for password in passwords: and put print() inside the loop.",
    testerSolution: `passwords = ["valid", "empty", "wrong"]\n\nfor password in passwords:\n    print("Testing password:", password)`,
    interview: ["What is a for loop?", "When would you use a while loop?", "What does range() do?", "What is the difference between break and continue?", "How would you run the same test for 100 test-data records?"],
    mistakes: ["Forgetting the colon after the loop", "Incorrect indentation", "Creating a loop that never ends", "Changing the list while iterating without understanding the effect"],
    remember: "If the same action must happen for many pieces of test data, think: LOOP.",
    next: "Loops repeat work. Functions let you package useful work into a reusable command."
  },
  {
    id: 103,
    title: "Functions",
    subtitle: "Create your own reusable testing command",
    duration: "16 min",
    emoji: "🛠️",
    analogy: "A function is like a vending-machine button. You do not rebuild the machine every time. You give it an input, press the button, and get a predictable result.",
    simple: "A function is a named block of code that performs one job. It can accept inputs called parameters and can return an output. Good automation is full of small reusable functions.",
    whyTester: ["Reuse login, logout, search and API helper steps", "Keep tests short and readable", "Change one helper instead of fixing the same code everywhere", "Build page objects and API clients later"],
    visual: [
      { label: "Input", value: "username + password", detail: "test data" },
      { label: "Function", value: "login()", detail: "reusable steps" },
      { label: "Output", value: "True / response", detail: "test result" }
    ],
    code: `def login(username, password):\n    if username and password:\n        return True\n    return False\n\nresult = login("tester", "secret")\nassert result is True`,
    codeExplain: [
      { line: "def login(username, password):", meaning: "def creates a function. username and password are inputs." },
      { line: "if username and password:", meaning: "Check that both values were provided." },
      { line: "return True", meaning: "Send a result back to the caller." },
      { line: "return False", meaning: "If the condition was not satisfied, report failure." },
      { line: 'result = login("tester", "secret")', meaning: "Call the function with real test data." },
      { line: "assert result is True", meaning: "Turn the returned result into a test check." }
    ],
    testerProblem: "Write a function called is_valid_status(status) that returns True only for 200 or 201. Then use assert to check that 200 passes.",
    testerHint: "Use if status == 200 or status == 201, then return True. Otherwise return False.",
    testerSolution: `def is_valid_status(status):\n    if status == 200 or status == 201:\n        return True\n    return False\n\nassert is_valid_status(200) is True`,
    interview: ["What is a function and why do we use it?", "What is the difference between a parameter and an argument?", "What does return do?", "Why should automation code avoid duplication?", "What makes a good reusable test helper?"],
    mistakes: ["Defining a function but never calling it", "Forgetting to return a value", "Making one giant function that does everything", "Using hidden global state instead of clear inputs and outputs"],
    remember: "A good function usually has one clear job, clear inputs, and a clear result.",
    next: "As automation grows, related data and behavior need structure. That is where OOP becomes useful."
  },
  {
    id: 104,
    title: "OOP",
    subtitle: "Organize automation with classes and objects",
    duration: "20 min",
    emoji: "🏗️",
    analogy: "Think of a blueprint for a house. The blueprint is the class. A real house built from it is an object. Automation frameworks use this idea to organize pages, APIs, data and reusable behavior.",
    simple: "Object-oriented programming (OOP) groups related data and behavior together. A class is a blueprint. An object is one usable instance of that blueprint. In test automation, Page Object Model is a practical example.",
    whyTester: ["Build Page Objects for web pages", "Keep locators and page actions together", "Reuse common browser/API behavior", "Make large frameworks easier to maintain"],
    visual: [
      { label: "Class", value: "LoginPage", detail: "blueprint" },
      { label: "Data", value: "username", detail: "page state" },
      { label: "Methods", value: "login()", detail: "page behavior" },
      { label: "Object", value: "login_page", detail: "usable instance" }
    ],
    code: `class LoginPage:\n    def __init__(self, browser):\n        self.browser = browser\n\n    def login(self, username, password):\n        self.browser.type("#username", username)\n        self.browser.type("#password", password)\n        self.browser.click("#login")\n\nlogin_page = LoginPage(browser)\nlogin_page.login("tester", "secret")`,
    codeExplain: [
      { line: "class LoginPage:", meaning: "Create a blueprint for behavior related to the login page." },
      { line: "def __init__(self, browser):", meaning: "When an object is created, save the browser it will use." },
      { line: "self.browser = browser", meaning: "self means this particular LoginPage object." },
      { line: "def login(self, username, password):", meaning: "Define a reusable action for logging in." },
      { line: 'self.browser.type("#username", username)', meaning: "Tell the browser to enter the username into a locator." },
      { line: "login_page = LoginPage(browser)", meaning: "Create an object from the blueprint." },
      { line: 'login_page.login("tester", "secret")', meaning: "Use the object's reusable login behavior." }
    ],
    testerProblem: "Imagine you have LoginPage and CheckoutPage. Why is it better to keep login actions inside LoginPage instead of copying login code into every test? Write one sentence.",
    testerHint: "Think about maintenance: what happens if the login locator changes?",
    testerSolution: "Because the login behavior is in one reusable place, a locator or workflow change can be fixed once instead of in every test.",
    interview: ["What is a class? What is an object?", "What is __init__?", "What does self mean?", "Explain inheritance in simple terms.", "What is Page Object Model and why is it used?", "What are the advantages and disadvantages of OOP in test automation?"],
    mistakes: ["Thinking OOP means memorizing complicated theory", "Putting every test into one giant class", "Mixing test assertions, locators and unrelated utilities without structure", "Not understanding what self refers to"],
    remember: "Class = blueprint. Object = usable thing made from the blueprint. Methods = actions the object can perform.",
    next: "Real systems fail, networks time out, files disappear and APIs return unexpected data. Your automation must handle those situations safely."
  },
  {
    id: 105,
    title: "Exceptions",
    subtitle: "Handle expected problems without crashing blindly",
    duration: "15 min",
    emoji: "🧯",
    analogy: "Imagine a lift. If the power fails, a safe system does not pretend everything is fine. It handles the problem and gives a useful message. Exceptions are Python's way of reporting that something went wrong while code was running.",
    simple: "An exception is a runtime problem such as a missing file, invalid conversion, or failed operation. try/except lets you handle known problems and keep your test reporting useful.",
    whyTester: ["Handle API/network errors", "Give useful failure messages", "Clean up browser or file resources", "Distinguish a real product failure from an automation problem"],
    visual: [
      { label: "TRY", value: "Run action", detail: "something may fail" },
      { label: "EXCEPT", value: "Catch known error", detail: "handle it" },
      { label: "REPORT", value: "Useful message", detail: "debug faster" }
    ],
    code: `try:\n    number = int("abc")\n    print(number)\nexcept ValueError:\n    print("Test data is not a valid number")\n\nprint("Automation continues")`,
    codeExplain: [
      { line: "try:", meaning: "Put code here that might raise a known exception." },
      { line: 'number = int("abc")', meaning: "Python cannot turn the text abc into a number, so a ValueError occurs." },
      { line: "except ValueError:", meaning: "Catch this specific problem instead of hiding every possible error." },
      { line: 'print("Test data is not a valid number")', meaning: "Give the tester a useful explanation." },
      { line: 'print("Automation continues")', meaning: "The program can continue after the handled error." }
    ],
    testerProblem: "A test reads a timeout value from a file. Sometimes the value is empty. What should you do instead of letting the entire script crash with an unclear error?",
    testerHint: "Catch the specific conversion error and report which test data is wrong.",
    testerSolution: `try:\n    timeout = int(timeout_text)\nexcept ValueError:\n    print("Invalid timeout test data")`,
    interview: ["What is an exception?", "What is try/except?", "Why should you catch specific exceptions instead of Exception everywhere?", "What is finally used for?", "How would you distinguish an application failure from an automation failure?"],
    mistakes: ["Using except Exception everywhere and hiding real bugs", "Ignoring the exception message", "Catching an error but not reporting useful context", "Using exceptions as normal control flow for everything"],
    remember: "Handle the problem you understand, report useful context, and do not hide genuine failures.",
    next: "Automation needs test data, configuration and logs. Files let Python read and write information outside the program."
  },
  {
    id: 106,
    title: "Files",
    subtitle: "Read and write test data outside your code",
    duration: "15 min",
    emoji: "📄",
    analogy: "A file is like a notebook on your desk. Your Python program can open it, read information, write information, and close it when finished.",
    simple: "Python can work with text files, CSV files and other file formats. In automation, files are often used for test data, configuration, logs and generated reports.",
    whyTester: ["Read usernames and passwords from test data", "Store environment configuration", "Create logs and simple reports", "Prepare data-driven tests without hard-coding everything"],
    visual: [
      { label: "Open", value: "open()", detail: "connect to file" },
      { label: "Read", value: "read()", detail: "get data" },
      { label: "Process", value: "Python", detail: "test it" },
      { label: "Close", value: "with", detail: "safe cleanup" }
    ],
    code: `with open("users.txt", "r") as file:\n    users = file.read().splitlines()\n\nfor username in users:\n    print("Testing user:", username)`,
    codeExplain: [
      { line: 'with open("users.txt", "r") as file:', meaning: "Open users.txt for reading. with safely manages the file resource." },
      { line: "users = file.read().splitlines()", meaning: "Read the file and turn each line into one list item." },
      { line: "for username in users:", meaning: "Loop through every test user." },
      { line: 'print("Testing user:", username)', meaning: "Use each record in the automation flow." }
    ],
    testerProblem: "A file contains three URLs, one URL per line. Write Python that reads the file and prints each URL for testing.",
    testerHint: "Use with open(..., 'r') and splitlines(), then loop over the resulting list.",
    testerSolution: `with open("urls.txt", "r") as file:\n    urls = file.read().splitlines()\n\nfor url in urls:\n    print("Testing URL:", url)`,
    interview: ["How do you open a file in Python?", "What do r, w and a mean?", "Why is with preferred for file handling?", "How would you use a CSV file for data-driven testing?", "What should you do if a required test-data file does not exist?"],
    mistakes: ["Forgetting to close files when not using with", "Overwriting a file accidentally with w", "Hard-coding secrets into test-data files", "Not handling a missing file"],
    remember: "Use files for external test data and configuration; do not bury everything inside test code.",
    next: "Modern APIs and many test tools exchange JSON. Learning JSON is one of the most useful skills for an automation tester."
  },
  {
    id: 107,
    title: "JSON",
    subtitle: "Understand the language of API test data",
    duration: "20 min",
    emoji: "🔗",
    analogy: "JSON is like a neatly labelled delivery box. Instead of handing you random items, it says: status is 200, user is tester, roles are these. Python can turn that structured box into dictionaries and lists.",
    simple: "JSON is a text format used to exchange structured data. APIs commonly send JSON responses and accept JSON request bodies. In Python, JSON objects usually become dictionaries and JSON arrays become lists.",
    whyTester: ["Validate API response fields", "Send request bodies to APIs", "Read nested objects and arrays", "Create data-driven API and UI tests", "Compare expected and actual response data"],
    visual: [
      { label: "JSON object", value: "{ }", detail: "Python dict" },
      { label: "JSON array", value: "[ ]", detail: "Python list" },
      { label: "Key", value: "status", detail: "label" },
      { label: "Value", value: "200", detail: "data" }
    ],
    code: `import json\n\nresponse_text = '{"status": 200, "user": "tester", "roles": ["qa", "api"]}'\ndata = json.loads(response_text)\n\nassert data["status"] == 200\nassert "qa" in data["roles"]\n\nrequest_body = {"username": "tester", "active": True}\nrequest_json = json.dumps(request_body)`,
    codeExplain: [
      { line: "import json", meaning: "Load Python's built-in JSON module." },
      { line: "response_text = '{...}'", meaning: "This is JSON text, like the body returned by an API." },
      { line: "data = json.loads(response_text)", meaning: "Convert JSON text into Python objects. A JSON object becomes a dictionary." },
      { line: 'assert data["status"] == 200', meaning: "Validate a field from the API response." },
      { line: 'assert "qa" in data["roles"]', meaning: "Check that the returned list contains the expected role." },
      { line: 'request_body = {"username": "tester", "active": True}', meaning: "Build a Python dictionary representing the data we want to send." },
      { line: "request_json = json.dumps(request_body)", meaning: "Convert the Python dictionary into JSON text." }
    ],
    testerProblem: "An API returns `{\"status\": 200, \"message\": \"OK\", \"items\": [1, 2, 3]}`. Write checks that verify status is 200 and that there are 3 items.",
    testerHint: "After json.loads(), access status with data['status'] and the list with data['items'].",
    testerSolution: `import json\n\ntext = '{"status": 200, "message": "OK", "items": [1, 2, 3]}'\ndata = json.loads(text)\n\nassert data["status"] == 200\nassert len(data["items"]) == 3`,
    interview: ["What is JSON?", "What is the difference between json.loads() and json.dumps()?", "How does JSON map to Python dictionaries and lists?", "How would you validate a nested JSON response?", "How would you handle a missing JSON key?", "How do you compare expected and actual API responses without making tests too brittle?"],
    mistakes: ["Confusing JSON text with a Python dictionary", "Using single quotes as if they were valid JSON syntax", "Assuming every API field is always present", "Comparing huge JSON responses blindly when only important fields matter"],
    remember: "API testing often means: send JSON → receive JSON → parse it → validate important fields.",
    next: "You now have the Python foundation needed to move into pytest, API automation and browser automation."
  },
{
  "id": 129,
  "title": "Strings for testers",
  "subtitle": "Manipulate URLs, messages, IDs and test data safely",
  "duration": "20 min",
  "emoji": "🔤",
  "analogy": "Python is a toolbox for testers. Strings for testers is one tool; the important skill is choosing the right tool for the testing problem rather than writing code for its own sake.",
  "simple": "Strings for testers is a Python concept that helps testers write clearer, safer and more reusable automation code.",
  "whyTester": [
    "Write maintainable automation helpers",
    "Solve QA coding questions",
    "Read and debug existing test code",
    "Build confidence before learning larger frameworks"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Strings",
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
  "code": "def validate_order(order):\n    required = [\"id\", \"status\", \"amount\"]\n    return all(key in order for key in required) and order[\"amount\"] > 0\n\nassert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
  "codeExplain": [
    {
      "line": "def validate_order(order):",
      "meaning": "Understand this step as part of the strings for testers workflow."
    },
    {
      "line": "    required = [\"id\", \"status\", \"amount\"]",
      "meaning": "Understand this step as part of the strings for testers workflow."
    },
    {
      "line": "    return all(key in order for key in required) and order[\"amount\"] > 0",
      "meaning": "Understand this step as part of the strings for testers workflow."
    },
    {
      "line": "assert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
      "meaning": "Understand this step as part of the strings for testers workflow."
    }
  ],
  "testerProblem": "Use strings for testers to solve a small QA automation problem. Explain your assumptions and edge cases.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Break the problem into small functions, make inputs and outputs clear, add edge cases, and explain time/space complexity when relevant.",
  "interview": [
    "How would you explain strings for testers to a beginner?",
    "How would you test the code?",
    "What edge cases would you add?",
    "What is the time and space complexity?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Python in testing, clarity beats cleverness: readable code, predictable inputs, useful failures and testable functions matter most.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 130,
  "title": "Lists and tuples",
  "subtitle": "Work with collections of test values",
  "duration": "20 min",
  "emoji": "📋",
  "analogy": "Python is a toolbox for testers. Lists and tuples is one tool; the important skill is choosing the right tool for the testing problem rather than writing code for its own sake.",
  "simple": "Lists and tuples is a Python concept that helps testers write clearer, safer and more reusable automation code.",
  "whyTester": [
    "Write maintainable automation helpers",
    "Solve QA coding questions",
    "Read and debug existing test code",
    "Build confidence before learning larger frameworks"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Lists",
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
  "code": "def validate_order(order):\n    required = [\"id\", \"status\", \"amount\"]\n    return all(key in order for key in required) and order[\"amount\"] > 0\n\nassert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
  "codeExplain": [
    {
      "line": "def validate_order(order):",
      "meaning": "Understand this step as part of the lists and tuples workflow."
    },
    {
      "line": "    required = [\"id\", \"status\", \"amount\"]",
      "meaning": "Understand this step as part of the lists and tuples workflow."
    },
    {
      "line": "    return all(key in order for key in required) and order[\"amount\"] > 0",
      "meaning": "Understand this step as part of the lists and tuples workflow."
    },
    {
      "line": "assert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
      "meaning": "Understand this step as part of the lists and tuples workflow."
    }
  ],
  "testerProblem": "Use lists and tuples to solve a small QA automation problem. Explain your assumptions and edge cases.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Break the problem into small functions, make inputs and outputs clear, add edge cases, and explain time/space complexity when relevant.",
  "interview": [
    "How would you explain lists and tuples to a beginner?",
    "How would you test the code?",
    "What edge cases would you add?",
    "What is the time and space complexity?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Python in testing, clarity beats cleverness: readable code, predictable inputs, useful failures and testable functions matter most.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 131,
  "title": "Dictionaries and JSON",
  "subtitle": "Model API payloads and configuration data",
  "duration": "20 min",
  "emoji": "🧾",
  "analogy": "Python is a toolbox for testers. Dictionaries and JSON is one tool; the important skill is choosing the right tool for the testing problem rather than writing code for its own sake.",
  "simple": "Dictionaries and JSON is a Python concept that helps testers write clearer, safer and more reusable automation code.",
  "whyTester": [
    "Write maintainable automation helpers",
    "Solve QA coding questions",
    "Read and debug existing test code",
    "Build confidence before learning larger frameworks"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Dictionaries",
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
  "code": "def validate_order(order):\n    required = [\"id\", \"status\", \"amount\"]\n    return all(key in order for key in required) and order[\"amount\"] > 0\n\nassert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
  "codeExplain": [
    {
      "line": "def validate_order(order):",
      "meaning": "Understand this step as part of the dictionaries and json workflow."
    },
    {
      "line": "    required = [\"id\", \"status\", \"amount\"]",
      "meaning": "Understand this step as part of the dictionaries and json workflow."
    },
    {
      "line": "    return all(key in order for key in required) and order[\"amount\"] > 0",
      "meaning": "Understand this step as part of the dictionaries and json workflow."
    },
    {
      "line": "assert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
      "meaning": "Understand this step as part of the dictionaries and json workflow."
    }
  ],
  "testerProblem": "Use dictionaries and json to solve a small QA automation problem. Explain your assumptions and edge cases.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Break the problem into small functions, make inputs and outputs clear, add edge cases, and explain time/space complexity when relevant.",
  "interview": [
    "How would you explain dictionaries and json to a beginner?",
    "How would you test the code?",
    "What edge cases would you add?",
    "What is the time and space complexity?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Python in testing, clarity beats cleverness: readable code, predictable inputs, useful failures and testable functions matter most.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 132,
  "title": "Sets",
  "subtitle": "Find unique values and duplicates efficiently",
  "duration": "20 min",
  "emoji": "🧩",
  "analogy": "Python is a toolbox for testers. Sets is one tool; the important skill is choosing the right tool for the testing problem rather than writing code for its own sake.",
  "simple": "Sets is a Python concept that helps testers write clearer, safer and more reusable automation code.",
  "whyTester": [
    "Write maintainable automation helpers",
    "Solve QA coding questions",
    "Read and debug existing test code",
    "Build confidence before learning larger frameworks"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Sets",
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
  "code": "def validate_order(order):\n    required = [\"id\", \"status\", \"amount\"]\n    return all(key in order for key in required) and order[\"amount\"] > 0\n\nassert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
  "codeExplain": [
    {
      "line": "def validate_order(order):",
      "meaning": "Understand this step as part of the sets workflow."
    },
    {
      "line": "    required = [\"id\", \"status\", \"amount\"]",
      "meaning": "Understand this step as part of the sets workflow."
    },
    {
      "line": "    return all(key in order for key in required) and order[\"amount\"] > 0",
      "meaning": "Understand this step as part of the sets workflow."
    },
    {
      "line": "assert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
      "meaning": "Understand this step as part of the sets workflow."
    }
  ],
  "testerProblem": "Use sets to solve a small QA automation problem. Explain your assumptions and edge cases.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Break the problem into small functions, make inputs and outputs clear, add edge cases, and explain time/space complexity when relevant.",
  "interview": [
    "How would you explain sets to a beginner?",
    "How would you test the code?",
    "What edge cases would you add?",
    "What is the time and space complexity?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Python in testing, clarity beats cleverness: readable code, predictable inputs, useful failures and testable functions matter most.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 133,
  "title": "Comprehensions",
  "subtitle": "Write readable collection transformations",
  "duration": "20 min",
  "emoji": "⚡",
  "analogy": "Python is a toolbox for testers. Comprehensions is one tool; the important skill is choosing the right tool for the testing problem rather than writing code for its own sake.",
  "simple": "Comprehensions is a Python concept that helps testers write clearer, safer and more reusable automation code.",
  "whyTester": [
    "Write maintainable automation helpers",
    "Solve QA coding questions",
    "Read and debug existing test code",
    "Build confidence before learning larger frameworks"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Comprehensions",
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
  "code": "def validate_order(order):\n    required = [\"id\", \"status\", \"amount\"]\n    return all(key in order for key in required) and order[\"amount\"] > 0\n\nassert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
  "codeExplain": [
    {
      "line": "def validate_order(order):",
      "meaning": "Understand this step as part of the comprehensions workflow."
    },
    {
      "line": "    required = [\"id\", \"status\", \"amount\"]",
      "meaning": "Understand this step as part of the comprehensions workflow."
    },
    {
      "line": "    return all(key in order for key in required) and order[\"amount\"] > 0",
      "meaning": "Understand this step as part of the comprehensions workflow."
    },
    {
      "line": "assert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
      "meaning": "Understand this step as part of the comprehensions workflow."
    }
  ],
  "testerProblem": "Use comprehensions to solve a small QA automation problem. Explain your assumptions and edge cases.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Break the problem into small functions, make inputs and outputs clear, add edge cases, and explain time/space complexity when relevant.",
  "interview": [
    "How would you explain comprehensions to a beginner?",
    "How would you test the code?",
    "What edge cases would you add?",
    "What is the time and space complexity?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Python in testing, clarity beats cleverness: readable code, predictable inputs, useful failures and testable functions matter most.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 134,
  "title": "File handling",
  "subtitle": "Read and write test data and reports safely",
  "duration": "20 min",
  "emoji": "📁",
  "analogy": "Python is a toolbox for testers. File handling is one tool; the important skill is choosing the right tool for the testing problem rather than writing code for its own sake.",
  "simple": "File handling is a Python concept that helps testers write clearer, safer and more reusable automation code.",
  "whyTester": [
    "Write maintainable automation helpers",
    "Solve QA coding questions",
    "Read and debug existing test code",
    "Build confidence before learning larger frameworks"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "File",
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
  "code": "def validate_order(order):\n    required = [\"id\", \"status\", \"amount\"]\n    return all(key in order for key in required) and order[\"amount\"] > 0\n\nassert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
  "codeExplain": [
    {
      "line": "def validate_order(order):",
      "meaning": "Understand this step as part of the file handling workflow."
    },
    {
      "line": "    required = [\"id\", \"status\", \"amount\"]",
      "meaning": "Understand this step as part of the file handling workflow."
    },
    {
      "line": "    return all(key in order for key in required) and order[\"amount\"] > 0",
      "meaning": "Understand this step as part of the file handling workflow."
    },
    {
      "line": "assert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
      "meaning": "Understand this step as part of the file handling workflow."
    }
  ],
  "testerProblem": "Use file handling to solve a small QA automation problem. Explain your assumptions and edge cases.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Break the problem into small functions, make inputs and outputs clear, add edge cases, and explain time/space complexity when relevant.",
  "interview": [
    "How would you explain file handling to a beginner?",
    "How would you test the code?",
    "What edge cases would you add?",
    "What is the time and space complexity?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Python in testing, clarity beats cleverness: readable code, predictable inputs, useful failures and testable functions matter most.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 135,
  "title": "CSV testing",
  "subtitle": "Validate tabular test data with Python",
  "duration": "20 min",
  "emoji": "📊",
  "analogy": "Python is a toolbox for testers. CSV testing is one tool; the important skill is choosing the right tool for the testing problem rather than writing code for its own sake.",
  "simple": "CSV testing is a Python concept that helps testers write clearer, safer and more reusable automation code.",
  "whyTester": [
    "Write maintainable automation helpers",
    "Solve QA coding questions",
    "Read and debug existing test code",
    "Build confidence before learning larger frameworks"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "CSV",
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
  "code": "def validate_order(order):\n    required = [\"id\", \"status\", \"amount\"]\n    return all(key in order for key in required) and order[\"amount\"] > 0\n\nassert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
  "codeExplain": [
    {
      "line": "def validate_order(order):",
      "meaning": "Understand this step as part of the csv testing workflow."
    },
    {
      "line": "    required = [\"id\", \"status\", \"amount\"]",
      "meaning": "Understand this step as part of the csv testing workflow."
    },
    {
      "line": "    return all(key in order for key in required) and order[\"amount\"] > 0",
      "meaning": "Understand this step as part of the csv testing workflow."
    },
    {
      "line": "assert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
      "meaning": "Understand this step as part of the csv testing workflow."
    }
  ],
  "testerProblem": "Use csv testing to solve a small QA automation problem. Explain your assumptions and edge cases.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Break the problem into small functions, make inputs and outputs clear, add edge cases, and explain time/space complexity when relevant.",
  "interview": [
    "How would you explain csv testing to a beginner?",
    "How would you test the code?",
    "What edge cases would you add?",
    "What is the time and space complexity?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Python in testing, clarity beats cleverness: readable code, predictable inputs, useful failures and testable functions matter most.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 136,
  "title": "JSON testing",
  "subtitle": "Read, modify and assert API payloads",
  "duration": "20 min",
  "emoji": "🧾",
  "analogy": "Python is a toolbox for testers. JSON testing is one tool; the important skill is choosing the right tool for the testing problem rather than writing code for its own sake.",
  "simple": "JSON testing is a Python concept that helps testers write clearer, safer and more reusable automation code.",
  "whyTester": [
    "Write maintainable automation helpers",
    "Solve QA coding questions",
    "Read and debug existing test code",
    "Build confidence before learning larger frameworks"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "JSON",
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
  "code": "def validate_order(order):\n    required = [\"id\", \"status\", \"amount\"]\n    return all(key in order for key in required) and order[\"amount\"] > 0\n\nassert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
  "codeExplain": [
    {
      "line": "def validate_order(order):",
      "meaning": "Understand this step as part of the json testing workflow."
    },
    {
      "line": "    required = [\"id\", \"status\", \"amount\"]",
      "meaning": "Understand this step as part of the json testing workflow."
    },
    {
      "line": "    return all(key in order for key in required) and order[\"amount\"] > 0",
      "meaning": "Understand this step as part of the json testing workflow."
    },
    {
      "line": "assert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
      "meaning": "Understand this step as part of the json testing workflow."
    }
  ],
  "testerProblem": "Use json testing to solve a small QA automation problem. Explain your assumptions and edge cases.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Break the problem into small functions, make inputs and outputs clear, add edge cases, and explain time/space complexity when relevant.",
  "interview": [
    "How would you explain json testing to a beginner?",
    "How would you test the code?",
    "What edge cases would you add?",
    "What is the time and space complexity?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Python in testing, clarity beats cleverness: readable code, predictable inputs, useful failures and testable functions matter most.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 137,
  "title": "Modules and imports",
  "subtitle": "Split automation code into maintainable files",
  "duration": "20 min",
  "emoji": "🗂️",
  "analogy": "Python is a toolbox for testers. Modules and imports is one tool; the important skill is choosing the right tool for the testing problem rather than writing code for its own sake.",
  "simple": "Modules and imports is a Python concept that helps testers write clearer, safer and more reusable automation code.",
  "whyTester": [
    "Write maintainable automation helpers",
    "Solve QA coding questions",
    "Read and debug existing test code",
    "Build confidence before learning larger frameworks"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Modules",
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
  "code": "def validate_order(order):\n    required = [\"id\", \"status\", \"amount\"]\n    return all(key in order for key in required) and order[\"amount\"] > 0\n\nassert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
  "codeExplain": [
    {
      "line": "def validate_order(order):",
      "meaning": "Understand this step as part of the modules and imports workflow."
    },
    {
      "line": "    required = [\"id\", \"status\", \"amount\"]",
      "meaning": "Understand this step as part of the modules and imports workflow."
    },
    {
      "line": "    return all(key in order for key in required) and order[\"amount\"] > 0",
      "meaning": "Understand this step as part of the modules and imports workflow."
    },
    {
      "line": "assert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
      "meaning": "Understand this step as part of the modules and imports workflow."
    }
  ],
  "testerProblem": "Use modules and imports to solve a small QA automation problem. Explain your assumptions and edge cases.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Break the problem into small functions, make inputs and outputs clear, add edge cases, and explain time/space complexity when relevant.",
  "interview": [
    "How would you explain modules and imports to a beginner?",
    "How would you test the code?",
    "What edge cases would you add?",
    "What is the time and space complexity?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Python in testing, clarity beats cleverness: readable code, predictable inputs, useful failures and testable functions matter most.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 138,
  "title": "Virtual environments",
  "subtitle": "Keep project dependencies isolated",
  "duration": "20 min",
  "emoji": "📦",
  "analogy": "Python is a toolbox for testers. Virtual environments is one tool; the important skill is choosing the right tool for the testing problem rather than writing code for its own sake.",
  "simple": "Virtual environments is a Python concept that helps testers write clearer, safer and more reusable automation code.",
  "whyTester": [
    "Write maintainable automation helpers",
    "Solve QA coding questions",
    "Read and debug existing test code",
    "Build confidence before learning larger frameworks"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Virtual",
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
  "code": "def validate_order(order):\n    required = [\"id\", \"status\", \"amount\"]\n    return all(key in order for key in required) and order[\"amount\"] > 0\n\nassert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
  "codeExplain": [
    {
      "line": "def validate_order(order):",
      "meaning": "Understand this step as part of the virtual environments workflow."
    },
    {
      "line": "    required = [\"id\", \"status\", \"amount\"]",
      "meaning": "Understand this step as part of the virtual environments workflow."
    },
    {
      "line": "    return all(key in order for key in required) and order[\"amount\"] > 0",
      "meaning": "Understand this step as part of the virtual environments workflow."
    },
    {
      "line": "assert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
      "meaning": "Understand this step as part of the virtual environments workflow."
    }
  ],
  "testerProblem": "Use virtual environments to solve a small QA automation problem. Explain your assumptions and edge cases.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Break the problem into small functions, make inputs and outputs clear, add edge cases, and explain time/space complexity when relevant.",
  "interview": [
    "How would you explain virtual environments to a beginner?",
    "How would you test the code?",
    "What edge cases would you add?",
    "What is the time and space complexity?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Python in testing, clarity beats cleverness: readable code, predictable inputs, useful failures and testable functions matter most.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 139,
  "title": "pip and requirements",
  "subtitle": "Make Python test environments reproducible",
  "duration": "20 min",
  "emoji": "🧰",
  "analogy": "Python is a toolbox for testers. pip and requirements is one tool; the important skill is choosing the right tool for the testing problem rather than writing code for its own sake.",
  "simple": "pip and requirements is a Python concept that helps testers write clearer, safer and more reusable automation code.",
  "whyTester": [
    "Write maintainable automation helpers",
    "Solve QA coding questions",
    "Read and debug existing test code",
    "Build confidence before learning larger frameworks"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "pip",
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
  "code": "def validate_order(order):\n    required = [\"id\", \"status\", \"amount\"]\n    return all(key in order for key in required) and order[\"amount\"] > 0\n\nassert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
  "codeExplain": [
    {
      "line": "def validate_order(order):",
      "meaning": "Understand this step as part of the pip and requirements workflow."
    },
    {
      "line": "    required = [\"id\", \"status\", \"amount\"]",
      "meaning": "Understand this step as part of the pip and requirements workflow."
    },
    {
      "line": "    return all(key in order for key in required) and order[\"amount\"] > 0",
      "meaning": "Understand this step as part of the pip and requirements workflow."
    },
    {
      "line": "assert validate_order({\"id\": 10, \"status\": \"PAID\", \"amount\": 100}) is True",
      "meaning": "Understand this step as part of the pip and requirements workflow."
    }
  ],
  "testerProblem": "Use pip and requirements to solve a small QA automation problem. Explain your assumptions and edge cases.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Break the problem into small functions, make inputs and outputs clear, add edge cases, and explain time/space complexity when relevant.",
  "interview": [
    "How would you explain pip and requirements to a beginner?",
    "How would you test the code?",
    "What edge cases would you add?",
    "What is the time and space complexity?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Python in testing, clarity beats cleverness: readable code, predictable inputs, useful failures and testable functions matter most.",
  "next": "Next, apply this idea in a realistic tester scenario."
}
];
