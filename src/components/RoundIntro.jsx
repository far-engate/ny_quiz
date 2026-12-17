export function RoundIntro({ round, roundNumber, totalRounds, scores, teams, onNext }) {
  return (
    <div className="round-intro">
      <div className="round-intro-content">
        <div className="round-number">Раунд {roundNumber} из {totalRounds}</div>
        <div className="round-icon-large">{round.icon}</div>
        <h2 className="round-name">{round.name}</h2>
        <p className="round-description">{round.description}</p>

        <div className="current-scores">
          <h3>📊 Текущий счёт:</h3>
          <div className="scores-grid">
            {teams.map((team, i) => (
              <div key={i} className="score-card">
                <span className="score-team">{team.name}</span>
                <span className="score-value">{scores[team.name] || 0}</span>
              </div>
            ))}
          </div>
        </div>

        <button className="btn btn-primary btn-large" onClick={onNext}>
          ▶️ Начать раунд
        </button>
      </div>
    </div>
  )
}
