"use client";

import { useEffect, useMemo, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { pythonLessons } from "../src/data/python-lessons";
import { pytestLessons } from "../src/data/pytest-lessons";
import { apiLessons } from "../src/data/api-lessons";
import { playwrightLessons } from "../src/data/playwright-lessons";
import { frameworkLessons } from "../src/data/framework-lessons";
import { sqlLessons } from "../src/data/sql-lessons";
import { devtoolsLessons } from "../src/data/devtools-lessons";
import { interviewLessons } from "../src/data/interview-lessons";
import { assessmentQuestions, interviewPrompts } from "../src/data/assessment-data";

type View = "path" | "automation" | "studio" | "assessment";
type Track = "python" | "pytest" | "api" | "playwright" | "framework" | "sql" | "devtools" | "interview";
const PROGRESS_KEY = "qualivra-python-progress-v3";
const PYTEST_PROGRESS_KEY = "qualivra-pytest-progress-v1";
const API_PROGRESS_KEY = "qualivra-api-progress-v1";
const PLAYWRIGHT_PROGRESS_KEY = "qualivra-playwright-progress-v1";
const FRAMEWORK_PROGRESS_KEY = "qualivra-framework-progress-v1";
const SQL_PROGRESS_KEY = "qualivra-sql-progress-v1";
const DEVTOOLS_PROGRESS_KEY = "qualivra-devtools-progress-v1";
const INTERVIEW_PROGRESS_KEY = "qualivra-interview-progress-v1";

export default function LearningApp() {
  const [view, setView] = useState<View>("path");
  const [track, setTrack] = useState<Track>("python");
  const [activeId, setActiveId] = useState(101);
  const [completed, setCompleted] = useState<number[]>([]);
  const [pytestCompleted, setPytestCompleted] = useState<number[]>([]);
  const [apiCompleted, setApiCompleted] = useState<number[]>([]);
  const [playwrightCompleted, setPlaywrightCompleted] = useState<number[]>([]);
  const [frameworkCompleted, setFrameworkCompleted] = useState<number[]>([]);
  const [sqlCompleted, setSqlCompleted] = useState<number[]>([]);
  const [devtoolsCompleted, setDevtoolsCompleted] = useState<number[]>([]);
  const [interviewCompleted, setInterviewCompleted] = useState<number[]>([]);
  const [answer, setAnswer] = useState("");
  const [showSolution, setShowSolution] = useState(false);
  const [assessmentAnswers, setAssessmentAnswers] = useState<Record<string, number>>({});
  const [assessmentSubmitted, setAssessmentSubmitted] = useState(false);
  const [interviewPromptIndex, setInterviewPromptIndex] = useState(0);
  const [interviewAnswer, setInterviewAnswer] = useState("");
  const [loaded, setLoaded] = useState(false);
  const active = useMemo(() => track === "python" ? (pythonLessons.find(x => x.id === activeId) ?? pythonLessons[0]) : track === "pytest" ? (pytestLessons.find(x => x.id === activeId) ?? pytestLessons[0]) : track === "api" ? (apiLessons.find(x => x.id === activeId) ?? apiLessons[0]) : track === "playwright" ? (playwrightLessons.find(x => x.id === activeId) ?? playwrightLessons[0]) : track === "framework" ? (frameworkLessons.find(x => x.id === activeId) ?? frameworkLessons[0]) : track === "sql" ? (sqlLessons.find(x => x.id === activeId) ?? sqlLessons[0]) : track === "devtools" ? (devtoolsLessons.find(x => x.id === activeId) ?? devtoolsLessons[0]) : (interviewLessons.find(x => x.id === activeId) ?? interviewLessons[0]), [activeId, track]);
  const lessons = track === "python" ? pythonLessons : track === "pytest" ? pytestLessons : track === "api" ? apiLessons : track === "playwright" ? playwrightLessons : track === "framework" ? frameworkLessons : track === "sql" ? sqlLessons : track === "devtools" ? devtoolsLessons : interviewLessons;
  const currentCompleted = track === "python" ? completed : track === "pytest" ? pytestCompleted : track === "api" ? apiCompleted : track === "playwright" ? playwrightCompleted : track === "framework" ? frameworkCompleted : track === "sql" ? sqlCompleted : track === "devtools" ? devtoolsCompleted : interviewCompleted;

  useEffect(() => {
    try {
      const readProgress = (currentKey: string, legacyKey: string) => {
        const current = localStorage.getItem(currentKey);
        if (current) return JSON.parse(current) as number[];
        const legacy = localStorage.getItem(legacyKey);
        if (legacy) {
          const migrated = JSON.parse(legacy) as number[];
          localStorage.setItem(currentKey, JSON.stringify(migrated));
          return migrated;
        }
        return [];
      };

      setCompleted(readProgress(PROGRESS_KEY, "testcraft-python-progress-v3"));
      setPytestCompleted(readProgress(PYTEST_PROGRESS_KEY, "testcraft-pytest-progress-v1"));
      setApiCompleted(readProgress(API_PROGRESS_KEY, "testcraft-api-progress-v1"));
      setPlaywrightCompleted(readProgress(PLAYWRIGHT_PROGRESS_KEY, "testcraft-playwright-progress-v1"));
      setFrameworkCompleted(readProgress(FRAMEWORK_PROGRESS_KEY, "testcraft-framework-progress-v1"));
      setSqlCompleted(readProgress(SQL_PROGRESS_KEY, "testcraft-sql-progress-v1"));
      setDevtoolsCompleted(readProgress(DEVTOOLS_PROGRESS_KEY, "testcraft-devtools-progress-v1"));
      setInterviewCompleted(readProgress(INTERVIEW_PROGRESS_KEY, "testcraft-interview-progress-v1"));
    } catch {
      setCompleted([]);
      setPytestCompleted([]);
      setApiCompleted([]);
      setPlaywrightCompleted([]);
      setFrameworkCompleted([]);
      setSqlCompleted([]);
      setDevtoolsCompleted([]);
      setInterviewCompleted([]);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(completed));
      localStorage.setItem(PYTEST_PROGRESS_KEY, JSON.stringify(pytestCompleted));
      localStorage.setItem(API_PROGRESS_KEY, JSON.stringify(apiCompleted));
      localStorage.setItem(PLAYWRIGHT_PROGRESS_KEY, JSON.stringify(playwrightCompleted));
      localStorage.setItem(FRAMEWORK_PROGRESS_KEY, JSON.stringify(frameworkCompleted));
      localStorage.setItem(SQL_PROGRESS_KEY, JSON.stringify(sqlCompleted));
      localStorage.setItem(DEVTOOLS_PROGRESS_KEY, JSON.stringify(devtoolsCompleted));
      localStorage.setItem(INTERVIEW_PROGRESS_KEY, JSON.stringify(interviewCompleted));
    }
  }, [completed, pytestCompleted, apiCompleted, playwrightCompleted, frameworkCompleted, sqlCompleted, devtoolsCompleted, interviewCompleted, loaded]);

  useEffect(() => { setAnswer(""); setShowSolution(false); }, [activeId]);

  const progress = Math.round((currentCompleted.length / lessons.length) * 100);
  const currentIndex = lessons.findIndex(x => x.id === activeId);

  function markComplete() {
    if (track === "python") setCompleted(prev => prev.includes(active.id) ? prev : [...prev, active.id]);
    else if (track === "pytest") setPytestCompleted(prev => prev.includes(active.id) ? prev : [...prev, active.id]);
    else if (track === "api") setApiCompleted(prev => prev.includes(active.id) ? prev : [...prev, active.id]);
    else if (track === "playwright") setPlaywrightCompleted(prev => prev.includes(active.id) ? prev : [...prev, active.id]);
    else if (track === "framework") setFrameworkCompleted(prev => prev.includes(active.id) ? prev : [...prev, active.id]);
    else if (track === "sql") setSqlCompleted(prev => prev.includes(active.id) ? prev : [...prev, active.id]);
    else if (track === "devtools") setDevtoolsCompleted(prev => prev.includes(active.id) ? prev : [...prev, active.id]);
    else setInterviewCompleted(prev => prev.includes(active.id) ? prev : [...prev, active.id]);
  }

  function nextLesson() {
    if (currentIndex < lessons.length - 1) setActiveId(lessons[currentIndex + 1].id);
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand"><span className="brand-mark">Q</span><span>Qualivra</span></div>
        <div className="topbar-right">
          <span className="top-note">QA Automation Academy</span>
          <nav className="view-switch" aria-label="Main navigation">
            <button className={view === "path" ? "switch-active" : "secondary"} onClick={() => setView("path")}>Learning path</button>
            <button className={view === "automation" ? "switch-active" : "secondary"} onClick={() => setView("automation")}>Learn Automation</button>
            <button className={view === "assessment" ? "switch-active" : "secondary"} onClick={() => setView("assessment")}>Assessment Center</button>
            <button className={view === "studio" ? "switch-active" : "secondary"} onClick={() => setView("studio")}>Lesson Studio</button>
          </nav>
        </div>
      </header>

      {view === "path" && <LearningPath onStart={() => { setView("automation"); setActiveId(101); }} progress={progress} completed={completed} />}
      {view === "assessment" && <AssessmentCenter answers={assessmentAnswers} setAnswers={setAssessmentAnswers} submitted={assessmentSubmitted} setSubmitted={setAssessmentSubmitted} interviewPromptIndex={interviewPromptIndex} setInterviewPromptIndex={setInterviewPromptIndex} interviewAnswer={interviewAnswer} setInterviewAnswer={setInterviewAnswer} />}
      {view === "studio" && <LessonStudio />}
      {view === "automation" && (
        <main className="automation-screen">
          <aside className="automation-sidebar card">
            <div className="eyebrow">LEARN AUTOMATION</div>
            <h2>{track === "python" ? "Python for Testers" : track === "pytest" ? "pytest for Testers" : track === "api" ? "API Automation" : track === "playwright" ? "Web Automation" : track === "framework" ? "Automation Framework" : track === "sql" ? "SQL for Testers" : track === "devtools" ? "Git, Linux & CI/CD" : "Interview Lab"}</h2>
            <p className="side-copy">{track === "python" ? "Start from zero. Learn one idea, solve one tester problem, then prepare for interview questions." : track === "pytest" ? "Turn Python knowledge into real automated tests: assertions, fixtures, parametrization, selection and debugging." : track === "api" ? "Learn API testing from HTTP basics to reusable pytest automation and framework thinking." : track === "playwright" ? "Automate real browser journeys with Playwright, then connect them to pytest and framework design." : track === "framework" ? "Build the maintainable system around your tests: fixtures, configuration, page objects, API clients, evidence, parallelism and CI/CD." : track === "sql" ? "Use SQL to validate backend data, investigate defects and answer practical database interview questions." : track === "devtools" ? "Learn the everyday tools around automation: Git, Linux, environment configuration and CI/CD." : "Practice high-bar QA automation interviews: framework design, coding, debugging, system thinking and structured answers."}</p>
            <div className="track-switch">
              <button className={track === "python" ? "track-active" : ""} onClick={() => { setTrack("python"); setActiveId(101); }}>🐍 Python</button>
              <button className={track === "pytest" ? "track-active" : ""} onClick={() => { setTrack("pytest"); setActiveId(201); }}>🧪 pytest</button>
              <button className={track === "api" ? "track-active" : ""} onClick={() => { setTrack("api"); setActiveId(301); }}>🔌 API</button>
              <button className={track === "playwright" ? "track-active" : ""} onClick={() => { setTrack("playwright"); setActiveId(401); }}>🌐 Web</button>
              <button className={track === "framework" ? "track-active" : ""} onClick={() => { setTrack("framework"); setActiveId(501); }}>🏗️ Framework</button>
              <button className={track === "sql" ? "track-active" : ""} onClick={() => { setTrack("sql"); setActiveId(601); }}>🗄️ SQL</button>
              <button className={track === "devtools" ? "track-active" : ""} onClick={() => { setTrack("devtools"); setActiveId(701); }}>🛠️ Git / Linux / CI</button>
              <button className={track === "interview" ? "track-active" : ""} onClick={() => { setTrack("interview"); setActiveId(801); }}>🎯 Interview Lab</button>
            </div>
            <div className="progress-track"><div style={{ width: `${progress}%` }} /></div>
            <p className="progress-label">{currentCompleted.length} / {lessons.length} lessons complete · {progress}%</p>
            <div className="python-nav">
              {lessons.map((lesson, index) => (
                <button key={lesson.id} className={`python-nav-item ${activeId === lesson.id ? "active" : ""}`} onClick={() => setActiveId(lesson.id)}>
                  <span className="lesson-number">{currentCompleted.includes(lesson.id) ? "✓" : index + 1}</span>
                  <span><strong>{lesson.title}</strong><small>{lesson.duration}</small></span>
                </button>
              ))}
            </div>
            <div className="sidebar-note"><strong>Interview rule</strong><br/>Don't just memorize syntax. Explain <em>why a tester uses it</em>, then show a tiny example.</div>
          </aside>

          <section className="python-content card">
            <div className="lesson-meta"><span className="pill">{track === "python" ? "PYTHON" : track === "pytest" ? "PYTEST" : track === "api" ? "API AUTOMATION" : track === "playwright" ? "WEB AUTOMATION" : track === "framework" ? "FRAMEWORK ENGINEERING" : track === "sql" ? "SQL" : track === "devtools" ? "DEVTOOLS" : "INTERVIEW LAB"} {currentIndex + 1} OF {lessons.length}</span><span>{active.duration}</span></div>
            <div className="hero-heading"><span className="topic-emoji">{active.emoji}</span><div><h1>{active.title}</h1><p className="subtitle">{active.subtitle}</p></div></div>

            <section className="learn-block beginner-block">
              <div className="section-kicker">STEP 1 · UNDERSTAND LIKE A BEGINNER</div>
              <h2>What is it?</h2>
              <p>{active.analogy}</p>
              <div className="simple-definition"><strong>In very simple words:</strong> {active.simple}</div>
            </section>

            <section className="learn-block">
              <div className="section-kicker">STEP 2 · SEE THE IDEA</div>
              <div className="visual-grid">
                {active.visual.map((item) => <div className="visual-card" key={item.label}><span>{item.label}</span><strong>{item.value}</strong><small>{item.detail}</small></div>)}
              </div>
            </section>

            <section className="learn-block">
              <div className="section-kicker">STEP 3 · WHY A TESTER CARES</div>
              <h2>Where will you use this in automation?</h2>
              <div className="why-grid">{active.whyTester.map((item, i) => <div key={item} className="why-item"><span>{i + 1}</span><p>{item}</p></div>)}</div>
            </section>

            <section className="learn-block code-section">
              <div className="section-kicker">STEP 4 · READ REAL TESTER CODE</div>
              <div className="code-header"><span>Python</span><span>Don't memorize yet — understand the story.</span></div>
              <pre className="code-block"><code>{active.code}</code></pre>
              <div className="line-explain">
                {active.codeExplain.map(item => <div key={item.line}><code>{item.line}</code><p>{item.meaning}</p></div>)}
              </div>
            </section>

            <section className="learn-block challenge-block">
              <div className="section-kicker">STEP 5 · YOUR TESTER PROBLEM</div>
              <h2>Now you try it</h2>
              <p className="problem">{active.testerProblem}</p>
              <div className="hint">💡 <strong>Hint:</strong> {active.testerHint}</div>
              <textarea className="answer-box" value={answer} onChange={e => setAnswer(e.target.value)} placeholder="Write your solution here..." rows={7} />
              <div className="challenge-actions"><button className="secondary" onClick={() => setShowSolution(!showSolution)}>{showSolution ? "Hide solution" : "Show solution"}</button><button className="primary" onClick={markComplete}>✓ Mark lesson complete</button></div>
              {showSolution && <div className="solution"><div className="solution-title">Model solution</div><pre className="code-block"><code>{active.testerSolution}</code></pre></div>}
            </section>

            <section className="learn-block interview-block">
              <div className="section-kicker">STEP 6 · INTERVIEW READY</div>
              <h2>Questions you should be able to answer</h2>
              <div className="interview-list">{active.interview.map((q, i) => <div key={q}><span>Q{i + 1}</span><p>{q}</p></div>)}</div>
              <div className="mistakes"><strong>⚠ Common beginner mistakes</strong>{active.mistakes.map(m => <p key={m}>• {m}</p>)}</div>
            </section>

            <div className="remember"><span>🧠</span><div><strong>Remember this</strong><p>{active.remember}</p></div></div>

            <footer className="lesson-footer"><div><strong>Next:</strong> {active.next}</div><div className="footer-actions"><button className="secondary" onClick={() => setView("path")}>← Learning path</button><button className="primary" onClick={nextLesson} disabled={currentIndex === lessons.length - 1}>{currentIndex === lessons.length - 1 ? "Module complete" : "Next topic →"}</button></div></footer>
          </section>
        </main>
      )}
      <p className="footnote">Qualivra · QA Automation Academy · Progress is saved in this browser</p>
    </div>
  );
}

