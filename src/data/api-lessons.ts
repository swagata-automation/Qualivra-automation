export const apiLessons = [
  { id: 301, title: "What is an API?", subtitle: "Understand how systems talk to each other", duration: "12 min", emoji: "🔌", analogy: "Imagine a restaurant. You tell the waiter what you want, the kitchen prepares it, and the waiter brings the result. An API is like the waiter between software systems.", simple: "A client sends a request. The server processes it and sends a response.", whyTester: ["Understand what you are actually testing", "Read API documentation and requirements", "Design positive and negative API scenarios", "Connect API checks to UI and end-to-end flows"], visual: [{label:"Client",value:"Request",detail:"asks for something"},{label:"API",value:"Route",detail:"where it goes"},{label:"Server",value:"Process",detail:"does the work"},{label:"Response",value:"Result",detail:"comes back"}], code:`import requests\n\nresponse = requests.get("https://example.com/api/users")\nprint(response.status_code)`, codeExplain:[{line:"import requests",meaning:"Load the Python HTTP library used to send requests."},{line:"requests.get(...) ",meaning:"Send an HTTP GET request to the API endpoint."},{line:"response.status_code",meaning:"Read the HTTP status code returned by the server."}], testerProblem:"You call a health endpoint. Write a test that sends GET and verifies that the response status is 200.", testerHint:"Use requests.get() and assert response.status_code == 200.", testerSolution:`import requests\n\ndef test_health():\n    response = requests.get("https://example.com/health")\n    assert response.status_code == 200`, interview:["What is an API?","What is the difference between client and server?","What does an endpoint mean?","What is the purpose of an HTTP status code?"], mistakes:["Testing only the status code","Ignoring negative scenarios","Hard-coding secrets in test code"], remember:"An API test verifies the contract between a client and a service.", next:"Next, learn HTTP methods and when a tester should use each one."},
  { id: 302, title: "HTTP methods", subtitle: "GET, POST, PUT, PATCH and DELETE", duration: "16 min", emoji: "🌐", analogy: "Think of a library: GET means look up a book, POST means add a new book, PUT means replace the book record, PATCH means change part of it, DELETE means remove it.", simple: "HTTP methods describe the kind of operation the client wants the server to perform.", whyTester:["Choose the correct request for a scenario","Validate CRUD behavior","Build complete API test coverage","Explain API testing clearly in interviews"], visual:[{label:"GET",value:"Read",detail:"fetch data"},{label:"POST",value:"Create",detail:"new resource"},{label:"PUT/PATCH",value:"Update",detail:"change data"},{label:"DELETE",value:"Remove",detail:"delete data"}], code:`import requests\n\nresponse = requests.post(\n    "https://example.com/api/users",\n    json={"name": "Test User"}\n)\nassert response.status_code == 201`, codeExplain:[{line:"requests.post(...) ",meaning:"Send a POST request because we are creating a resource."},{line:"json={...}",meaning:"Send structured JSON data in the request body."},{line:"assert response.status_code == 201",meaning:"Verify the server reports successful creation."}], testerProblem:"Which HTTP method would you choose to retrieve a user, create a user, partially update an email address, and delete a user?", testerHint:"Think Read, Create, Partial Update, Remove.", testerSolution:`GET    -> retrieve\nPOST   -> create\nPATCH  -> partially update\nDELETE -> remove`, interview:["GET vs POST?","PUT vs PATCH?","What is idempotency?","Which method would you use to create a resource?"], mistakes:["Using POST for everything","Confusing PUT and PATCH","Not checking the response body after a successful write"], remember:"Choose the HTTP method based on the behavior, not because one method feels familiar.", next:"Now validate status codes, headers and response bodies."},
  { id: 303, title: "Response validation", subtitle: "Check more than just 200", duration: "15 min", emoji: "✅", analogy: "If a parcel arrives, you don't only check that the box exists. You check the label, contents, condition and expected item. API validation works the same way.", simple: "A strong API test validates status, headers, body structure, values and business rules.", whyTester:["Catch incorrect data even when status is 200","Validate API contracts","Test required and optional fields","Detect regressions in business behavior"], visual:[{label:"Status",value:"200",detail:"request outcome"},{label:"Headers",value:"Content-Type",detail:"metadata"},{label:"Body",value:"JSON",detail:"data"},{label:"Rule",value:"Expected",detail:"business behavior"}], code:`response = requests.get("https://example.com/api/user/10")\ndata = response.json()\n\nassert response.status_code == 200\nassert data["id"] == 10\nassert "email" in data`, codeExplain:[{line:"data = response.json()",meaning:"Convert a JSON response into Python data structures you can inspect."},{line:"assert response.status_code == 200",meaning:"Check the HTTP outcome."},{line:"assert data[\"id\"] == 10",meaning:"Check a specific business value."},{line:"assert \"email\" in data",meaning:"Check that a required field exists."}], testerProblem:"An API returns 200 but the user object is missing the email field. Write an assertion that should fail when email is absent.", testerHint:"Check whether the key exists in the response dictionary.", testerSolution:`assert "email" in data`, interview:["What should an API test validate?","Can a 200 response still mean a test failure?","How do you validate a JSON response?","What is contract testing?"], mistakes:["Only asserting status code","Assuming fields always exist","Not checking data types or business rules"], remember:"200 only tells you the HTTP request succeeded; it does not prove the response is correct.", next:"Next, learn negative testing and authentication."},
  { id: 304, title: "Negative testing & authentication", subtitle: "Prove the API rejects bad requests safely", duration: "18 min", emoji: "🛡️", analogy: "A good security guard doesn't only let the right people in. They also correctly stop people without permission and explain the right reason.", simple: "Negative tests deliberately send invalid, missing or unauthorized data and verify the API responds correctly.", whyTester:["Test validation rules","Verify authentication and authorization","Prevent security regressions","Cover real production failure paths"], visual:[{label:"Input",value:"Invalid",detail:"bad data"},{label:"Auth",value:"Missing",detail:"no credentials"},{label:"Server",value:"Reject",detail:"controlled response"},{label:"Test",value:"Assert",detail:"expected error"}], code:`response = requests.post(\n    "https://example.com/api/login",\n    json={"username": "wrong", "password": "wrong"}\n)\n\nassert response.status_code == 401`, codeExplain:[{line:"json={...}",meaning:"Send deliberately invalid credentials."},{line:"response.status_code",meaning:"Read the server's authentication result."},{line:"assert ... == 401",meaning:"Verify unauthorized access is rejected as expected."}], testerProblem:"Write a test for a protected endpoint when no Authorization header is supplied. The expected status is 401.", testerHint:"Send the request without credentials and assert 401.", testerSolution:`response = requests.get("https://example.com/api/profile")\nassert response.status_code == 401`, interview:["Authentication vs authorization?","401 vs 403?","What negative API scenarios would you test?","Where should API secrets be stored?"], mistakes:["Logging access tokens","Using production credentials in source code","Testing only happy paths"], remember:"A mature tester proves both that valid behavior works and invalid behavior is rejected safely.", next:"Next, build reusable API helpers and connect them to pytest."},
  { id: 305, title: "API + pytest framework", subtitle: "Turn API checks into maintainable automation", duration: "20 min", emoji: "🏗️", analogy: "A single test is like one tool. A framework is the toolbox: organized, reusable and easy for the whole team to extend.", simple: "Keep request logic, test data, assertions and configuration organized so tests remain readable and reusable.", whyTester:["Avoid copy-pasting API calls","Share authentication and clients","Separate test data from test logic","Make CI execution predictable"], visual:[{label:"Client",value:"api_client.py",detail:"request helpers"},{label:"Tests",value:"test_users.py",detail:"assert behavior"},{label:"Data",value:"JSON",detail:"test inputs"},{label:"Config",value:"env",detail:"safe settings"}], code:`import requests\n\ndef get_user(user_id):\n    return requests.get(f"https://example.com/api/users/{user_id}")\n\ndef test_user_exists():\n    response = get_user(10)\n    assert response.status_code == 200\n    assert response.json()["id"] == 10`, codeExplain:[{line:"def get_user(user_id):",meaning:"Put repeated request logic into one reusable helper."},{line:"return requests.get(...) ",meaning:"The helper sends the request and returns the response."},{line:"def test_user_exists():",meaning:"The test focuses on behavior and assertions instead of HTTP plumbing."},{line:"assert response.json()[\"id\"] == 10",meaning:"Validate the returned business data."}], testerProblem:"Create a helper called get_status() that returns a GET response, then write a test that checks status 200.", testerHint:"Move requests.get into the helper and call that helper from the test.", testerSolution:`def get_status():\n    return requests.get("https://example.com/health")\n\ndef test_health():\n    response = get_status()\n    assert response.status_code == 200`, interview:["How would you structure an API automation framework?","What belongs in a client/helper versus a test?","How do you manage environments?","How do you keep secrets out of source control?","How would you run API tests in CI?"], mistakes:["Huge test functions","Duplicated request code","Hard-coded URLs and credentials","Mixing setup, HTTP calls and assertions everywhere"], remember:"A good framework makes the next test easier to write, not just the current test possible.", next:"API foundations complete. Next: connect Python + pytest to browser automation with Playwright/Selenium."},
{
  "id": 306,
  "title": "API request anatomy",
  "subtitle": "Read URL, method, headers, params and body as one contract",
  "duration": "20 min",
  "emoji": "📨",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. API request anatomy adds one more important checkpoint.",
  "simple": "API request anatomy is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the api request anatomy workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the api request anatomy workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the api request anatomy workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the api request anatomy workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the api request anatomy workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply api request anatomy. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test api request anatomy?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For API request anatomy, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 307,
  "title": "Query parameters & path parameters",
  "subtitle": "Validate filtering, pagination and resource identity",
  "duration": "20 min",
  "emoji": "🔎",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. Query parameters & path parameters adds one more important checkpoint.",
  "simple": "Query parameters & path parameters is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Query",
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the query parameters & path parameters workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the query parameters & path parameters workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the query parameters & path parameters workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the query parameters & path parameters workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the query parameters & path parameters workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply query parameters & path parameters. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test query parameters & path parameters?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Query parameters & path parameters, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 308,
  "title": "Headers & content negotiation",
  "subtitle": "Test Content-Type, Accept, correlation and caching headers",
  "duration": "20 min",
  "emoji": "📬",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. Headers & content negotiation adds one more important checkpoint.",
  "simple": "Headers & content negotiation is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Headers",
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the headers & content negotiation workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the headers & content negotiation workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the headers & content negotiation workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the headers & content negotiation workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the headers & content negotiation workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply headers & content negotiation. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test headers & content negotiation?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Headers & content negotiation, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 309,
  "title": "JSON schema validation",
  "subtitle": "Prove response shape, required fields and types",
  "duration": "20 min",
  "emoji": "🧾",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. JSON schema validation adds one more important checkpoint.",
  "simple": "JSON schema validation is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the json schema validation workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the json schema validation workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the json schema validation workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the json schema validation workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the json schema validation workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply json schema validation. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test json schema validation?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For JSON schema validation, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 310,
  "title": "Authentication vs authorization",
  "subtitle": "Separate identity from permission checks",
  "duration": "20 min",
  "emoji": "🔐",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. Authentication vs authorization adds one more important checkpoint.",
  "simple": "Authentication vs authorization is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Authentication",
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the authentication vs authorization workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the authentication vs authorization workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the authentication vs authorization workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the authentication vs authorization workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the authentication vs authorization workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply authentication vs authorization. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test authentication vs authorization?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Authentication vs authorization, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 311,
  "title": "OAuth2 & JWT testing",
  "subtitle": "Validate token-based flows without leaking credentials",
  "duration": "20 min",
  "emoji": "🎟️",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. OAuth2 & JWT testing adds one more important checkpoint.",
  "simple": "OAuth2 & JWT testing is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "OAuth2",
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the oauth2 & jwt testing workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the oauth2 & jwt testing workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the oauth2 & jwt testing workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the oauth2 & jwt testing workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the oauth2 & jwt testing workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply oauth2 & jwt testing. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test oauth2 & jwt testing?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For OAuth2 & JWT testing, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 312,
  "title": "Business rule validation",
  "subtitle": "Verify domain rules rather than only transport success",
  "duration": "20 min",
  "emoji": "💼",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. Business rule validation adds one more important checkpoint.",
  "simple": "Business rule validation is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Business",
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the business rule validation workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the business rule validation workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the business rule validation workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the business rule validation workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the business rule validation workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply business rule validation. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test business rule validation?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Business rule validation, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 313,
  "title": "Data integrity & reconciliation",
  "subtitle": "Compare API results with source-of-truth data",
  "duration": "20 min",
  "emoji": "🔗",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. Data integrity & reconciliation adds one more important checkpoint.",
  "simple": "Data integrity & reconciliation is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Data",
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the data integrity & reconciliation workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the data integrity & reconciliation workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the data integrity & reconciliation workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the data integrity & reconciliation workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the data integrity & reconciliation workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply data integrity & reconciliation. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test data integrity & reconciliation?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Data integrity & reconciliation, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 314,
  "title": "API chaining",
  "subtitle": "Use one response safely as the input to the next request",
  "duration": "20 min",
  "emoji": "⛓️",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. API chaining adds one more important checkpoint.",
  "simple": "API chaining is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the api chaining workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the api chaining workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the api chaining workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the api chaining workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the api chaining workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply api chaining. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test api chaining?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For API chaining, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 315,
  "title": "Parameterized API tests",
  "subtitle": "Cover many valid and invalid inputs without duplication",
  "duration": "20 min",
  "emoji": "🧮",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. Parameterized API tests adds one more important checkpoint.",
  "simple": "Parameterized API tests is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Parameterized",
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the parameterized api tests workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the parameterized api tests workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the parameterized api tests workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the parameterized api tests workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the parameterized api tests workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply parameterized api tests. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test parameterized api tests?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Parameterized API tests, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 316,
  "title": "Pagination, sorting & filtering",
  "subtitle": "Test boundaries, stable ordering and complete datasets",
  "duration": "20 min",
  "emoji": "📚",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. Pagination, sorting & filtering adds one more important checkpoint.",
  "simple": "Pagination, sorting & filtering is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Pagination,",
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the pagination, sorting & filtering workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the pagination, sorting & filtering workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the pagination, sorting & filtering workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the pagination, sorting & filtering workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the pagination, sorting & filtering workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply pagination, sorting & filtering. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test pagination, sorting & filtering?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Pagination, sorting & filtering, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 317,
  "title": "Rate limiting",
  "subtitle": "Verify controlled behavior when clients exceed allowed traffic",
  "duration": "20 min",
  "emoji": "🚦",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. Rate limiting adds one more important checkpoint.",
  "simple": "Rate limiting is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Rate",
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the rate limiting workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the rate limiting workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the rate limiting workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the rate limiting workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the rate limiting workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply rate limiting. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test rate limiting?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Rate limiting, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 318,
  "title": "Timeouts & retries",
  "subtitle": "Distinguish transient failures from genuine defects",
  "duration": "20 min",
  "emoji": "⏳",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. Timeouts & retries adds one more important checkpoint.",
  "simple": "Timeouts & retries is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Timeouts",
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the timeouts & retries workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the timeouts & retries workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the timeouts & retries workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the timeouts & retries workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the timeouts & retries workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply timeouts & retries. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test timeouts & retries?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Timeouts & retries, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 319,
  "title": "Idempotency & duplicate requests",
  "subtitle": "Prevent repeated operations from corrupting business state",
  "duration": "20 min",
  "emoji": "♻️",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. Idempotency & duplicate requests adds one more important checkpoint.",
  "simple": "Idempotency & duplicate requests is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Idempotency",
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the idempotency & duplicate requests workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the idempotency & duplicate requests workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the idempotency & duplicate requests workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the idempotency & duplicate requests workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the idempotency & duplicate requests workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply idempotency & duplicate requests. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test idempotency & duplicate requests?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Idempotency & duplicate requests, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 320,
  "title": "Contract testing",
  "subtitle": "Detect breaking changes between API consumers and providers",
  "duration": "20 min",
  "emoji": "📜",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. Contract testing adds one more important checkpoint.",
  "simple": "Contract testing is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Contract",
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the contract testing workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the contract testing workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the contract testing workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the contract testing workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the contract testing workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply contract testing. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test contract testing?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Contract testing, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 321,
  "title": "Mocking external services",
  "subtitle": "Test your system when a dependency is unavailable or expensive",
  "duration": "20 min",
  "emoji": "🧪",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. Mocking external services adds one more important checkpoint.",
  "simple": "Mocking external services is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Mocking",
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the mocking external services workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the mocking external services workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the mocking external services workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the mocking external services workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the mocking external services workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply mocking external services. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test mocking external services?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Mocking external services, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 322,
  "title": "Async APIs & eventual consistency",
  "subtitle": "Test workflows where the result is not immediate",
  "duration": "20 min",
  "emoji": "🔄",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. Async APIs & eventual consistency adds one more important checkpoint.",
  "simple": "Async APIs & eventual consistency is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Async",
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the async apis & eventual consistency workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the async apis & eventual consistency workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the async apis & eventual consistency workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the async apis & eventual consistency workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the async apis & eventual consistency workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply async apis & eventual consistency. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test async apis & eventual consistency?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Async APIs & eventual consistency, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 323,
  "title": "Webhooks",
  "subtitle": "Validate callbacks, signatures, retries and duplicate delivery",
  "duration": "20 min",
  "emoji": "📣",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. Webhooks adds one more important checkpoint.",
  "simple": "Webhooks is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Webhooks",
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the webhooks workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the webhooks workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the webhooks workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the webhooks workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the webhooks workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply webhooks. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test webhooks?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For Webhooks, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 324,
  "title": "API security testing",
  "subtitle": "Cover auth bypass, injection, sensitive data and abuse cases",
  "duration": "20 min",
  "emoji": "🛡️",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. API security testing adds one more important checkpoint.",
  "simple": "API security testing is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the api security testing workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the api security testing workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the api security testing workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the api security testing workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the api security testing workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply api security testing. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test api security testing?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For API security testing, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 325,
  "title": "API observability",
  "subtitle": "Use logs, correlation IDs and traces to diagnose failures",
  "duration": "20 min",
  "emoji": "🔬",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. API observability adds one more important checkpoint.",
  "simple": "API observability is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the api observability workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the api observability workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the api observability workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the api observability workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the api observability workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply api observability. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test api observability?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For API observability, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 326,
  "title": "API test data strategy",
  "subtitle": "Create deterministic, isolated and cleanup-safe data",
  "duration": "20 min",
  "emoji": "🗃️",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. API test data strategy adds one more important checkpoint.",
  "simple": "API test data strategy is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the api test data strategy workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the api test data strategy workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the api test data strategy workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the api test data strategy workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the api test data strategy workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply api test data strategy. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test api test data strategy?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For API test data strategy, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 327,
  "title": "API framework configuration",
  "subtitle": "Separate clients, environments, secrets and assertions",
  "duration": "20 min",
  "emoji": "⚙️",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. API framework configuration adds one more important checkpoint.",
  "simple": "API framework configuration is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the api framework configuration workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the api framework configuration workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the api framework configuration workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the api framework configuration workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the api framework configuration workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply api framework configuration. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test api framework configuration?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For API framework configuration, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 328,
  "title": "API reporting & evidence",
  "subtitle": "Capture request context and response evidence safely",
  "duration": "20 min",
  "emoji": "📊",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. API reporting & evidence adds one more important checkpoint.",
  "simple": "API reporting & evidence is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the api reporting & evidence workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the api reporting & evidence workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the api reporting & evidence workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the api reporting & evidence workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the api reporting & evidence workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply api reporting & evidence. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test api reporting & evidence?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For API reporting & evidence, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 329,
  "title": "API CI pipeline",
  "subtitle": "Run fast checks first and publish useful results",
  "duration": "20 min",
  "emoji": "🚀",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. API CI pipeline adds one more important checkpoint.",
  "simple": "API CI pipeline is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the api ci pipeline workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the api ci pipeline workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the api ci pipeline workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the api ci pipeline workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the api ci pipeline workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply api ci pipeline. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test api ci pipeline?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For API CI pipeline, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 330,
  "title": "API capstone: payment flow",
  "subtitle": "Combine auth, business rules, data integrity and failure handling",
  "duration": "20 min",
  "emoji": "🏦",
  "analogy": "Think of an API like a service counter: you check what you send, what the service promises, what it returns, and whether the final business result is correct. API capstone: payment flow adds one more important checkpoint.",
  "simple": "API capstone: payment flow is an API testing capability that should be validated at request, response, contract and business-rule levels.",
  "whyTester": [
    "Validate service behavior independently of the UI",
    "Catch contract and business-rule regressions early",
    "Build reusable API checks for CI",
    "Explain the reasoning behind API test coverage"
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
  "code": "import requests\n\nresponse = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "codeExplain": [
    {
      "line": "import requests",
      "meaning": "Understand this step as part of the api capstone: payment flow workflow."
    },
    {
      "line": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})",
      "meaning": "Understand this step as part of the api capstone: payment flow workflow."
    },
    {
      "line": "assert response.status_code == 200",
      "meaning": "Understand this step as part of the api capstone: payment flow workflow."
    },
    {
      "line": "data = response.json()",
      "meaning": "Understand this step as part of the api capstone: payment flow workflow."
    },
    {
      "line": "assert data[\"orderId\"] == 10025",
      "meaning": "Understand this step as part of the api capstone: payment flow workflow."
    }
  ],
  "testerProblem": "You are testing an API and need to apply api capstone: payment flow. Describe the main positive, negative and data-integrity checks you would automate.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "response = requests.get(f\"{BASE_URL}/orders/10025\", headers={\"Authorization\": f\"Bearer {token}\"})\nassert response.status_code == 200\ndata = response.json()\nassert data[\"orderId\"] == 10025",
  "interview": [
    "How would you test api capstone: payment flow?",
    "What would you validate beyond the status code?",
    "What negative cases would you add?",
    "How would you make this reliable in CI?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "For API capstone: payment flow, validate both the technical contract and the business outcome; one without the other can still miss a defect.",
  "next": "Next, apply this idea in a realistic tester scenario."
}
];
