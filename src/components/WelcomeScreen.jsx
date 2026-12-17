export function WelcomeScreen({ onStart }) {
  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        <div className="welcome-icon">🎄</div>
        <h1 className="welcome-title">Новогодний Квиз</h1>
        <p className="welcome-subtitle">Праздничная викторина для вашего коллектива</p>
        
        <div className="welcome-features">
          <div className="feature">
            <span className="feature-icon">🎯</span>
            <span>5 увлекательных раундов</span>
          </div>
          <div className="feature">
            <span className="feature-icon">⚡</span>
            <span>Разные механики</span>
          </div>
          <div className="feature">
            <span className="feature-icon">🏆</span>
            <span>Финальный раунд со ставками</span>
          </div>
          <div className="feature">
            <span className="feature-icon">👥</span>
            <span>Командная игра</span>
          </div>
        </div>

        <div className="welcome-rules">
          <h3>📋 Правила игры:</h3>
          <ul>
            <li>Создайте команды (от 2 до 6 команд)</li>
            <li>В каждом раунде — разные механики</li>
            <li>Обсуждайте ответы всей командой</li>
            <li>В финале можно поставить заработанные очки!</li>
          </ul>
        </div>

        <button className="btn btn-primary btn-large" onClick={onStart}>
          🎮 Начать игру
        </button>
      </div>
    </div>
  )
}
