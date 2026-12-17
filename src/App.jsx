import { useState, useEffect, useCallback } from 'react'
import { Snowfall } from './components/Snowfall'
import { WelcomeScreen } from './components/WelcomeScreen'
import { TeamSetup } from './components/TeamSetup'
import { QuizRound } from './components/QuizRound'
import { RoundIntro } from './components/RoundIntro'
import { ResultsScreen } from './components/ResultsScreen'
import { FinalRound } from './components/FinalRound'
import { quizData } from './data/quizData'
import './App.css'

function App() {
  const [gameState, setGameState] = useState('welcome') // welcome, teamSetup, roundIntro, playing, finalRound, results
  const [teams, setTeams] = useState([])
  const [currentRound, setCurrentRound] = useState(0)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [scores, setScores] = useState({})
  const [finalBets, setFinalBets] = useState({})

  const rounds = [
    { name: 'Новогодняя разминка', icon: '🎄', description: 'Классические вопросы с вариантами ответов' },
    { name: 'Правда или вымысел', icon: '🎅', description: 'Определите — правда это или миф!' },
    { name: 'Угадай по emoji', icon: '🎁', description: 'Расшифруйте новогодние послания' },
    { name: 'Новогодний блиц', icon: '⚡', description: 'Быстрые вопросы — 15 секунд на ответ!' },
    { name: 'Что в чёрном ящике?', icon: '📦', description: 'Угадайте предмет по описанию' },
  ]

  const startGame = (teamNames) => {
    const newTeams = teamNames.map(name => ({ name, score: 0 }))
    setTeams(newTeams)
    const initialScores = {}
    teamNames.forEach(name => { initialScores[name] = 0 })
    setScores(initialScores)
    setGameState('roundIntro')
  }

  const nextRound = () => {
    if (currentRound >= rounds.length) {
      setGameState('finalRound')
    } else {
      setCurrentQuestion(0)
      setGameState('playing')
    }
  }

  const handleAnswer = (teamIndex, isCorrect, points = 100) => {
    if (isCorrect) {
      setScores(prev => ({
        ...prev,
        [teams[teamIndex].name]: (prev[teams[teamIndex].name] || 0) + points
      }))
    }
  }

  const nextQuestion = () => {
    const roundQuestions = quizData[currentRound]?.questions || []
    if (currentQuestion < roundQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
    } else {
      setCurrentRound(prev => prev + 1)
      setGameState('roundIntro')
    }
  }

  const handleFinalBets = (bets) => {
    setFinalBets(bets)
  }

  const handleFinalAnswer = (teamIndex, isCorrect) => {
    const bet = finalBets[teams[teamIndex].name] || 0
    if (isCorrect) {
      setScores(prev => ({
        ...prev,
        [teams[teamIndex].name]: (prev[teams[teamIndex].name] || 0) + bet
      }))
    } else {
      setScores(prev => ({
        ...prev,
        [teams[teamIndex].name]: (prev[teams[teamIndex].name] || 0) - bet
      }))
    }
  }

  const finishGame = () => {
    setGameState('results')
  }

  const resetGame = () => {
    setGameState('welcome')
    setTeams([])
    setCurrentRound(0)
    setCurrentQuestion(0)
    setScores({})
    setFinalBets({})
  }

  return (
    <div className="app">
      <Snowfall />
      <div className="app-content">
        {gameState === 'welcome' && <WelcomeScreen onStart={() => setGameState('teamSetup')} />}
        {gameState === 'teamSetup' && <TeamSetup onStart={startGame} />}
        {gameState === 'roundIntro' && (
          <RoundIntro
            round={rounds[currentRound]}
            roundNumber={currentRound + 1}
            totalRounds={rounds.length}
            scores={scores}
            teams={teams}
            onNext={nextRound}
          />
        )}
        {gameState === 'playing' && (
          <QuizRound
            roundData={quizData[currentRound]}
            roundNumber={currentRound + 1}
            questionIndex={currentQuestion}
            teams={teams}
            scores={scores}
            onAnswer={handleAnswer}
            onNext={nextQuestion}
          />
        )}
        {gameState === 'finalRound' && (
          <FinalRound
            teams={teams}
            scores={scores}
            onBets={handleFinalBets}
            onAnswer={handleFinalAnswer}
            onFinish={finishGame}
          />
        )}
        {gameState === 'results' && (
          <ResultsScreen teams={teams} scores={scores} onRestart={resetGame} />
        )}
      </div>
    </div>
  )
}

export default App