function LearningPath({ onStart, progress, completed }: { onStart: () => void; progress: number; completed: number[] }) {
  return <main className="path-screen">
    <section className="language-architecture card">
      <div><div className="eyebrow">AUTOMATION LANGUAGE LAB</div><h2>Learn one automation mindset, then apply it to multiple languages.</h2><p>Python is the first implementation. Java is designed as the next plug-in track, so the student can compare the same testing idea across languages instead of relearning the whole curriculum.</p></div>
      <div className="language-cards"><div className="language-card selected"><span>🐍</span><strong>Python</strong><small>Active · beginner → advanced</small></div><div className="language-card future"><span>☕</span><strong>Java</strong><small>Coming next · same concepts, Java syntax</small></div><div className="language-card future"><span>＋</span><strong>Add language</strong><small>Architecture is ready for more tracks</small></div></div>
    </section>
    <section className="path-hero card">
      <div className="hero-copy"><div className="eyebrow">YOUR QA AUTOMATION JOURNEY</div><h1>From zero coding knowledge to automation tester.</h1><p>We will not throw you into a giant codebase. First understand the idea, then use it on a testing problem, then learn how interviewers expect you to explain it.</p><button className="primary big-button" onClick={onStart}>{completed.length ? "Continue Python" : "Start Python for Testers"} →</button></div>
      <div className="journey-visual"><div className="journey-circle">{progress}%<small>complete</small></div><div className="journey-steps"><span>Manual testing</span><span className="active-step">Python</span><span>Web / API</span><span>Frameworks</span><span>CI/CD</span><span>Interviews</span></div></div>
    </section>
    <section className="path-grid">
      <div className="card roadmap-card"><div className="eyebrow">CURRENT MODULE</div><h2>🐍 Python for Testers</h2><p>Seven focused foundations: data types, loops, functions, OOP, exceptions, files and JSON.</p><div className="mini-roadmap">{["Data types","Loops","Functions","OOP","Exceptions","Files","JSON"].map((x,i)=><div key={x} className={completed.includes(101+i) ? "done" : ""}><span>{completed.includes(101+i) ? "✓" : i+1}</span>{x}</div>)}</div></div>
      <div className="card next-card"><div className="eyebrow">NEXT MODULE</div><h2>🧪 pytest for Testers</h2><p>Turn Python knowledge into real test automation: test discovery, assertions, fixtures, parametrization, markers and debugging.</p><div className="next-tags"><span>pytest</span><span>Fixtures</span><span>Parametrize</span><span>Markers</span><span>Reports</span><span>CI/CD</span></div></div>
    </section>
    <section className="path-grid framework-path-row">
      <div className="card roadmap-card framework-card"><div className="eyebrow">NEXT STAGE</div><h2>🏗️ Automation Framework Engineering</h2><p>Move from writing tests to designing a system: fixtures, configuration, data, logging, Page Objects, API clients, parallel execution, Git and CI/CD.</p><div className="next-tags"><span>Fixtures</span><span>Config</span><span>POM</span><span>API Client</span><span>Parallel</span><span>CI/CD</span></div></div>
      <div className="card next-card"><div className="eyebrow">JAVA-READY BY DESIGN</div><h2>☕ Same concepts, new language</h2><p>When Java is added, students will map the same framework ideas to Java + JUnit/Selenium/Playwright instead of starting from a completely different curriculum.</p><div className="language-map"><span>🐍 Python</span><span>↔</span><span>☕ Java</span></div></div>
    </section>
    <section className="path-grid framework-path-row">
      <div className="card roadmap-card framework-card"><div className="eyebrow">BACKEND SKILLS</div><h2>🗄️ SQL for Testers</h2><p>Validate database state, investigate defects, understand joins and aggregations, and connect safe DB checks to automation.</p><div className="next-tags"><span>SELECT</span><span>JOIN</span><span>GROUP BY</span><span>Test Data</span><span>DB Checks</span></div></div>
      <div className="card next-card"><div className="eyebrow">ENGINEERING TOOLS</div><h2>🛠️ Git, Linux & CI/CD</h2><p>Learn the tools that make automation useful in a real team: branches, pull requests, terminals, secrets, pipelines and quality gates.</p><div className="next-tags"><span>Git</span><span>Linux</span><span>Secrets</span><span>CI</span><span>Quality Gates</span></div></div>
    </section>
    <section className="path-grid framework-path-row">
      <div className="card roadmap-card framework-card"><div className="eyebrow">HIGH-BAR PREPARATION</div><h2>🎯 Interview Lab</h2><p>Practice framework design, QA coding problems, flaky-test debugging, system thinking and structured answers for high-bar interviews.</p><div className="next-tags"><span>Coding</span><span>Debugging</span><span>Framework Design</span><span>System Thinking</span><span>Mock Interview</span></div></div>
      <div className="card next-card"><div className="eyebrow">JAVA-READY BY DESIGN</div><h2>☕ Same concepts, new language</h2><p>When Java is added, students will map the same framework ideas to Java + JUnit/Selenium/Playwright instead of starting from a completely different curriculum.</p><div className="language-map"><span>🐍 Python</span><span>↔</span><span>☕ Java</span></div></div>
    </section>
    <section className="interview-banner"><strong>🎯 Interview mindset</strong><span>For every topic, learn three things: <b>what it is</b>, <b>why a tester uses it</b>, and <b>how to explain a real example</b>.</span></section>
  </main>;
}


