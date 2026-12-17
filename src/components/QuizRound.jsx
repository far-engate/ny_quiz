import { useState, useEffect } from 'react'

export function QuizRound({ roundData, roundNumber, questionIndex, teams, scores, onAnswer, onNext }) {
  const [revealed, setRevealed] = useState(false)
  const [teamVotes, setTeamVotes] = useState({})
  const [timer, setTimer] = useState(false)
  const [timeLeft, setTimeLeft] = useState(15)

  const question = roundData.questions[questionIndex]
  const isBlitz = roundData.type === 'blitz'
  const isEmoji = roundData.type === 'emoji'
  const isBlackBox = roundData.type === 'black-box'
  const isTrueFalse = roundData.type === 'true-false'
  const isMultipleChoice = roundData.type === 'multiple-choice'

  useEffect(() => {
    setRevealed(false)
    setTeamVotes({})
    
    if (isBlitz) {
      setTimeLeft(15)
      setTimer(true)
    } else {
      setTimer(false)
    }
  }, [questionIndex])

  useEffect(() => {
    let interval
    if (timer && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setTimer(false)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [timer, timeLeft])

  const handleReveal = () => {
    setRevealed(true)
    setTimer(false)
  }

  const handleNext = () => {
    onNext()
  }

  const markTeamCorrect = (teamIndex) => {
    const points = isBlitz ? (timeLeft > 5 ? 150 : 100) : 100
    setTeamVotes(prev => ({ ...prev, [teamIndex]: true }))
    onAnswer(teamIndex, true, points)
  }

  const markTeamWrong = (teamIndex) => {
    setTeamVotes(prev => ({ ...prev, [teamIndex]: false }))
    onAnswer(teamIndex, false, 0)
  }

  const renderQuestion = () => {
    switch (roundData.type) {
      case 'multiple-choice':
        return (
          <div className="question-multiple-choice">
            <h3 className="question-text">{question.question}</h3>
            <div className="options-grid">
              {question.options.map((option, i) => (
                <div
                  key={i}
                  className={`option-display ${revealed && i === question.correct ? 'correct' : ''}`}
                >
                  <span className="option-letter">{String.fromCharCode(65 + i)}</span>
                  <span className="option-text">{option}</span>
                </div>
              ))}
            </div>
          </div>
        )

      case 'true-false':
        return (
          <div className="question-true-false">
            <h3 className="question-text statement">«{question.statement}»</h3>
            <p className="tf-instruction">Правда или вымысел? Обсудите и голосуйте!</p>
            <div className="tf-visual-options">
              <div className="tf-visual">✅ Правда</div>
              <div className="tf-visual">❌ Вымысел</div>
            </div>
          </div>
        )

      case 'emoji':
        return (
          <div className="question-emoji">
            <div className="emoji-display">{question.emoji}</div>
            <h3 className="question-text">{question.question}</h3>
            <p className="emoji-hint-text">Команды обсуждают и дают ответ!</p>
            {revealed && (
              <div className="emoji-hints">
                <span className="hint-label">Подсказки:</span>
                {question.hints.map((hint, i) => (
                  <span key={i} className="hint-tag">💡 {hint}</span>
                ))}
              </div>
            )}
          </div>
        )

      case 'blitz':
        return (
          <div className="question-blitz">
            <div className="blitz-timer">
              <div className={`timer-circle ${timeLeft <= 5 ? 'danger' : ''}`}>
                <span className="timer-value">{timeLeft}</span>
                <span className="timer-label">сек</span>
              </div>
            </div>
            <h3 className="question-text">{question.question}</h3>
            <p className="blitz-hint">⚡ Быстрее = больше очков! (&gt;5 сек = 150, иначе 100)</p>
          </div>
        )

      case 'black-box':
        return (
          <div className="question-black-box">
            <div className="black-box-icon">📦</div>
            <div className="box-description">
              <p>{question.description}</p>
            </div>
            <p className="box-hint">Что в чёрном ящике? Команды дают ответ!</p>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="quiz-round">
      <div className="quiz-header">
        <div className="quiz-round-info">
          <span>Раунд {roundNumber}</span>
          <span className="question-counter">
            Вопрос {questionIndex + 1} / {roundData.questions.length}
          </span>
        </div>
        <div className="quiz-progress">
          <div 
            className="progress-bar" 
            style={{ width: `${((questionIndex + 1) / roundData.questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="quiz-body">
        {renderQuestion()}

        {/* Team voting section */}
        <div className="team-voting">
          <h4>🗳️ Отметьте ответы команд:</h4>
          <div className="teams-voting-grid">
            {teams.map((team, teamIndex) => (
              <div key={teamIndex} className="team-vote-card">
                <div className="team-vote-name">{team.name}</div>
                
                {teamVotes[teamIndex] === undefined ? (
                  <div className="vote-actions">
                    <button
                      className="btn btn-small btn-correct"
                      onClick={() => markTeamCorrect(teamIndex)}
                      disabled={revealed}
                    >
                      ✅ Верно
                    </button>
                    <button
                      className="btn btn-small btn-wrong"
                      onClick={() => markTeamWrong(teamIndex)}
                      disabled={revealed}
                    >
                      ❌ Неверно
                    </button>
                  </div>
                ) : (
                  <div className="team-result">
                    <span className={teamVotes[teamIndex] ? 'correct-text' : 'wrong-text'}>
                      {teamVotes[teamIndex] 
                        ? (isBlitz ? `✅ +${timeLeft > 5 ? 150 : 100} очков!` : '✅ Верно!') 
                        : '❌ Неверно'}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Answer reveal */}
        {!revealed && (
          <div className="reveal-section">
            <button className="btn btn-primary btn-large" onClick={handleReveal}>
              🔓 Показать ответ
            </button>
          </div>
        )}

        {revealed && (
          <div className="answer-reveal">
            <div className="answer-content">
              <span className="answer-label">Ответ:</span>
              <span className="answer-value">
                {isTrueFalse ? (question.correct ? '✅ ПРАВДА' : '❌ ВЫМЫСЕЛ') :
                 isEmoji || isBlackBox ? question.answer :
                 isBlitz ? question.answer :
                 question.options[question.correct]}
              </span>
            </div>
            {question.explanation && (
              <p className="explanation">💡 {question.explanation}</p>
            )}
            <button className="btn btn-primary" onClick={handleNext}>
              {questionIndex < roundData.questions.length - 1 ? 'Следующий вопрос →' : 'Завершить раунд →'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
