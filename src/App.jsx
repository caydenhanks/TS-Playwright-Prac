import { useState } from 'react'
import { DAYS } from './data.js'
import { CodeBlock, TaskItem, ChallengeCard, QuizSection } from './components.jsx'
import './App.css'

const PHASE_LABEL = { ts: 'TypeScript', pw: 'Playwright', lido: 'Lido Capstone' }

export default function App() {
  const [view, setView] = useState('overview')
  const [state, setState] = useState(() => {
    try {
      const s = localStorage.getItem('qaw-v4')
      return s ? JSON.parse(s) : { done: [], tasks: {} }
    } catch { return { done: [], tasks: {} } }
  })

  const save = (ns) => {
    setState(ns)
    try { localStorage.setItem('qaw-v4', JSON.stringify(ns)) } catch {}
  }

  const isDayDone = (id) => state.done.includes(id)
  const isTaskDone = (d, i) => !!state.tasks[`d${d}t${i}`]
  const toggleTask = (d, i) => {
    const k = `d${d}t${i}`
    save({ ...state, tasks: { ...state.tasks, [k]: !state.tasks[k] } })
  }
  const completeDay = (id) => {
    if (!state.done.includes(id)) save({ ...state, done: [...state.done, id] })
  }

  const currentDay = view.startsWith('day-')
    ? DAYS.find(d => d.id === parseInt(view.split('-')[1]))
    : null

  const donePct = Math.round(state.done.length / 14 * 100)
  const doneTasks = Object.values(state.tasks).filter(Boolean).length

  return (
    <div className="app">
      {/* ── Sidebar ── */}
      <nav className="sidebar">
        <div className="sb-logo">
          <div className="sb-logo-title">🐺 QA Wolfe</div>
          <div className="sb-logo-sub">14-Day Mastery Plan</div>
        </div>

        <div className="sb-progress">
          <div className="sb-prog-label">
            Progress <span>{donePct}%</span>
          </div>
          <div className="sb-prog-track">
            <div className="sb-prog-fill" style={{ width: `${donePct}%` }} />
          </div>
          <div className="sb-prog-nums">
            <span>{state.done.length}/14 days</span>
            <span>{doneTasks} tasks</span>
          </div>
        </div>

        {[['TypeScript', 'ts'], ['Playwright', 'pw'], ['Capstone', 'lido']].map(([label, phase]) => (
          <div key={phase}>
            <div className="sb-phase-label">{label}</div>
            {DAYS.filter(d => d.phase === phase).map(day => (
              <button
                key={day.id}
                className={`sb-day ${view === `day-${day.id}` ? `active active-${phase}` : ''}`}
                onClick={() => setView(`day-${day.id}`)}
              >
                <div className={`sb-dot ${isDayDone(day.id) ? 'done' : ''}`}>
                  {isDayDone(day.id) ? '✓' : day.id}
                </div>
                <div className="sb-day-info">
                  <div className="sb-day-name">{day.title}</div>
                  <div className="sb-day-time">{day.totalTime}</div>
                </div>
              </button>
            ))}
          </div>
        ))}
      </nav>

      {/* ── Main content ── */}
      <main className="main-content">
        {view === 'overview' ? (
          <Overview onStart={() => setView('day-1')} doneDays={state.done.length} />
        ) : currentDay ? (
          <DayPage
            day={currentDay}
            tasksDone={currentDay.tasks.map((_, i) => isTaskDone(currentDay.id, i))}
            isDayDone={isDayDone(currentDay.id)}
            onToggleTask={(i) => toggleTask(currentDay.id, i)}
            onComplete={() => completeDay(currentDay.id)}
            onNav={(dest) => setView(dest === 'overview' ? 'overview' : `day-${dest}`)}
          />
        ) : null}
      </main>
    </div>
  )
}

