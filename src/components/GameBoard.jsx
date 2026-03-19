import { motion, AnimatePresence } from 'framer-motion'
import Square from './Square'
import ScoreBoard from './ScoreBoard'
import ThemeToggle from './ThemeToggle'
import SoundToggle from './SoundToggle'

export default function GameBoard({
  board,
  status,
  onSquareClick,
  onRestart,
  onBackToMenu,
  winningLine,
  scores,
  onResetScores,
  theme,
  toggleTheme,
  isSoundEnabled,
  toggleSound,
  isBoardLocked,
}) {
  return (
    <motion.div
      className="game-board-wrapper"
      initial={{ opacity: 0, y: 20, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.32 }}
    >
      <div className="top-controls">
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        <SoundToggle
          isSoundEnabled={isSoundEnabled}
          toggleSound={toggleSound}
        />
      </div>

      <ScoreBoard scores={scores} onResetScores={onResetScores} />

      <AnimatePresence mode="wait">
        <motion.p
          key={status}
          className="status"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          {status}
        </motion.p>
      </AnimatePresence>

      <motion.div
        className="board"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.035 },
          },
        }}
      >
        {board.map((value, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, scale: 0.88 },
              visible: {
                opacity: 1,
                scale: 1,
                transition: { type: 'spring', stiffness: 220, damping: 16 },
              },
            }}
          >
            <Square
              value={value}
              onClick={() => onSquareClick(index)}
              isWinningSquare={winningLine.includes(index)}
              disabled={Boolean(value) || isBoardLocked}
            />
          </motion.div>
        ))}
      </motion.div>

      <div className="actions">
        <motion.button
          className="action-btn"
          onClick={onRestart}
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          Restart
        </motion.button>

        <motion.button
          className="action-btn secondary"
          onClick={onBackToMenu}
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          Back to Menu
        </motion.button>
      </div>
    </motion.div>
  )
}