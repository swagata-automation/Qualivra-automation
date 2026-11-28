export type AssessmentQuestion = {
  id: string;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

export const assessmentQuestions: AssessmentQuestion[] = [
  { id: "py-1", topic: "Python", difficulty: "Easy", question: "An API returns a list of users. Which Python type is most natural for the whole collection?", options: ["list", "bool", "int", "None"], correctAnswer: 0, explanation: "A JSON array commonly becomes a Python list, which you can loop through and validate." },
  { id: "py-2", topic: "Python", difficulty: "Medium", question: "Why would a tester use a function in automation?", options: ["To reuse a test action", "To make the browser faster", "To replace assertions", "To avoid all test data"], correctAnswer: 0, explanation: "Functions package reusable behavior such as login(), create_user(), or validate_response()." },
  { id: "py-3", topic: "Python", difficulty: "Hard", question: "What is a strong reason to catch an exception around an API call?", options: ["To hide every failure", "To handle an expected failure path and preserve useful diagnostics", "To make all tests pass", "To remove assertions"], correctAnswer: 1, explanation: "Good exception handling makes failures understandable; it should never be used to hide defects." },
  { id: "pt-1", topic: "pytest", difficulty: "Easy", question: "What does an assertion do in a test?", options: ["Checks an expected condition", "Starts Git", "Creates a database", "Opens a browser automatically"], correctAnswer: 0, explanation: "Assertions compare the actual result with the expected result." },
  { id: "pt-2", topic: "pytest", difficulty: "Medium", question: "What is a fixture mainly used for?", options: ["Reusable test setup or test resources", "Renaming tests", "Writing CSS", "Publishing a website"], correctAnswer: 0, explanation: "Fixtures provide repeatable setup and resources such as authenticated clients, test data, or browser contexts." },
  { id: "pt-3", topic: "pytest", difficulty: "Hard", question: "Why is parametrization useful?", options: ["It runs one test against multiple data sets", "It deletes failed tests", "It replaces version control", "It guarantees no flaky tests"], correctAnswer: 0, explanation: "Parametrization reduces duplicated test code while covering multiple inputs." },
  { id: "api-1", topic: "API", difficulty: "Easy", question: "A successful GET returns HTTP 200. What should a tester do next?", options: ["Assume the API is correct", "Validate the response body and important headers", "Only check the browser", "Delete the response"], correctAnswer: 1, explanation: "A 200 status is only one contract check. The payload and other response details also need validation." },
  { id: "api-2", topic: "API", difficulty: "Medium", question: "Which method is commonly used to partially update a resource?", options: ["GET", "PATCH", "TRACE", "HEAD"], correctAnswer: 1, explanation: "PATCH is commonly used for partial updates; exact API semantics depend on the service contract." },
  { id: "api-3", topic: "API", difficulty: "Hard", question: "Why should negative API tests be part of an automation suite?", options: ["They prove the API rejects invalid or unauthorized requests correctly", "They make tests slower", "They remove authentication", "They only test UI colors"], correctAnswer: 0, explanation: "Robust APIs must fail safely and predictably for invalid input, missing permissions, and bad state." },
  { id: "web-1", topic: "Web", difficulty: "Easy", question: "Why does a browser automation test need a locator?", options: ["To identify the element it should interact with", "To compile Python", "To create a Git branch", "To store SQL"], correctAnswer: 0, explanation: "A locator tells the automation tool which page element to click, fill, read, or assert." },
  { id: "web-2", topic: "Web", difficulty: "Medium", question: "What is usually better than sleep(5) for a dynamic page?", options: ["Wait for a meaningful condition", "Always sleep for 30 seconds", "Refresh repeatedly", "Ignore the element"], correctAnswer: 0, explanation: "Condition-based waits are faster and more reliable than fixed delays." },
  { id: "web-3", topic: "Web", difficulty: "Hard", question: "What problem does Page Object Model help solve?", options: ["It centralizes page interactions and reduces duplicated locator logic", "It replaces testing", "It makes every test one line", "It removes browsers"], correctAnswer: 0, explanation: "POM creates a maintainable abstraction around page behavior and locators." },
  { id: "sql-1", topic: "SQL", difficulty: "Easy", question: "Which clause filters rows before grouping?", options: ["WHERE", "ORDER BY", "JOIN", "DROP"], correctAnswer: 0, explanation: "WHERE filters rows that meet a condition." },
  { id: "sql-2", topic: "SQL", difficulty: "Medium", question: "A UI shows an order total that looks wrong. What is a useful DB test?", options: ["Query the order and its line items and compare the calculated total", "Change production data", "Only inspect the logo", "Skip the backend"], correctAnswer: 0, explanation: "A safe read-only query can help determine whether the defect is in stored data or presentation logic." },
  { id: "sql-3", topic: "SQL", difficulty: "Hard", question: "Why should automated DB checks generally avoid destructive queries?", options: ["Tests should protect shared environments and preserve data", "DELETE is never valid SQL", "SELECT cannot be automated", "Databases cannot be tested"], correctAnswer: 0, explanation: "Test automation should be controlled and safe; destructive operations need strict isolation and explicit intent." },
  { id: "fw-1", topic: "Framework", difficulty: "Easy", question: "What is the main benefit of central configuration?", options: ["It avoids hard-coding environment details in every test", "It removes assertions", "It makes tests manual", "It replaces Git"], correctAnswer: 0, explanation: "Central configuration lets the same tests run against different environments with controlled settings." },
  { id: "fw-2", topic: "Framework", difficulty: "Medium", question: "What should good logging help you answer after a failed test?", options: ["What happened, where it happened, and with which test data", "Who designed the logo", "How to skip all tests", "Why Git exists"], correctAnswer: 0, explanation: "Useful logs shorten debugging by preserving context and evidence." },
  { id: "fw-3", topic: "Framework", difficulty: "Hard", question: "What is a strong response to a flaky-test problem?", options: ["Identify the source, collect evidence, fix synchronization/state issues, and monitor recurrence", "Retry forever until green", "Delete the test", "Ignore it in CI"], correctAnswer: 0, explanation: "Retries can mask symptoms; the goal is to understand and remove the instability." },
];

export const interviewPrompts = [
  "Explain your automation framework to a senior interviewer in two minutes.",
  "A test passes locally but fails in CI. Walk through your debugging process.",
  "How would you design API + UI coverage for a new checkout feature?",
  "Tell me when you would automate a test and when you would keep it manual.",
  "How would you reduce 30 minutes of flaky UI test execution?",
];