function Overview({ onStart, doneDays }) {
  return (
    <div className="overview">
      <div className="ov-badge">🐺 QA Wolfe Prep</div>
      <h1 className="ov-title">
        Learn <span className="c-ts">TypeScript</span>,<br />
        master <span className="c-pw">Playwright</span>,<br />
        ship <span className="c-lido">Lido tests</span>
      </h1>
      <p className="ov-desc">
        A 14-day curriculum where every concept builds on the last.
        Start with console.log on Day 1 and finish with a full Playwright
        test suite for Lido covering all 5 features QA Wolfe needs to see.
      </p>
      <div className="ov-stats">
        {[['7', 'var(--ts)', 'TypeScript days'], ['6', 'var(--pw)', 'Playwright days'], ['1', 'var(--lido)', 'Lido capstone'], ['25+', 'var(--amber)', 'Test cases']].map(([n, c, l]) => (
          <div key={l}>
            <div className="stat-num" style={{ color: c }}>{n}</div>
            <div className="stat-label">{l}</div>
          </div>
        ))}
      </div>
      <div className="ov-cards">
        {[
          ['🧵', 'Progressive learning', 'Every lesson builds on the last — Hello World evolves into real Playwright test code by Day 8.'],
          ['✅', 'Progress tracker', 'Check off tasks as you go. Progress saves in your browser automatically.'],
          ['🧠', 'Daily quizzes', '5 questions per day with instant feedback and explanations.'],
          ['💻', 'Code challenges', '3 hands-on challenges per day with hints and full solutions.'],
          ['🎯', 'Lido capstone', 'Day 14 is 25+ tests for all 5 Lido features with edge case coverage.'],
          ['⏱', 'Time estimates', 'Every task has a time estimate — about 3–5 hours of focused work per day.'],
        ].map(([icon, title, text]) => (
          <div key={title} className="ov-card">
            <div className="ov-card-icon">{icon}</div>
            <div className="ov-card-title">{title}</div>
            <div className="ov-card-text">{text}</div>
          </div>
        ))}
      </div>
      <button className="start-btn" onClick={onStart}>
        {doneDays > 0 ? `Continue — Day ${doneDays + 1} →` : 'Start Day 1 →'}
      </button>
    </div>
  )
}

function DayPage({ day, tasksDone, isDayDone, onToggleTask, onComplete, onNav }) {
  const phaseColor = { ts: 'var(--ts)', pw: 'var(--pw)', lido: 'var(--lido)' }[day.phase]
  const phaseBg = { ts: 'var(--ts-bg)', pw: 'var(--pw-bg)', lido: 'var(--lido-bg)' }[day.phase]
  const phaseBd = { ts: 'var(--ts-bd)', pw: 'var(--pw-bd)', lido: 'var(--lido-bd)' }[day.phase]

  return (
    <div className="day-page">
      {/* Nav row */}
      <div className="day-topbar">
        <span className="phase-tag" style={{ background: phaseBg, borderColor: phaseBd, color: phaseColor }}>
          {PHASE_LABEL[day.phase]} · Day {day.id}
        </span>
        <div className="nav-buttons">
          <button className="nav-btn" onClick={() => onNav('overview')}>← Overview</button>
          {day.id > 1 && <button className="nav-btn" onClick={() => onNav(day.id - 1)}>← Day {day.id - 1}</button>}
          {day.id < 14 && <button className="nav-btn primary" onClick={() => onNav(day.id + 1)}>Day {day.id + 1} →</button>}
        </div>
      </div>

      <h2 className="day-title">Day {day.id} — {day.title}</h2>
      <p className="day-subtitle">{day.subtitle}</p>

      <div className="chips">
        {day.chips.map((c, i) => <span key={i} className="chip">{c}</span>)}
      </div>

      {/* Thread */}
      <div className="section-title">Progressive lesson</div>
      <div className="thread">
        {day.thread.map((step, si) => (
          <div key={si} className="thread-step">
            <div className="thread-left">
              <div className="thread-node" style={{ borderColor: phaseColor, color: phaseColor, background: phaseBg }}>
                {si + 1}
              </div>
              {si < day.thread.length - 1 && <div className="thread-line" />}
            </div>
            <div className="thread-content">
              <div className="thread-label">{step.label}</div>
              <div className="thread-heading">{step.heading}</div>
              <div className="thread-body">{step.body}</div>
              <div className="thread-why" style={{ borderLeftColor: phaseColor }}>
                {step.why}
              </div>
              <CodeBlock lines={step.code} />
            </div>
          </div>
        ))}
      </div>

      {/* Tasks */}
      <div className="section-title">Today's tasks</div>
      <div className="task-list">
        {day.tasks.map((t, i) => (
          <TaskItem key={i} task={t} done={tasksDone[i]} onToggle={() => onToggleTask(i)} />
        ))}
      </div>

      {/* Challenges */}
      <div className="section-title">Code challenges</div>
      {day.challenges.map((c, i) => <ChallengeCard key={i} challenge={c} />)}

      {/* Quiz */}
      <div className="section-title">Knowledge quiz</div>
      <QuizSection quiz={day.quiz} dayId={day.id} />

      {/* Complete bar */}
      <div className="complete-bar">
        <p className="complete-note">
          Mark day complete when you've finished the tasks, challenges, and quiz. Progress saves automatically.
        </p>
        <button
          className={`complete-btn ${isDayDone ? 'done' : ''}`}
          onClick={onComplete}
        >
          {isDayDone ? '✓ Day Complete' : 'Mark Day Complete ✓'}
        </button>
      </div>
    </div>
  )
}
