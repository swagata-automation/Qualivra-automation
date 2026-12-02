"use client";

import { useEffect, useMemo, useState } from "react";
import { experienceBands, getQuestionsForExperience, type MockInterviewQuestion } from "../src/data/mock-interview-data";

type Mode = "practice" | "simulation";
type Rating = "Needs work" | "Good" | "Strong" | "";
type Duration = 15 | 30 | 45 | 60;

type SessionStats = {
  answered: number;
  strong: number;
  good: number;
  needsWork: number;
  ratings: Record<string, Rating>;
  responses: Record<string, { answer: string; followUpAnswer: string }>;
};

type SkillScore = {
  skill: string;
  answered: number;
  strong: number;
  good: number;
  needsWork: number;
  score: number;
};

type HistoryItem = {
  id: string;
  date: string;
  experience: string;
  role: string;
  round: string;
  mode: Mode;
  duration: Duration;
  answered: number;
  score: number;
};

const roles = ["QA Automation Engineer", "SDET", "Senior QA Automation Engineer", "Lead / Staff QA Engineer", "QA Architect"];
const rounds = ["Mixed technical", "High-level flow", "Medium-level", "Coding", "Time complexity", "Space complexity", "API testing", "UI automation", "Framework design", "SQL & data", "Debugging", "System design", "Architecture level", "Framework level", "Product company scenarios", "Service company scenarios", "Deep-dive & tricky", "Leadership / behavioral"];
const durations: Duration[] = [15, 30, 45, 60];

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function scoreFromStats(stats: SessionStats) {
  if (!stats.answered) return 0;
  return Math.round(((stats.strong * 100) + (stats.good * 70) + (stats.needsWork * 35)) / stats.answered);
}

function skillForCategory(category: string) {
  const value = category.toLowerCase();
  if (value.includes("api")) return "API Testing";
  if (value.includes("sql") || value.includes("database") || value.includes("data")) return "SQL & Data";
  if (value.includes("selenium") || value.includes("playwright") || value.includes("ui") || value.includes("web") || value.includes("mobile")) return "UI / Web Automation";
  if (value.includes("framework") || value.includes("architecture") || value.includes("platform")) return "Framework & Architecture";
  if (value.includes("security") || value.includes("authorization") || value.includes("authentication")) return "Security";
  if (value.includes("coding") || value.includes("python") || value.includes("java")) return "Coding";
  if (value.includes("ci") || value.includes("devops") || value.includes("pipeline")) return "CI/CD & DevOps";
  if (value.includes("leadership") || value.includes("strategy") || value.includes("executive") || value.includes("governance") || value.includes("organization")) return "Leadership & Strategy";
  if (value.includes("distributed") || value.includes("resilience") || value.includes("observability") || value.includes("system")) return "Systems & Reliability";
  return "Testing & Quality";
}

function buildSkillScores(stats: SessionStats, questions: MockInterviewQuestion[]): SkillScore[] {
  const buckets = new Map<string, SkillScore>();
  questions.forEach((question) => {
    const rating = stats.ratings[question.id];
    if (!rating) return;
    const skill = skillForCategory(question.category);
    const existing = buckets.get(skill) ?? { skill, answered: 0, strong: 0, good: 0, needsWork: 0, score: 0 };
    existing.answered += 1;
    if (rating === "Strong") existing.strong += 1;
    if (rating === "Good") existing.good += 1;
    if (rating === "Needs work") existing.needsWork += 1;
    existing.score = Math.round(((existing.strong * 100) + (existing.good * 70) + (existing.needsWork * 35)) / existing.answered);
    buckets.set(skill, existing);
  });
  return Array.from(buckets.values()).sort((a, b) => b.score - a.score);
}

function recommendationForSkill(skill: string) {
  const map: Record<string, { label: string; track: "python" | "pytest" | "api" | "playwright" | "framework" | "sql" | "devtools" | "interview" }> = {
    "API Testing": { label: "API Automation + Postman fundamentals", track: "api" },
    "SQL & Data": { label: "SQL for Testers + database validation", track: "sql" },
    "UI / Web Automation": { label: "Playwright + web automation lessons", track: "playwright" },
    "Framework & Architecture": { label: "Automation Framework Engineering", track: "framework" },
    "Security": { label: "API security + authorization testing", track: "api" },
    "Coding": { label: "Python for Testers + coding practice", track: "python" },
    "CI/CD & DevOps": { label: "Git, Linux & CI/CD", track: "devtools" },
    "Leadership & Strategy": { label: "Interview Lab + quality strategy", track: "interview" },
    "Systems & Reliability": { label: "Framework architecture + distributed systems", track: "framework" },
    "Testing & Quality": { label: "Testing fundamentals + test design", track: "python" },
  };
  return map[skill] ?? { label: "Relevant Qualivra-Automation lessons", track: "interview" };
}

