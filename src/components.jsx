import { useState } from 'react'

const TOKEN_COLORS = {
  kw: '#c792ea', fn: '#82aaff', st: '#c3e88d',
  ty: '#ffcb6b', cm: '#4a5568', op: '#89ddff', nu: '#f78c6c'
}

export function CodeBlock({ lines }) {
  const [copied, setCopied] = useState(false)
  const plainText = lines.map(l =>
    l.map(t => typeof t === 'string' ? t : t.c).join('')
  ).join('\n')

  const copy = () => {
    navigator.clipboard.writeText(plainText).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="code-block">
      <div className="code-bar">
        <span className="code-lang">typescript</span>
        <button className={`copy-btn ${copied ? 'copied' : ''}`} onClick={copy}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="code-pre">
        {lines.map((line, li) => (
          <span key={li}>
            {line.map((tok, ti) =>
              typeof tok === 'string'
                ? <span key={ti}>{tok}</span>
                : <span key={ti} style={{ color: TOKEN_COLORS[tok.t] || '#8ab4cc' }}>{tok.c}</span>
            )}
            {li < lines.length - 1 ? '\n' : ''}
          </span>
        ))}
      </pre>
    </div>
  )
}

export function TaskItem({ task, done, onToggle }) {
  return (
    <div className={`task-item ${done ? 'done' : ''}`} onClick={onToggle}>
      <div className="task-checkbox">{done ? '✓' : ''}</div>
      <div className="task-body">
        <div className="task-title">{task.title}</div>
        <div className="task-desc">{task.desc}</div>
      </div>
      <div className="task-badges">
        <span className="badge badge-time">⏱ {task.time}</span>
        <span className={`badge ${task.type === 'build' ? 'badge-build' : 'badge-read'}`}>
          {task.type === 'build' ? '⚙ build' : '📖 read'}
        </span>
      </div>
    </div>
  )
}

export function ChallengeCard({ challenge }) {
  const [showHint, setShowHint] = useState(false)
  const [showSolution, setShowSolution] = useState(false)

  return (
    <div className="challenge-card">
      <div className="challenge-header">
        <span className="challenge-title">💻 {challenge.title}</span>
        <span className={`diff-badge diff-${challenge.diff}`}>{challenge.diff}</span>
      </div>
      <div className="challenge-body">
        <p className="challenge-prompt">{challenge.prompt}</p>
        <CodeBlock lines={challenge.code} />
        <div className="challenge-actions">
          <button className="toggle-btn" onClick={() => setShowHint(!showHint)}>
            {showHint ? 'Hide Hint' : 'Show Hint'}
          </button>
          <button className="toggle-btn solution-btn" onClick={() => setShowSolution(!showSolution)}>
            {showSolution ? 'Hide Solution' : 'Show Solution'}
          </button>
        </div>
        {showHint && <div className="hint-box">{challenge.hint}</div>}
        {showSolution && <div className="solution-box"><CodeBlock lines={challenge.solution} /></div>}
      </div>
    </div>
  )
}

export function QuizSection({ quiz, dayId }) {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState(null)
  const [locked, setLocked] = useState(false)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const q = quiz[current]

  const pick = (i) => {
    if (locked) return
    setSelected(i)
    setLocked(true)
    if (i === q.correct) setScore(s => s + 1)
  }

  const next = () => {
    if (current < quiz.length - 1) {
      setCurrent(c => c + 1)
      setSelected(null)
      setLocked(false)
    } else {
      setFinished(true)
    }
  }

  const retry = () => {
    setCurrent(0); setSelected(null)
    setLocked(false); setScore(0); setFinished(false)
  }

  const pct = Math.round(score / quiz.length * 100)

  if (finished) {
    return (
      <div className="quiz-wrap">
        <div className="quiz-header">
          <span className="quiz-title">📋 Daily Quiz — Day {dayId}</span>
        </div>
        <div className="quiz-result">
          <div className="result-pct" style={{ color: pct >= 80 ? 'var(--pw)' : pct >= 60 ? 'var(--amber)' : 'var(--lido)' }}>
            {pct}%
          </div>
          <div className="result-label">{score} of {quiz.length} correct</div>
          <button className="retry-btn" onClick={retry}>Retry Quiz</button>
        </div>
      </div>
    )
  }

  return (
    <div className="quiz-wrap">
      <div className="quiz-header">
        <span className="quiz-title">📋 Daily Quiz — Day {dayId}</span>
        <span className="quiz-score">{score}/{quiz.length}</span>
      </div>
      <div className="quiz-body">
        <div className="q-num">Question {current + 1} of {quiz.length}</div>
        <div className="q-text">{q.q}</div>
        <div className="q-options">
          {q.opts.map((opt, i) => {
            let cls = 'q-opt'
            if (locked) {
              if (i === q.correct) cls += ' correct'
              else if (i === selected) cls += ' wrong'
            } else if (i === selected) cls += ' selected'
            return (
              <div key={i} className={cls} onClick={() => pick(i)}>
                <div className="q-dot" />
                {opt}
              </div>
            )
          })}
        </div>
        {locked && (
          <div className={`q-feedback ${selected === q.correct ? 'fb-correct' : 'fb-wrong'}`}>
            {selected === q.correct ? '✓ Correct! ' : '✗ Not quite. '}
            {q.explanation}
          </div>
        )}
        <button className="quiz-next-btn" disabled={!locked} onClick={next}>
          {current < quiz.length - 1 ? 'Next →' : 'Finish'}
        </button>
      </div>
    </div>
  )
}
