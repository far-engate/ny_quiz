import { useState } from 'react'

export function TeamSetup({ onStart }) {
  const [teams, setTeams] = useState(['Команда 1', 'Команда 2'])
  const [teamColors] = useState(['#c41e3a', '#1a7a3a', '#d4af37', '#4a90d9', '#9b59b6', '#e67e22'])

  const addTeam = () => {
    if (teams.length < 6) {
      setTeams([...teams, `Команда ${teams.length + 1}`])
    }
  }

  const removeTeam = (index) => {
    if (teams.length > 2) {
      setTeams(teams.filter((_, i) => i !== index))
    }
  }

  const updateTeamName = (index, name) => {
    const newTeams = [...teams]
    newTeams[index] = name
    setTeams(newTeams)
  }

  const handleStart = () => {
    const validTeams = teams.filter(t => t.trim() !== '')
    if (validTeams.length >= 2) {
      onStart(validTeams)
    }
  }

  return (
    <div className="team-setup">
      <div className="team-setup-content">
        <h2 className="section-title">👥 Настройка команд</h2>
        <p className="section-subtitle">Создайте команды для участия в квизе</p>

        <div className="teams-list">
          {teams.map((team, index) => (
            <div key={index} className="team-input-row">
              <div className="team-color" style={{ backgroundColor: teamColors[index] }} />
              <input
                type="text"
                value={team}
                onChange={(e) => updateTeamName(index, e.target.value)}
                className="team-input"
                placeholder={`Название команды ${index + 1}`}
                maxLength={30}
              />
              {teams.length > 2 && (
                <button className="btn btn-remove" onClick={() => removeTeam(index)}>
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>

        {teams.length < 6 && (
          <button className="btn btn-secondary" onClick={addTeam}>
            + Добавить команду
          </button>
        )}

        <button className="btn btn-primary btn-large" onClick={handleStart}>
          🚀 Начать квиз!
        </button>
      </div>
    </div>
  )
}
