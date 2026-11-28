export type Lesson = {
  id: number;
  title: string;
  subtitle: string;
  duration: string;
  section: string;
  explanation: string;
  takeaway: string;
  question: string;
  answers: string[];
  correctAnswer: number;
  feedback: string;
};

export const lessons: Lesson[] = [
  {
    id: 1,
    title: "Meet a website",
    subtitle: "Understand what you're looking at",
    duration: "2 min",
    section: "START HERE",
    explanation:
      "A website is a collection of pages you visit in a browser. You may click buttons, type information, choose options, or read content.",
    takeaway: "Start by asking: “If I click this, what should happen?”",
    question: "Which thing can a person do on a website?",
    answers: ["Click a button", "Only look at the screen", "Nothing interactive"],
    correctAnswer: 0,
    feedback: "Websites often let people interact by clicking, typing, or choosing."
  },
  {
    id: 2,
    title: "What is testing?",
    subtitle: "Learn the tester's job",
    duration: "3 min",
    section: "THE TESTER'S JOB",
    explanation:
      "Testing means checking whether software behaves as expected. A tester tries normal situations and unusual situations to find problems.",
    takeaway: "Compare what happened with what should have happened.",
    question: "A login page should reject a wrong password. What should you do?",
    answers: ["Try a wrong password and observe", "Assume it works", "Only check the page color"],
    correctAnswer: 0,
    feedback: "Testing compares the actual result with the expected result."
  },
  {
    id: 3,
    title: "Try a website",
    subtitle: "Practice checking a login page",
    duration: "4 min",
    section: "HANDS-ON",
    explanation:
      "Use the demo login below. This is a pretend page; it does not send or save anything you type.",
    takeaway: "Try a username with no password and observe the message.",
    question: "What is useful to test on a login page?",
    answers: ["What happens when the password is empty", "Whether the logo is pretty", "Only whether the page loads"],
    correctAnswer: 0,
    feedback: "Empty input is a useful test condition. The page should guide the user clearly."
  },
  {
    id: 4,
    title: "Find your first bug",
    subtitle: "Spot unexpected behavior",
    duration: "3 min",
    section: "BUG HUNT",
    explanation:
      "A bug is when software behaves differently from what is expected. A good bug report includes steps, the actual result, and the expected result.",
    takeaway: "Be specific: what did you do, what happened, and what should happen?",
    question: "Which is the clearest bug report?",
    answers: ["It is broken", "Empty password shows Welcome; expected a password-required message", "Login page is bad"],
    correctAnswer: 1,
    feedback: "A clear report helps developers reproduce and fix the problem."
  },
  {
    id: 5,
    title: "Meet automation",
    subtitle: "Let the computer repeat a check",
    duration: "3 min",
    section: "AUTOMATION",
    explanation:
      "Manual testing is performed by a person. In automation, a tester writes instructions so a computer can repeat steps and check results.",
    takeaway: "Automation repeats checks; the tester still decides what should be checked.",
    question: "Who decides what the test should check?",
    answers: ["The tester", "The computer magically knows", "The website's color"],
    correctAnswer: 0,
    feedback: "The tester defines the expected behavior. The computer follows the instructions."
  },
  {
    id: 6,
    title: "Your first test",
    subtitle: "Read a tiny Python check",
    duration: "4 min",
    section: "YOUR FIRST TEST",
    explanation:
      "A small test can check a condition and show a message. You do not need to memorize the code yet—just understand what each line is asking.",
    takeaway: "An if statement checks a condition. print() shows a message.",
    question: "What does an if statement do?",
    answers: ["Checks whether a condition is true", "Creates a website", "Automatically fixes a bug"],
    correctAnswer: 0,
    feedback: "An if statement lets code make a decision based on a condition."
  }
];