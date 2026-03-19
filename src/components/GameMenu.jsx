import { motion } from 'framer-motion'

const containerVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 14, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.28 },
  },
}

export default function GameMenu({
  onSelectMode,
  difficulty,
  setDifficulty,
}) {
  return (
    <motion.div
      className="menu"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h2 variants={itemVariants}>Select Game Mode</motion.h2>

      <motion.div className="menu-buttons" variants={itemVariants}>
        <motion.button
          className="menu-btn"
          onClick={() => onSelectMode('ai')}
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          Player vs AI
        </motion.button>

        <motion.button
          className="menu-btn"
          onClick={() => onSelectMode('pvp')}
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          Player vs Player
        </motion.button>
      </motion.div>

      <motion.div className="difficulty-box" variants={itemVariants}>
        <label htmlFor="difficulty">AI Difficulty</label>
        <select
          id="difficulty"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </motion.div>
    </motion.div>
  )
}