function AssessmentCenter({ answers, setAnswers, submitted, setSubmitted, interviewPromptIndex, setInterviewPromptIndex, interviewAnswer, setInterviewAnswer }: {
  answers: Record<string, number>;
  setAnswers: Dispatch<SetStateAction<Record<string, number>>>;
  submitted: boolean;
  setSubmitted: Dispatch<SetStateAction<boolean>>;
  interviewPromptIndex: number;
  setInterviewPromptIndex: Dispatch<SetStateAction<number>>;
  interviewAnswer: string;
  setInterviewAnswer: Dispatch<SetStateAction<string>>;
}) {
  const score = assessmentQuestions.reduce((total, q) => total + (answers[q.id] === q.correctAnswer ? 1 : 0), 0);
  const answered = Object.keys(answers).length;
  const percent = Math.round((score / assessmentQuestions.length) * 100);
  const topics = Array.from(new Set(assessmentQuestions.map(q => q.topic)));

  return <main className="assessment-screen">
    <section className="assessment-hero card">
      <div>
        <div className="eyebrow">ASSESSMENT CENTER</div>
        <h1>Prove you can think like an automation tester.</h1>
        <p>Practice knowledge, decision-making and interview communication. Your answers stay in this browser for the current session.</p>
      </div>
      <div className="score-orb"><strong>{submitted ? `${percent}%` : "—"}</strong><small>{submitted ? `${score}/${assessmentQuestions.length} correct` : "Not submitted"}</small></div>
    </section>

    <section className="assessment-layout">
      <div className="card assessment-quiz">
        <div className="assessment-header"><div><div className="eyebrow">KNOWLEDGE CHECK</div><h2>Automation readiness quiz</h2></div><span className="assessment-count">{answered}/{assessmentQuestions.length} answered</span></div>
        <div className="topic-pills">{topics.map(t => <span key={t}>{t}</span>)}</div>
        <div className="assessment-questions">
          {assessmentQuestions.map((q, index) => <article className="assessment-question" key={q.id}>
            <div className="question-top"><span>Q{index + 1}</span><span>{q.topic} · {q.difficulty}</span></div>
            <h3>{q.question}</h3>
            <div className="option-grid">{q.options.map((option, optionIndex) => <button key={option} className={answers[q.id] === optionIndex ? "option-selected" : ""} onClick={() => { if (!submitted) setAnswers(prev => ({ ...prev, [q.id]: optionIndex })); }}>{String.fromCharCode(65 + optionIndex)}. {option}</button>)}</div>
            {submitted && <div className={`answer-feedback ${answers[q.id] === q.correctAnswer ? "correct" : "wrong"}`}>{answers[q.id] === q.correctAnswer ? "✓ Correct" : "✗ Review this one"} — {q.explanation}</div>}
          </article>)}
        </div>
        <div className="assessment-actions"><button className="primary" onClick={() => setSubmitted(true)} disabled={answered < assessmentQuestions.length}>Submit assessment</button><button className="secondary" onClick={() => { setAnswers({}); setSubmitted(false); }}>Reset</button></div>
      </div>

      <aside className="assessment-side">
        <div className="card skill-card"><div className="eyebrow">SKILL SIGNAL</div><h2>{submitted ? (percent >= 85 ? "Interview ready" : percent >= 70 ? "Good foundation" : "Keep practicing") : "Build your signal"}</h2><p>{submitted ? "Use the explanations, revisit weak topics, and retake the assessment after practice." : "The goal is not memorization. A strong tester can explain the why, choose a safe approach, and reason through edge cases."}</p><div className="skill-bars">{topics.map(topic => <div key={topic}><div><span>{topic}</span><small>{submitted ? "Review" : "Practice"}</small></div><div className="skill-bar"><span style={{ width: submitted ? `${Math.max(18, percent)}%` : "35%" }} /></div></div>)}</div></div>
        <div className="card interview-card"><div className="eyebrow">MOCK INTERVIEW</div><h2>Practice speaking, not memorizing.</h2><p className="mock-prompt">{interviewPrompts[interviewPromptIndex]}</p><textarea value={interviewAnswer} onChange={e => setInterviewAnswer(e.target.value)} placeholder="Write how you would answer an interviewer..." rows={7} />
          <div className="mock-actions"><button className="secondary" onClick={() => setInterviewPromptIndex(i => (i + 1) % interviewPrompts.length)}>Next question</button><button className="primary" onClick={() => setInterviewAnswer("")}>Clear answer</button></div>
          <div className="interview-coach"><strong>Coach yourself:</strong> answer with <b>context → approach → example → trade-off → result</b>.</div>
        </div>
      </aside>
    </section>
  </main>;
}

function LessonStudio() {
  return <main className="studio-screen"><section className="studio-card card"><div className="eyebrow">LESSON STUDIO</div><h1>Build and review lessons here.</h1><p>This screen is intentionally separate from the learning experience. It will be used for authoring, editing and reviewing Qualivra lessons without mixing creator tools into the student's Python screen.</p><div className="studio-roadmap"><div><span>01</span><strong>Author</strong><p>Create explanations, examples and exercises.</p></div><div><span>02</span><strong>Review</strong><p>Check clarity, difficulty and interview relevance.</p></div><div><span>03</span><strong>Publish</strong><p>Move a lesson into the learner's path.</p></div></div><div className="studio-placeholder">Lesson authoring controls will be added here next. The learner never needs to see this workspace while studying.</div></section></main>;
}
