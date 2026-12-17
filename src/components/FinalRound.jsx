import { useState } from 'react'
import { finalRoundQuestion } from '../data/quizData'

export function FinalRound({ teams, scores, onBets, onAnswer, onFinish }) {
  const [phase, setPhase] = useState('betting') // betting, question, reveal
  const [bets, setBets] = useState({})
  const [teamAnswers, setTeamAnswers] = useState({})
  const [revealed, setRevealed] = useState(false)

  const handleBetChange = (teamName, value) => {
    const maxBet = scores[teamName] || 0
    const betValue = Math.min(Math.max(0, parseInt(value) || 0), maxBet)
    setBets(prev => ({ ...prev, [teamName]: betValue }))
  }

  const handleConfirmBets = () => {
    onBets(bets)
    setPhase('question')
  }

  const handleReveal = () => {
    setRevealed(true)
  }

  const handleFinish = () => {
    onFinish()
  }

  if (phase === 'betting') {
    return (
      <div className="final-round">
        <div className="final-content">
          <div className="final-icon">🏆</div>
          <h2 className="final-title">Финальный раунд!</h2>
          <p className="final-description">
            Это решающий момент! Каждая команда может поставить часть или все свои очки.
            Правильный ответ — ставки прибавляются. Неправильный — вычитаются!
          </p>

          <div className="betting-section">
            <h3>💰 Сделайте ставки:</h3>
            {teams.map((team, i) => (
              <div key={i} className="bet-row">
                <span className="bet-team">{team.name}</span>
                <span className="bet-score">({scores[team.name] || 0} очков)</span>
                <input
                  type="number"
                  min="0"
                  max={scores[team.name] || 0}
                  value={bets[team.name] || ''}
                  onChange={(e) => handleBetChange(team.name, e.target.value)}
                  className="bet-input"
                  placeholder="Ставка"
                />
              </div>
            ))}
          </div>

          <button className="btn btn-primary btn-large" onClick={handleConfirmBets}>
            🎯 Подтвердить ставки
          </button>
        </div>
      </div>
    )
  }

  if (phase === 'question') {
    return (
      <div className="final-round">
        <div className="final-content">
          <div className="final-icon">❓</div>
          <h2 className="final-title">Финальный вопрос</h2>
          
          <div className="final-question-card">
            <p className="final-question-text">{finalRoundQuestion.question}</p>
            <div className="final-options">
              {finalRoundQuestion.options.map((option, i) => (
                <div key={i} className={`final-option ${revealed && i === finalRoundQuestion.correct ? 'correct' : ''}`}>
                  <span className="option-letter">{String.fromCharCode(65 + i)}</span>
                  <span>{option}</span>
                </div>
              ))}
            </div>
          </div>

          {!revealed && (
            <div className="team-answers-section">
              <h3>Отметьте ответы команд:</h3>
              {teams.map((team, i) => (
                <div key={i} className="team-answer-row">
                  <span className="team-name">{team.name}</span>
                  <span className="team-bet-info">Ставка: {bets[team.name] || 0}</span>
                  <div className="answer-buttons">
                    <button
                      className={`btn btn-small ${teamAnswers[team.name] === true ? 'btn-correct active' : 'btn-secondary'}`}
                      onClick={() => {
                        setTeamAnswers(prev => ({ ...prev, [team.name]: true }))
                        onAnswer(i, true)
                      }}
                    >
                      ✅ Верно
                    </button>
                    <button
                      className={`btn btn-small ${teamAnswers[team.name] === false ? 'btn-wrong active' : 'btn-secondary'}`}
                      onClick={() => {
                        setTeamAnswers(prev => ({ ...prev, [team.name]: false }))
                        onAnswer(i, false)
                      }}
                    >
                      ❌ Неверно
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!revealed ? (
            <button className="btn btn-primary btn-large" onClick={handleReveal}>
              🔓 Показать ответ
            </button>
          ) : (
            <div className="final-reveal">
              <div className="answer-reveal">
                <div className="answer-content">
                  <span className="answer-label">Правильный ответ:</span>
                  <span className="answer-value">{finalRoundQuestion.options[finalRoundQuestion.correct]}</span>
                </div>
                <p className="explanation">💡 {finalRoundQuestion.explanation}</p>
              </div>
              <button className="btn btn-primary btn-large" onClick={handleFinish}>
                🏆 Показать результаты
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }
}
