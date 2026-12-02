"use client";

import { useEffect, useMemo, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { pythonLessons } from "../src/data/python-lessons";
import { pythonSystemDesignLessons } from "../src/data/python-system-design-lessons";
import { pytestLessons } from "../src/data/pytest-lessons";
import { apiLessons } from "../src/data/api-lessons";
import { playwrightLessons } from "../src/data/playwright-lessons";
import { webAutomationLessons } from "../src/data/web-automation-lessons";
import { frameworkLessons } from "../src/data/framework-lessons";
import { sqlLessons } from "../src/data/sql-lessons";
import { devtoolsLessons } from "../src/data/devtools-lessons";
import { interviewLessons } from "../src/data/interview-lessons";
import { assessmentQuestions, interviewPrompts } from "../src/data/assessment-data";
import MockInterviewCenter from "./mock-interview-center";

type View = "path" | "automation" | "studio" | "assessment";
type Track = "python" | "pytest" | "api" | "web-automation" | "playwright" | "framework" | "sql" | "devtools" | "interview";

type Lesson = {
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

const PROGRESS_KEYS: Record<Track, string> = {
  python: "qualivra-python-progress-v4",
  pytest: "qualivra-pytest-progress-v2",
  api: "qualivra-api-progress-v2",
  "web-automation": "qualivra-web-automation-progress-v1",
  playwright: "qualivra-playwright-progress-v3",
  framework: "qualivra-framework-progress-v2",
  sql: "qualivra-sql-progress-v2",
  devtools: "qualivra-devtools-progress-v2",
  interview: "qualivra-interview-progress-v2",
};

const LEGACY_PROGRESS_KEYS: Record<Track, string> = {
  python: "testcraft-python-progress-v3",
  pytest: "testcraft-pytest-progress-v1",
  api: "testcraft-api-progress-v1",
  "web-automation": "testcraft-web-automation-progress-v1",
  playwright: "testcraft-playwright-progress-v2",
  framework: "testcraft-framework-progress-v1",
  sql: "testcraft-sql-progress-v1",
  devtools: "testcraft-devtools-progress-v1",
  interview: "testcraft-interview-progress-v1",
};

const WEB_AUTOMATION_SECTION_STARTS: Record<number, { title: string; subtitle: string; icon: string }> = {
  401: { title: "FOUNDATIONS", subtitle: "Browser concepts, DOM and core web testing", icon: "🌐" },
  409: { title: "WEB ELEMENTS & USER INTERACTIONS", subtitle: "DOM, states, forms, controls, frames and windows", icon: "🧩" },
  418: { title: "SYNCHRONIZATION & RELIABILITY", subtitle: "Waits, timeouts, assertions, failures and isolation", icon: "⏱️" },
  425: { title: "TEST DESIGN & REUSABILITY", subtitle: "Page Objects, fixtures, data and cross-browser strategy", icon: "🏗️" },
  430: { title: "NETWORK, DEBUGGING & ADVANCED TESTING", subtitle: "Network behavior, mocking, flakiness and evidence", icon: "🔬" },
  438: { title: "PERFORMANCE, SECURITY & QUALITY STRATEGY", subtitle: "Browser performance, security, accessibility and test layers", icon: "🛡️" },
  445: { title: "CI/CD & REAL-WORLD AUTOMATION", subtitle: "Pipelines, suite strategy, maintainability and architecture", icon: "🚀" },
};

const TRACKS: { id: Track; label: string; short: string; icon: string; description: string }[] = [
  { id: "python", label: "Python for Testers", short: "Python", icon: "🐍", description: "Start from zero and build coding confidence." },
  { id: "pytest", label: "pytest for Testers", short: "pytest", icon: "🧪", description: "Turn Python into real automated tests." },
  { id: "api", label: "API Automation", short: "API", icon: "🔌", description: "Test services, contracts, data and business rules." },
  { id: "web-automation", label: "Web Automation", short: "Web", icon: "🌐", description: "Master tool-neutral browser automation: DOM, locators, actions, synchronization, validation, reliability and real-world UI test design." },
  { id: "playwright", label: "Playwright", short: "Playwright", icon: "🎭", description: "Master Playwright as a broader automation framework for browser, API, network, authentication and scalable test execution." },
  { id: "framework", label: "Automation Framework", short: "Framework", icon: "🏗️", description: "Design maintainable automation systems." },
  { id: "sql", label: "SQL for Testers", short: "SQL", icon: "🗄️", description: "Validate backend data and investigate defects." },
  { id: "devtools", label: "Git, Linux & CI/CD", short: "DevTools", icon: "🛠️", description: "Learn the tools around automation engineering." },
  { id: "interview", label: "Interview Lab", short: "Interview", icon: "🎯", description: "Practice explaining, debugging and designing." },
];

const LESSONS: Record<Track, Lesson[]> = {
  python: [...pythonLessons, ...pythonSystemDesignLessons] as Lesson[],
  pytest: pytestLessons as Lesson[],
  api: apiLessons as Lesson[],
  "web-automation": webAutomationLessons as Lesson[],
  playwright: playwrightLessons as Lesson[],
  framework: frameworkLessons as Lesson[],
  sql: sqlLessons as Lesson[],
  devtools: devtoolsLessons as Lesson[],
  interview: interviewLessons as Lesson[],
};

const FIRST_LESSON: Record<Track, number> = {
  python: 101,
  pytest: 201,
  api: 301,
  "web-automation": 401,
  playwright: 901,
  framework: 501,
  sql: 601,
  devtools: 701,
  interview: 801,
};

function getTrack(track: Track) {
  return TRACKS.find((item) => item.id === track)!;
}

export default function LearningApp() {
  const [view, setView] = useState<View>("path");
  const [track, setTrack] = useState<Track>("python");
  const [activeId, setActiveId] = useState(FIRST_LESSON.python);
  const [completedByTrack, setCompletedByTrack] = useState<Record<Track, number[]>>({
    python: [], pytest: [], api: [], "web-automation": [], playwright: [], framework: [], sql: [], devtools: [], interview: [],
  });
  const [answer, setAnswer] = useState("");
  const [showSolution, setShowSolution] = useState(false);
  const [notice, setNotice] = useState("");
  const [assessmentAnswers, setAssessmentAnswers] = useState<Record<string, number>>({});
  const [assessmentSubmitted, setAssessmentSubmitted] = useState(false);
  const [interviewPromptIndex, setInterviewPromptIndex] = useState(0);
  const [interviewAnswer, setInterviewAnswer] = useState("");
  const [loaded, setLoaded] = useState(false);

  const lessons = LESSONS[track];
  const currentCompleted = completedByTrack[track];
  const active = useMemo(
    () => lessons.find((lesson) => lesson.id === activeId) ?? lessons[0],
    [activeId, lessons],
  );
  const currentIndex = Math.max(0, lessons.findIndex((lesson) => lesson.id === active.id));
  const progress = lessons.length ? Math.round((currentCompleted.length / lessons.length) * 100) : 0;
  const currentTrack = getTrack(track);

  useEffect(() => {
    try {
      const next: Record<Track, number[]> = {
        python: [], pytest: [], api: [], "web-automation": [], playwright: [], framework: [], sql: [], devtools: [], interview: [],
      };

      (Object.keys(PROGRESS_KEYS) as Track[]).forEach((key) => {
        const current = localStorage.getItem(PROGRESS_KEYS[key]);
        const legacy = localStorage.getItem(LEGACY_PROGRESS_KEYS[key]);
        const value = current ?? legacy;
        if (value) {
          const parsed = JSON.parse(value) as number[];
          next[key] = Array.from(new Set(parsed));
          if (!current) localStorage.setItem(PROGRESS_KEYS[key], JSON.stringify(next[key]));
        }
      });

      setCompletedByTrack(next);
    } catch {
      // If browser storage is unavailable, the app still works for the current session.
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      (Object.keys(PROGRESS_KEYS) as Track[]).forEach((key) => {
        localStorage.setItem(PROGRESS_KEYS[key], JSON.stringify(completedByTrack[key]));
      });
    } catch {
      // Progress is session-only when browser storage is unavailable or full.
    }
  }, [completedByTrack, loaded]);

  useEffect(() => {
    setAnswer("");
    setShowSolution(false);
  }, [activeId, track]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 3600);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<{ track?: Track }>).detail;
      if (detail?.track) openTrack(detail.track);
    };
    window.addEventListener("qualivra-open-track", handler);
    return () => window.removeEventListener("qualivra-open-track", handler);
  }, []);

  function openTrack(nextTrack: Track) {
    setTrack(nextTrack);
    setActiveId(FIRST_LESSON[nextTrack]);
    setView("automation");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openLesson(id: number) {
    setActiveId(id);
    setView("automation");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function markComplete() {
    setCompletedByTrack((prev) => ({
      ...prev,
      [track]: prev[track].includes(active.id) ? prev[track] : [...prev[track], active.id],
    }));
    setNotice(currentIndex === lessons.length - 1 ? "Module complete — great work!" : "Lesson completed. Your progress is saved.");
  }

  function nextLesson() {
    if (currentIndex < lessons.length - 1) {
      setActiveId(lessons[currentIndex + 1].id);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setView("path");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function previousLesson() {
    if (currentIndex > 0) {
      setActiveId(lessons[currentIndex - 1].id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand brand-button" onClick={() => setView("path")} aria-label="Go to Qualivra-Automation learning path">
          <span className="brand-mark">Q</span>
          <span>Qualivra-Automation</span>
        </button>

        <div className="topbar-right">
          <span className="top-note">QA Automation Academy</span>
          <nav className="view-switch" aria-label="Main navigation">
            <button className={view === "path" ? "switch-active" : "secondary"} onClick={() => setView("path")}>Learning path</button>
            <button className={view === "automation" ? "switch-active" : "secondary"} onClick={() => setView("automation")}>Learn Automation</button>
            <button className={view === "assessment" ? "switch-active" : "secondary"} onClick={() => setView("assessment")}>Assessment</button>
            <button className={view === "studio" ? "switch-active" : "secondary"} onClick={() => setView("studio")}>Lesson Studio</button>
          </nav>
        </div>
      </header>

      {view === "path" && <LearningPath progress={completedByTrack.python.length ? Math.round((completedByTrack.python.length / pythonLessons.length) * 100) : 0} completed={completedByTrack.python} openTrack={openTrack} openLesson={openLesson} />}

      {view === "automation" && (
        <main className="automation-screen">
          <aside className="automation-sidebar card">
            <div className="mobile-breadcrumb">
              <button className="text-button" onClick={() => setView("path")}>← Learning path</button>
            </div>
            <div className="eyebrow">LEARN AUTOMATION</div>
            <h2>{currentTrack.label}</h2>
            <p className="side-copy">{currentTrack.description} Learn the idea, see a tester example, solve a small problem, then prepare to explain it in an interview.</p>

            <div className="track-switch" aria-label="Choose a learning track">
              {TRACKS.map((item) => (
                <button key={item.id} className={track === item.id ? "track-active" : ""} onClick={() => openTrack(item.id)} title={item.label}>
                  <span>{item.icon}</span><span>{item.short}</span>
                </button>
              ))}
            </div>

            <div className="progress-summary">
              <div className="progress-row"><strong>{progress}%</strong><span>{currentCompleted.length}/{lessons.length} complete</span></div>
              <div className="progress-track"><div style={{ width: `${progress}%` }} /></div>
            </div>

            <div className="lesson-list-heading">
              <span>Lessons</span>
              <small>{lessons.length} topics</small>
            </div>
            <div className="python-nav">
              {lessons.map((lesson, index) => (
                <div key={lesson.id}>
                  {track === "python" && lesson.id === 108 && (
                    <div className="lesson-section-divider">
                      <span>🏗️</span>
                      <div>
                        <strong>PYTHON SYSTEM DESIGN</strong>
                        <small>Architecture, scale, reliability &amp; distributed systems</small>
                      </div>
                    </div>
                  )}
                  {track === "web-automation" && WEB_AUTOMATION_SECTION_STARTS[lesson.id] && (
                    <div className="lesson-section-divider">
                      <span>{WEB_AUTOMATION_SECTION_STARTS[lesson.id].icon}</span>
                      <div>
                        <strong>{WEB_AUTOMATION_SECTION_STARTS[lesson.id].title}</strong>
                        <small>{WEB_AUTOMATION_SECTION_STARTS[lesson.id].subtitle}</small>
                      </div>
                    </div>
                  )}
                  <button className={`python-nav-item ${active.id === lesson.id ? "active" : ""}`} onClick={() => openLesson(lesson.id)}>
                    <span className="lesson-number">{currentCompleted.includes(lesson.id) ? "✓" : index + 1}</span>
                    <span><strong>{lesson.title}</strong><small>{lesson.duration}</small></span>
                  </button>
                </div>
              ))}
            </div>

            <div className="sidebar-note"><strong>Beginner rule</strong><br />You do not need to memorize everything. First understand <em>what it does</em>, then <em>why a tester uses it</em>.</div>
          </aside>

          <section className="python-content card">
            <div className="lesson-meta">
              <div className="lesson-breadcrumb"><button className="text-button" onClick={() => setView("path")}>Learning path</button><span>›</span><span>{currentTrack.short}</span></div>
              <span>{active.duration}</span>
            </div>

            <div className="hero-heading">
              <span className="topic-emoji">{active.emoji}</span>
              <div><div className="pill">{track === "web-automation" ? `WEB · TOOL-NEUTRAL · ${currentIndex + 1} OF ${lessons.length}` : `${currentTrack.short.toUpperCase()} · ${currentIndex + 1} OF ${lessons.length}`}</div><h1>{active.title}</h1><p className="subtitle">{active.subtitle}</p></div>
            </div>

            <div className="lesson-progress"><span style={{ width: `${((currentIndex + 1) / lessons.length) * 100}%` }} /></div>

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
              <div className="code-header"><span>{getCodeLabel(track)}</span><span>Understand the story before memorizing syntax.</span></div>
              <pre className="code-block"><code>{active.code}</code></pre>
              <div className="line-explain">{active.codeExplain.map((item) => <div key={item.line}><code>{item.line}</code><p>{item.meaning}</p></div>)}</div>
            </section>

            <section className="learn-block challenge-block">
              <div className="section-kicker">STEP 5 · YOUR TESTER PROBLEM</div>
              <h2>Now you try it</h2>
              <p className="problem">{active.testerProblem}</p>
              <div className="hint">💡 <strong>Hint:</strong> {active.testerHint}</div>
              <textarea className="answer-box" value={answer} onChange={(event) => setAnswer(event.target.value)} placeholder="Write your solution here..." rows={7} aria-label="Your solution" />
              <div className="challenge-actions">
                <button className="secondary" onClick={() => setShowSolution((value) => !value)}>{showSolution ? "Hide solution" : "Show solution"}</button>
                <button className="primary" onClick={markComplete}>{currentCompleted.includes(active.id) ? "✓ Lesson completed" : "✓ Mark lesson complete"}</button>
              </div>
              {showSolution && <div className="solution"><div className="solution-title">Model solution</div><pre className="code-block"><code>{active.testerSolution}</code></pre></div>}
            </section>

            <section className="learn-block interview-block">
              <div className="section-kicker">STEP 6 · INTERVIEW READY</div>
              <h2>Questions you should be able to answer</h2>
              <div className="interview-list">{active.interview.map((question, i) => <div key={question}><span>Q{i + 1}</span><p>{question}</p></div>)}</div>
              <div className="mistakes"><strong>⚠ Common beginner mistakes</strong>{active.mistakes.map((mistake) => <p key={mistake}>• {mistake}</p>)}</div>
            </section>

            <div className="remember"><span>🧠</span><div><strong>Remember this</strong><p>{active.remember}</p></div></div>

            <footer className="lesson-footer">
              <div><strong>Up next:</strong> {active.next}</div>
              <div className="footer-actions">
                <button className="secondary" onClick={previousLesson} disabled={currentIndex === 0}>← Previous</button>
                <button className="secondary" onClick={() => setView("path")}>Learning path</button>
                <button className="primary" onClick={nextLesson}>{currentIndex === lessons.length - 1 ? "Finish module →" : "Next topic →"}</button>
              </div>
            </footer>
          </section>
        </main>
      )}

      {view === "assessment" && <>
        <AssessmentCenter answers={assessmentAnswers} setAnswers={setAssessmentAnswers} submitted={assessmentSubmitted} setSubmitted={setAssessmentSubmitted} interviewPromptIndex={interviewPromptIndex} setInterviewPromptIndex={setInterviewPromptIndex} interviewAnswer={interviewAnswer} setInterviewAnswer={setInterviewAnswer} />
        <MockInterviewCenter />
      </>}
      {view === "studio" && <LessonStudio />}

      <p className="footnote">Qualivra-Automation · QA Automation Academy · Progress is saved in this browser</p>
      {notice && <div className="toast" role="status">{notice}</div>}
    </div>
  );
}

function LearningPath({ progress, completed, openTrack, openLesson }: { progress: number; completed: number[]; openTrack: (track: Track) => void; openLesson: (id: number) => void }) {
  const pythonDone = completed.length;

  return (
    <main className="path-screen">
      <section className="language-architecture card">
        <div>
          <div className="eyebrow">AUTOMATION LANGUAGE LAB</div>
          <h2>Learn one automation mindset, then apply it to multiple languages.</h2>
          <p>Python is the first implementation. Java is designed as the next plug-in track, so the student can compare the same testing idea across languages instead of relearning the whole curriculum.</p>
        </div>
        <div className="language-cards">
          <button className="language-card selected" onClick={() => openTrack("python")}>
            <span>🐍</span><strong>Python</strong><small>Active · beginner → advanced</small><b>Start learning →</b>
          </button>
          <button className="language-card future" onClick={() => alert("Java is the next language track planned for Qualivra-Automation.")}>
            <span>☕</span><strong>Java</strong><small>Coming next · same concepts, Java syntax</small><b>See planned track →</b>
          </button>
        </div>
      </section>

      <section className="path-hero card">
        <div className="hero-copy">
          <div className="eyebrow">YOUR QA AUTOMATION JOURNEY</div>
          <h1>From zero coding knowledge to automation tester.</h1>
          <p>Qualivra-Automation teaches one idea at a time. Understand the concept, see it from a tester's point of view, solve a small problem, and learn how to explain it in an interview.</p>
          <div className="hero-actions"><button className="primary big-button" onClick={() => openTrack("python")}>{pythonDone ? "Continue Python" : "Start Python for Testers"} →</button><button className="secondary big-button" onClick={() => openTrack("pytest")}>Preview pytest →</button></div>
          <div className="trust-row"><span>✓ Beginner friendly</span><span>✓ Tester-focused</span><span>✓ Progress saved</span></div>
        </div>
        <div className="journey-visual">
          <div className="journey-circle">{progress}%<small>Python complete</small></div>
          <div className="journey-steps"><span className="active-step">01 · Python</span><span>02 · pytest</span><span>03 · Web + API</span><span>04 · Frameworks</span><span>05 · SQL + CI/CD</span><span>06 · Interviews</span></div>
        </div>
      </section>

      <section className="quick-start card">
        <div><div className="eyebrow">NOT SURE WHERE TO START?</div><h2>Pick one path. Qualivra-Automation will guide you.</h2></div>
        <div className="quick-actions"><button onClick={() => openTrack("python")}><span>🐍</span><strong>I'm new to coding</strong><small>Start with Python basics</small></button><button onClick={() => openTrack("api")}><span>🔌</span><strong>I know some coding</strong><small>Jump into API testing</small></button><button onClick={() => openTrack("interview")}><span>🎯</span><strong>I need interview practice</strong><small>Practice QA automation answers</small></button></div>
      </section>

      <section className="roadmap-section">
        <div className="section-heading"><div><div className="eyebrow">YOUR LEARNING ROADMAP</div><h2>Everything has a next step.</h2></div><span>{pythonDone}/{pythonLessons.length} Python lessons complete</span></div>
        <div className="roadmap-grid">
          <RoadmapCard icon="🐍" title="Python for Testers" description="Python foundations, automation thinking, OOP, JSON and complete system design from API to distributed execution." status={pythonDone ? `${pythonDone}/${pythonLessons.length} complete` : "Start here"} onClick={() => openTrack("python")} />
          <RoadmapCard icon="🧪" title="pytest for Testers" description="Assertions, fixtures, parametrization, markers, debugging and test organization." status="Next module" onClick={() => openTrack("pytest")} />
          <RoadmapCard icon="🌐" title="Web Automation" description="Tool-neutral browser automation: DOM, locators, waits, actions, validation, reliability and real-world UI test design." status="Learn next" onClick={() => openTrack("web-automation")} />
          <RoadmapCard icon="🎭" title="Playwright" description="Playwright framework: browser, API, network, authentication, fixtures, CI/CD and scalable test execution." status="Learn next" onClick={() => openTrack("playwright")} />
          <RoadmapCard icon="🔌" title="API Automation" description="HTTP, JSON, validation, negative testing, auth and reusable API checks." status="Learn next" onClick={() => openTrack("api")} />
          <RoadmapCard icon="🏗️" title="Automation Framework" description="Build maintainable test architecture with configuration, fixtures, clients and evidence." status="Advanced" onClick={() => openTrack("framework")} />
          <RoadmapCard icon="🗄️" title="SQL for Testers" description="Validate database state, investigate defects and solve practical SQL problems." status="Backend skill" onClick={() => openTrack("sql")} />
          <RoadmapCard icon="🛠️" title="Git, Linux & CI/CD" description="Learn the engineering tools that make automation useful in a real team." status="Engineering" onClick={() => openTrack("devtools")} />
          <RoadmapCard icon="🎯" title="Interview Lab" description="Practice coding, framework design, debugging and structured interview answers." status="Career prep" onClick={() => openTrack("interview")} />
        </div>
      </section>

      <section className="interview-banner"><strong>🎯 Interview mindset</strong><span>For every topic, learn three things: <b>what it is</b>, <b>why a tester uses it</b>, and <b>how to explain a real example</b>.</span><button onClick={() => openTrack("interview")}>Open Interview Lab →</button></section>

      <section className="path-help card">
        <div><div className="eyebrow">HOW TO USE QUALIVRA-AUTOMATION</div><h2>Do not try to finish everything at once.</h2><p>Finish the current lesson, mark it complete, then move to the next topic. You can always return to the Learning Path from the top navigation.</p></div>
        <div className="help-steps"><span><b>1</b> Learn</span><span><b>2</b> Practice</span><span><b>3</b> Complete</span><span><b>4</b> Move forward</span></div>
      </section>
    </main>
  );
}

function getCodeLabel(track: Track) {
  const labels: Record<Track, string> = {
    python: "Python",
    pytest: "Python + pytest",
    api: "Python API example",
    "web-automation": "Tool-neutral example",
    playwright: "Python + Playwright",
    framework: "Python framework example",
    sql: "SQL",
    devtools: "Shell / CI",
    interview: "Interview example",
  };
  return labels[track];
}

function RoadmapCard({ icon, title, description, status, onClick }: { icon: string; title: string; description: string; status: string; onClick: () => void }) {
  return <button className="roadmap-card clickable-card" onClick={onClick}><div className="card-icon">{icon}</div><div className="card-copy"><div className="card-status">{status}</div><h3>{title}</h3><p>{description}</p><span className="card-link">Open module →</span></div></button>;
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
  const score = assessmentQuestions.reduce((total, question) => total + (answers[question.id] === question.correctAnswer ? 1 : 0), 0);
  const answered = Object.keys(answers).length;
  const percent = assessmentQuestions.length ? Math.round((score / assessmentQuestions.length) * 100) : 0;
  const topics = Array.from(new Set(assessmentQuestions.map((question) => question.topic)));

  return <main className="assessment-screen">
    <section className="assessment-hero card">
      <div><div className="eyebrow">ASSESSMENT CENTER</div><h1>Prove you can think like an automation tester.</h1><p>Practice knowledge, decision-making and interview communication. Your answers stay in this browser for the current session.</p></div>
      <div className="score-orb"><strong>{submitted ? `${percent}%` : "—"}</strong><small>{submitted ? `${score}/${assessmentQuestions.length} correct` : "Not submitted"}</small></div>
    </section>

    <section className="assessment-layout">
      <div className="card assessment-quiz">
        <div className="assessment-header"><div><div className="eyebrow">KNOWLEDGE CHECK</div><h2>Automation readiness quiz</h2></div><span className="assessment-count">{answered}/{assessmentQuestions.length} answered</span></div>
        <div className="topic-pills">{topics.map((topic) => <span key={topic}>{topic}</span>)}</div>
        <div className="assessment-questions">
          {assessmentQuestions.map((question, index) => <article className="assessment-question" key={question.id}>
            <div className="question-top"><span>Q{index + 1}</span><span>{question.topic} · {question.difficulty}</span></div>
            <h3>{question.question}</h3>
            <div className="option-grid">{question.options.map((option, optionIndex) => <button key={option} className={answers[question.id] === optionIndex ? "option-selected" : ""} onClick={() => { if (!submitted) setAnswers((prev) => ({ ...prev, [question.id]: optionIndex })); }}>{String.fromCharCode(65 + optionIndex)}. {option}</button>)}</div>
            {submitted && <div className={`answer-feedback ${answers[question.id] === question.correctAnswer ? "correct" : "wrong"}`}>{answers[question.id] === question.correctAnswer ? "✓ Correct" : "✗ Review this one"} — {question.explanation}</div>}
          </article>)}
        </div>
        <div className="assessment-actions"><button className="primary" onClick={() => setSubmitted(true)} disabled={answered < assessmentQuestions.length}>Submit assessment</button><button className="secondary" onClick={() => { setAnswers({}); setSubmitted(false); }}>Reset quiz</button></div>
      </div>

      <aside className="assessment-side">
        <div className="card skill-card"><div className="eyebrow">SKILL SIGNAL</div><h2>{submitted ? (percent >= 85 ? "Interview ready" : percent >= 70 ? "Good foundation" : "Keep practicing") : "Build your signal"}</h2><p>{submitted ? "Use the explanations, revisit weak topics, and retake the assessment after practice." : "The goal is not memorization. A strong tester can explain the why, choose a safe approach, and reason through edge cases."}</p><div className="skill-bars">{topics.map((topic) => <div key={topic}><div><span>{topic}</span><small>{submitted ? "Review" : "Practice"}</small></div><div className="skill-bar"><span style={{ width: submitted ? `${Math.max(18, percent)}%` : "35%" }} /></div></div>)}</div></div>
        <div className="card interview-card"><div className="eyebrow">MOCK INTERVIEW</div><h2>Practice speaking, not memorizing.</h2><p className="mock-prompt">{interviewPrompts[interviewPromptIndex]}</p><textarea value={interviewAnswer} onChange={(event) => setInterviewAnswer(event.target.value)} placeholder="Write how you would answer an interviewer..." rows={7} />
          <div className="mock-actions"><button className="secondary" onClick={() => setInterviewPromptIndex((index) => (index + 1) % interviewPrompts.length)}>Next question</button><button className="primary" onClick={() => setInterviewAnswer("")}>Clear answer</button></div>
          <div className="interview-coach"><strong>Coach yourself:</strong> answer with <b>context → approach → example → trade-off → result</b>.</div>
        </div>
      </aside>
    </section>
  </main>;
}

function LessonStudio() {
  return <main className="studio-screen"><section className="studio-card card"><div className="eyebrow">LESSON STUDIO</div><h1>Build and review lessons here.</h1><p>This workspace is intentionally separate from the learner experience. It is for authoring, editing and reviewing Qualivra-Automation lessons without mixing creator tools into the student's learning path.</p><div className="studio-roadmap"><div><span>01</span><strong>Author</strong><p>Create explanations, examples and exercises.</p></div><div><span>02</span><strong>Review</strong><p>Check clarity, difficulty and interview relevance.</p></div><div><span>03</span><strong>Publish</strong><p>Move a lesson into the learner's path.</p></div></div><div className="studio-placeholder">Lesson authoring controls will be added here next. Learners can ignore this workspace while studying.</div></section></main>;
}
