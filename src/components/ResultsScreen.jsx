export function ResultsScreen({ teams, scores, onRestart }) {
  const sortedTeams = [...teams].sort((a, b) => (scores[b.name] || 0) - (scores[a.name] || 0))
  const teamColors = ['#c41e3a', '#1a7a3a', '#d4af37', '#4a90d9', '#9b59b6', '#e67e22']
  const medals = ['🥇', '🥈', '🥉']

  return (
    <div className="results-screen">
      <div className="results-content">
        <div className="results-icon">🎉</div>
        <h1 className="results-title">Результаты квиза!</h1>
        
        <div className="results-podium">
          {sortedTeams.slice(0, 3).map((team, i) => (
            <div key={i} className={`podium-place place-${i + 1}`}>
              <div className="podium-medal">{medals[i]}</div>
              <div className="podium-team">{team.name}</div>
              <div className="podium-score">{scores[team.name] || 0} очков</div>
              {i === 0 && <div className="podium-crown">👑</div>}
            </div>
          ))}
        </div>

        <div className="full-results">
          <h3>📊 Итоговая таблица:</h3>
          <div className="results-table">
            {sortedTeams.map((team, i) => (
              <div key={i} className="result-row">
                <span className="result-position">{i + 1}</span>
                <div className="result-color" style={{ backgroundColor: teamColors[i % teamColors.length] }} />
                <span className="result-team">{team.name}</span>
                <span className="result-score">{scores[team.name] || 0} очков</span>
              </div>
            ))}
          </div>
        </div>

        <div className="results-footer">
          <p className="congratulations">🎄 Поздравляем победителей! С Новым Годом! 🎄</p>
          <button className="btn btn-primary btn-large" onClick={onRestart}>
            🔄 Играть снова
          </button>
        </div>
      </div>
    </div>
  )
}