export default function MockInterviewCenter() {
  const [experience, setExperience] = useState<MockInterviewQuestion["experience"]>("0-3 years");
  const [role, setRole] = useState(roles[0]);
  const [round, setRound] = useState(rounds[0]);
  const [duration, setDuration] = useState<Duration>(30);
  const [mode, setMode] = useState<Mode>("practice");
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [showCoach, setShowCoach] = useState(false);
  const [showFollowUp, setShowFollowUp] = useState(false);
  const [rating, setRating] = useState<Rating>("");
  const [followUpAnswer, setFollowUpAnswer] = useState("");
  const [stats, setStats] = useState<SessionStats>({ answered: 0, strong: 0, good: 0, needsWork: 0, ratings: {}, responses: {} });
  const [secondsLeft, setSecondsLeft] = useState(duration * 60);
  const [completed, setCompleted] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const questions = useMemo(() => {
    const all = getQuestionsForExperience(experience);
    if (round === "Mixed technical") return all;

    // Keep each interview round genuinely different. Do not rely on the first
    // word of the round label because categories use more specific names
    // such as "API Resilience", "Framework Evolution" and "Selenium / Playwright".
    const roundKeywords: Record<string, string[]> = {
      "High-level flow": ["high level", "flow", "end to end"],
      "Medium-level": [],
      "Time complexity": ["time complexity"],
      "Space complexity": ["space complexity"],
      "Coding": ["coding", "python", "java", "time complexity", "space complexity", "scalable coding"],
      "API testing": ["api", "http", "rest", "contract", "idempotency", "eventual consistency"],
      "UI automation": ["selenium", "playwright", "ui", "web", "mobile", "locator"],
      "Framework design": ["framework", "framework design", "platform", "configuration", "parallel execution", "test pyramid"],
      "SQL & data": ["sql", "database", "data", "test data", "data integrity", "reconciliation"],
      "Debugging": ["debugging", "flaky", "incident", "observability", "root cause"],
      "System design": ["system design", "distributed", "event-driven", "resilience", "observability", "multi-tenant", "scheduler", "quality intelligence"],
      "Architecture level": ["architecture", "enterprise architecture", "platformization", "operating model", "global architecture"],
      "Framework level": ["framework level", "framework design", "framework", "plugin architecture", "fixture", "quality platform"],
      "Product company scenarios": ["product company", "product scenario"],
      "Service company scenarios": ["service company", "service scenario", "client"],
      "Deep-dive & tricky": ["deep dive", "deep-dive", "tricky"],
      "Leadership / behavioral": ["leadership", "mentoring", "strategy", "executive", "quality strategy", "governance", "communication", "operating model"],
    };

    const keywords = roundKeywords[round] ?? [];
    const filtered = all.filter((q) => {
      if (round === "Medium-level") return q.difficulty === "Medium";
      const category = q.category.toLowerCase();
      return keywords.some((keyword) => category.includes(keyword));
    });

    // Never fall back to the full bank for a specific round. That was the source
    // of the old "same question for every round" behavior. The expanded bank has
    // dedicated questions for every round, so the selected topic stays focused.
    return filtered;
  }, [experience, round]);

  const current = questions[index] ?? null;
  const noQuestions = questions.length === 0;
  const progress = questions.length ? Math.round(((index + 1) / questions.length) * 100) : 0;
  const score = scoreFromStats(stats);
  const skillScores = useMemo(() => buildSkillScores(stats, questions), [stats, questions]);
  const weakestSkill = skillScores.length ? skillScores[skillScores.length - 1] : null;

  useEffect(() => {
    try {
      const saved = localStorage.getItem("qualivra-mock-interview-history");
      if (saved) setHistory(JSON.parse(saved));
    } catch { /* ignore malformed local history */ }
  }, []);

  useEffect(() => {
    if (!started || mode !== "simulation") return;
    const timer = window.setInterval(() => {
      setSecondsLeft((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          finishSession(stats);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [started, mode, stats]);

  function saveHistory(finalStats: SessionStats) {
    const item: HistoryItem = {
      id: `${Date.now()}`,
      date: new Date().toLocaleString(),
      experience,
      role,
      round,
      mode,
      duration,
      answered: finalStats.answered,
      score: scoreFromStats(finalStats),
    };
    setHistory((previous) => {
      const next = [item, ...previous].slice(0, 10);
      try { localStorage.setItem("qualivra-mock-interview-history", JSON.stringify(next)); } catch { /* local storage can be unavailable */ }
      return next;
    });
  }

  function startSession(nextMode: Mode = mode) {
    if (noQuestions) return;
    setMode(nextMode);
    setStarted(true);
    setCompleted(false);
    setIndex(0);
    setAnswer("");
    setFollowUpAnswer("");
    setShowCoach(false);
    setShowFollowUp(false);
    setRating("");
    setStats({ answered: 0, strong: 0, good: 0, needsWork: 0, ratings: {}, responses: {} });
    setSecondsLeft(duration * 60);
  }

  function finishSession(finalStats: SessionStats) {
    setStats(finalStats);
    setStarted(false);
    setCompleted(true);
    saveHistory(finalStats);
  }

  function nextQuestion() {
    if (!rating) return;
    const finalStats: SessionStats = {
      answered: stats.answered + 1,
      strong: stats.strong + (rating === "Strong" ? 1 : 0),
      good: stats.good + (rating === "Good" ? 1 : 0),
      needsWork: stats.needsWork + (rating === "Needs work" ? 1 : 0),
      ratings: { ...stats.ratings, [current.id]: rating },
      responses: { ...stats.responses, [current.id]: { answer, followUpAnswer } },
    };
    if (index < questions.length - 1) {
      setStats(finalStats);
      setIndex((value) => value + 1);
      setAnswer("");
      setFollowUpAnswer("");
      setShowCoach(false);
      setShowFollowUp(false);
      setRating("");
    } else {
      finishSession(finalStats);
    }
  }

  function selectExperience(next: MockInterviewQuestion["experience"]) {
    setExperience(next);
    setStarted(false);
    setCompleted(false);
    setIndex(0);
    setAnswer("");
    setFollowUpAnswer("");
    setShowCoach(false);
    setShowFollowUp(false);
    setRating("");
  }

  return (
    <section id="mock-interview" className="mock-interview-center">
      <div className="mock-interview-hero card">
        <div className="mock-hero-copy">
          <div className="eyebrow">HIGH-BAR MOCK INTERVIEW CENTER</div>
          <h1>Practice like the interview is real.</h1>
          <p>Built around the kind of depth expected in strong product, banking and service engineering teams. Questions move from fundamentals to architecture, risk, resilience and executive judgment.</p>
          <div className="mock-principles"><span>✓ Think before answering</span><span>✓ Explain trade-offs</span><span>✓ Use real QA examples</span><span>✓ Handle follow-ups</span></div>
        </div>
        <div className="mock-score-card">
          <span>QUESTION BANK</span>
          <strong>{experienceBands.reduce((total, band) => total + getQuestionsForExperience(band.id).length, 0)}</strong>
          <small>practice questions across 5 career stages</small>
        </div>
      </div>

      <div className="experience-section">
        <div className="section-heading"><div><div className="eyebrow">CHOOSE YOUR EXPERIENCE</div><h2>There is no single interview level.</h2></div><span>Pick the level closest to your target role.</span></div>
        <div className="experience-grid">
          {experienceBands.map((band) => {
            const count = getQuestionsForExperience(band.id).length;
            return <button type="button" key={band.id} className={`experience-card ${experience === band.id ? "experience-selected" : ""}`} onClick={() => selectExperience(band.id)}>
              <span className="experience-icon">{band.icon}</span><span className="experience-years">{band.title}</span><strong>{band.subtitle}</strong><p>{band.description}</p><small>{count} questions · {band.id === "0-3 years" ? "Foundation" : band.id === "15-20 years" ? "Executive" : "Advanced"}</small>
            </button>;
          })}
        </div>
      </div>

      {!started && !completed ? (
        <div className="mock-start-card card">
          <div className="mock-setup">
            <div><div className="eyebrow">INTERVIEW SETUP</div><h2>{experienceBands.find((band) => band.id === experience)?.title} interview</h2><p>Choose the role, round and timebox. The question bank stays aligned to the selected experience level.</p></div>
            <div className="mock-setup-grid">
              <label>Target role<select value={role} onChange={(e) => setRole(e.target.value)}>{roles.map((item) => <option key={item}>{item}</option>)}</select></label>
              <label>Interview round<select value={round} onChange={(e) => setRound(e.target.value)}>{rounds.map((item) => <option key={item}>{item}</option>)}</select></label>
              <label>Duration<div className="duration-options">{durations.map((item) => <button type="button" key={item} className={duration === item ? "duration-selected" : "secondary"} onClick={() => setDuration(item)}>{item} min</button>)}</div></label>
            </div>
          </div>
          {noQuestions && <div className="mock-mode-note">No questions are currently available for this experience level and interview round. Choose another round or experience level.</div>}
          <div className="mock-start-actions"><button type="button" className="primary big-button" onClick={() => startSession("practice")} disabled={noQuestions}>Practice mode →</button><button type="button" className="secondary big-button" onClick={() => startSession("simulation")} disabled={noQuestions}>Simulation mode →</button></div>
          <div className="mock-mode-note"><b>Practice:</b> reveal the answer coach whenever you need it. <b>Simulation:</b> answer first, then reveal the coach. The timer runs only in simulation mode.</div>
        </div>
      ) : completed ? (
        <div className="mock-result card">
          <div className="eyebrow">INTERVIEW COMPLETE</div>
          <h2>Your practice score: {score}/100</h2>
          <p>This is a self-assessment signal, not an AI hiring score. Your rating reflects how you judged your own answers against the answer coach.</p>
          <div className="result-grid"><div><strong>{stats.answered}</strong><span>Questions rated</span></div><div><strong>{stats.strong}</strong><span>Strong</span></div><div><strong>{stats.good}</strong><span>Good</span></div><div><strong>{stats.needsWork}</strong><span>Needs work</span></div></div>

          <div className="result-section">
            <div className="eyebrow">SKILL SCORECARD</div>
            <h3>Where you are strong — and where to spend your next hour.</h3>
            <div className="skill-score-list">
              {skillScores.map((item) => <div className="skill-score-row" key={item.skill}>
                <div className="skill-score-heading"><strong>{item.skill}</strong><span>{item.score}/100 · {item.answered} rated</span></div>
                <div className="skill-score-track"><span style={{ width: `${item.score}%` }} /></div>
                <small>{item.score >= 85 ? "Strong" : item.score >= 70 ? "Good" : "Needs improvement"}</small>
              </div>)}
            </div>
          </div>

          {weakestSkill && <div className="recommendation-card">
            <div><div className="eyebrow">YOUR NEXT BEST STEP</div><h3>Improve {weakestSkill.skill}</h3><p>{recommendationForSkill(weakestSkill.skill).label}</p></div>
            <button type="button" className="secondary" onClick={() => { window.dispatchEvent(new CustomEvent("qualivra-open-track", { detail: { track: recommendationForSkill(weakestSkill.skill).track } })); }}>Open recommended lesson →</button>
          </div>}

          <div className="result-review">
            <div className="eyebrow">QUESTION REVIEW</div>
            <h3>Review your rated answers</h3>
            <div className="review-list">
              {questions.filter((q) => stats.ratings[q.id]).map((q, i) => <details key={q.id}>
                <summary><span>Q{i + 1}</span><strong>{q.question}</strong><em className={stats.ratings[q.id] === "Strong" ? "review-strong" : stats.ratings[q.id] === "Good" ? "review-good" : "review-needs"}>{stats.ratings[q.id]}</em></summary>
                <div className="review-content"><p><b>Your answer:</b> {stats.responses[q.id]?.answer || "No answer captured."}</p><p><b>Coach:</b> {q.strongAnswer}</p><p><b>Common trap:</b> {q.trap}</p><p><b>Follow-up:</b> {q.followUp}</p></div>
              </details>)}
            </div>
          </div>

          <div className="result-actions"><button type="button" className="primary" onClick={() => startSession(mode)}>Retake interview →</button><button type="button" className="secondary" onClick={() => { setCompleted(false); setStarted(false); }}>Change setup</button></div>
        </div>
      ) : (
        <div className="mock-session card">
          <div className="mock-session-top"><div><div className="eyebrow">{mode === "simulation" ? "SIMULATION MODE" : "PRACTICE MODE"}</div><strong>{experience} · {role} · Question {index + 1} of {questions.length}</strong></div><div className="session-top-actions">{mode === "simulation" && <span className={`timer ${secondsLeft < 60 ? "timer-warning" : ""}`}>⏱ {formatTime(secondsLeft)}</span>}<button type="button" className="secondary" onClick={() => setStarted(false)}>Exit session</button></div></div>
          <div className="mock-session-progress"><span style={{ width: `${progress}%` }} /></div>
          <div className="mock-question-area">
            <div className="question-top"><span>Q{index + 1}</span><span>{current.category} · {current.difficulty}</span></div>
            <h2>{current.question}</h2>
            <div className="interviewer-note">Interviewer mindset: do not rush to the tool. Start with the risk, expected behavior and how you would prove your answer.</div>
            <textarea className="mock-answer-box" value={answer} onChange={(event) => setAnswer(event.target.value)} placeholder="Speak or write your answer as if the interviewer is sitting in front of you..." rows={9} />
            <div className="mock-actions"><button type="button" className="primary" onClick={() => setShowCoach(true)} disabled={!answer.trim()}>Reveal answer coach</button><button type="button" className="secondary" onClick={() => setAnswer("")}>Clear</button></div>
            {showCoach && <div className="answer-coach-panel">
              <div className="coach-grid"><div><span>WHAT THEY TEST</span><p>{current.whatTheyTest}</p></div><div><span>STRONG ANSWER</span><p>{current.strongAnswer}</p></div><div><span>COMMON TRAP</span><p>{current.trap}</p></div><div><span>FOLLOW-UP</span><p>{current.followUp}</p></div></div>
              {current.pythonDeepDive && <div className="python-deep-dive"><div className="eyebrow">PYTHON SYSTEM DESIGN · DEEP DIVE</div><pre>{current.pythonDeepDive}</pre></div>}
              {!showFollowUp ? <button type="button" className="follow-up-button secondary" onClick={() => setShowFollowUp(true)}>Continue with follow-up →</button> : <div className="follow-up-box"><div className="eyebrow">FOLLOW-UP QUESTION</div><h3>{current.followUp}</h3><textarea value={followUpAnswer} onChange={(e) => setFollowUpAnswer(e.target.value)} placeholder="Answer the follow-up briefly..." rows={4} /></div>}
              <div className="self-rating"><strong>How did you do?</strong><div>{(["Needs work", "Good", "Strong"] as const).map((item) => <button type="button" key={item} className={rating === item ? "rating-selected" : "secondary"} onClick={() => setRating(item)}>{item}</button>)}</div></div>
              <div className="answer-framework"><span>ANSWER FRAMEWORK</span><b>Clarify</b><b>Approach</b><b>QA example</b><b>Edge cases</b><b>Trade-off</b><b>Risk / result</b></div>
            </div>}
          </div>
          <div className="mock-session-footer"><span>{stats.answered} rated · {stats.strong} strong · {stats.good} good · {stats.needsWork} needs work</span><button type="button" className="primary next-question-button" onClick={nextQuestion} disabled={!rating}>{index === questions.length - 1 ? "Finish interview →" : "Next question →"}</button></div>
        </div>
      )}

      <div className="mock-history card">
        <div><div className="eyebrow">INTERVIEW HISTORY</div><h2>Track your practice over time.</h2><p>Your last 10 sessions are stored locally in this browser.</p></div>
        {history.length === 0 ? <div className="history-empty">No completed sessions yet. Finish a mock interview and your result will appear here.</div> : <div className="history-list">{history.map((item) => <div className="history-row" key={item.id}><div><strong>{item.experience} · {item.role}</strong><small>{item.date} · {item.round} · {item.mode}</small></div><span>{item.score}/100</span></div>)}</div>}
      </div>

      <div className="mock-bank-info card"><div><div className="eyebrow">WHAT THIS BANK COVERS</div><h2>From first QA interview to principal-level judgment.</h2></div><div className="mock-bank-grid"><span>Testing fundamentals</span><span>Python / Java coding</span><span>Selenium / Playwright</span><span>API & Rest Assured</span><span>SQL & data integrity</span><span>Pytest / TestNG</span><span>Framework architecture</span><span>CI/CD & DevOps</span><span>Security & authorization</span><span>Distributed systems</span><span>Leadership & strategy</span><span>Banking / payments risk</span><span>Resilience & observability</span><span>AI in testing</span><span>Executive communication</span></div><p className="mock-disclaimer">These are original practice questions designed around high-bar interview patterns. They are not leaked or claimed to be actual questions from any specific company.</p></div>
    </section>
  );
}
