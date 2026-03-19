import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import GameMenu from './components/GameMenu'
import GameBoard from './components/GameBoard'
import { calculateWinner, isBoardFull } from './utils/gameUtils'
import { getAIMove } from './utils/ai'
import { playSound } from './utils/sound'
import { loadFromStorage, saveToStorage } from './utils/storage'

const STORAGE_KEYS = {
  theme: 'ttt_theme',
  scores: 'ttt_scores',
  sound: 'ttt_sound',
}

const defaultScores = {
  X: 0,
  O: 0,
  draws: 0,
}

export default function App() {
  const [gameMode, setGameMode] = useState(null)
  const [difficulty, setDifficulty] = useState('hard')
  const [board, setBoard] = useState(Array(9).fill(null))
  const [currentPlayer, setCurrentPlayer] = useState('X')
  const [winner, setWinner] = useState(null)
  const [winningLine, setWinningLine] = useState([])
  const [isDraw, setIsDraw] = useState(false)
  const [theme, setTheme] = useState(() =>
    loadFromStorage(STORAGE_KEYS.theme, 'dark')
  )
  const [scores, setScores] = useState(() =>
    loadFromStorage(STORAGE_KEYS.scores, defaultScores)
  )
  const [isSoundEnabled, setIsSoundEnabled] = useState(() =>
    loadFromStorage(STORAGE_KEYS.sound, true)
  )
  const [isAiThinking, setIsAiThinking] = useState(false)

  const aiTimeoutRef = useRef(null)

  const humanPlayer = 'X'
  const aiPlayer = 'O'

  const result = useMemo(() => calculateWinner(board), [board])
  const boardFull = useMemo(() => isBoardFull(board), [board])

  useEffect(() => {
    document.body.classList.remove('dark', 'light')
    document.body.classList.add(theme)
    saveToStorage(STORAGE_KEYS.theme, theme)
  }, [theme])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.scores, scores)
  }, [scores])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.sound, isSoundEnabled)
  }, [isSoundEnabled])

  useEffect(() => {
    if (result.winner) {
      if (!winner) {
        setWinner(result.winner)
        setWinningLine(result.line)
        setScores((prev) => ({
          ...prev,
          [result.winner]: prev[result.winner] + 1,
        }))
        playSound('win', isSoundEnabled)
      }
      setIsAiThinking(false)
      return
    }

    if (boardFull) {
      if (!isDraw) {
        setIsDraw(true)
        setScores((prev) => ({
          ...prev,
          draws: prev.draws + 1,
        }))
        playSound('draw', isSoundEnabled)
      }
      setIsAiThinking(false)
      return
    }

    if (winner || isDraw) return

    if (gameMode === 'ai' && currentPlayer === aiPlayer) {
      setIsAiThinking(true)

      aiTimeoutRef.current = window.setTimeout(() => {
        setBoard((prevBoard) => {
          const latestResult = calculateWinner(prevBoard)
          if (latestResult.winner || isBoardFull(prevBoard)) {
            setIsAiThinking(false)
            return prevBoard
          }

          const move = getAIMove(prevBoard, difficulty, aiPlayer, humanPlayer)

          if (move === null || prevBoard[move] !== null) {
            setIsAiThinking(false)
            return prevBoard
          }

          const updatedBoard = [...prevBoard]
          updatedBoard[move] = aiPlayer
          playSound('click', isSoundEnabled)
          return updatedBoard
        })

        setCurrentPlayer(humanPlayer)
        setIsAiThinking(false)
      }, 500)
    } else {
      setIsAiThinking(false)
    }

    return () => {
      if (aiTimeoutRef.current) {
        clearTimeout(aiTimeoutRef.current)
      }
    }
  }, [
    board,
    result,
    boardFull,
    winner,
    isDraw,
    gameMode,
    currentPlayer,
    difficulty,
    isSoundEnabled,
  ])

  function handleSquareClick(index) {
    if (board[index] || winner || isDraw || isAiThinking) return
    if (gameMode === 'ai' && currentPlayer !== humanPlayer) return

    const updatedBoard = [...board]
    updatedBoard[index] = currentPlayer
    setBoard(updatedBoard)
    playSound('click', isSoundEnabled)

    if (gameMode === 'pvp') {
      setCurrentPlayer((prev) => (prev === 'X' ? 'O' : 'X'))
    } else {
      setCurrentPlayer(aiPlayer)
    }
  }

  function clearAiTimer() {
    if (aiTimeoutRef.current) {
      clearTimeout(aiTimeoutRef.current)
      aiTimeoutRef.current = null
    }
  }

  function restartGame() {
    clearAiTimer()
    setBoard(Array(9).fill(null))
    setCurrentPlayer('X')
    setWinner(null)
    setWinningLine([])
    setIsDraw(false)
    setIsAiThinking(false)
  }

  function goToMenu() {
    restartGame()
    setGameMode(null)
  }

  function startGame(mode) {
    restartGame()
    setGameMode(mode)
  }

  function toggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  function toggleSound() {
    setIsSoundEnabled((prev) => !prev)
  }

  function resetScores() {
    setScores(defaultScores)
  }

  let status = `Current Turn: ${currentPlayer}`

  if (winner) {
    status = `Winner: ${winner}`
  } else if (isDraw) {
    status = 'It’s a Draw!'
  } else if (gameMode === 'ai' && isAiThinking) {
    status = `AI is thinking... (${difficulty.toUpperCase()})`
  }

  const isBoardLocked = winner || isDraw || isAiThinking

  return (
    <div className="app">
      <motion.div
        className="container"
        initial={{ opacity: 0, scale: 0.97, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <motion.h1
          className="title"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42 }}
        >
          Advanced Tic Tac Toe
        </motion.h1>

        <AnimatePresence mode="wait">
          {!gameMode ? (
            <motion.div
              key="menu"
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 18 }}
              transition={{ duration: 0.28 }}
            >
              <GameMenu
                onSelectMode={startGame}
                difficulty={difficulty}
                setDifficulty={setDifficulty}
              />
            </motion.div>
          ) : (
            <motion.div
              key="board"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.28 }}
            >
              <GameBoard
                board={board}
                status={status}
                onSquareClick={handleSquareClick}
                onRestart={restartGame}
                onBackToMenu={goToMenu}
                winningLine={winningLine}
                scores={scores}
                onResetScores={resetScores}
                theme={theme}
                toggleTheme={toggleTheme}
                isSoundEnabled={isSoundEnabled}
                toggleSound={toggleSound}
                isBoardLocked={isBoardLocked}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}