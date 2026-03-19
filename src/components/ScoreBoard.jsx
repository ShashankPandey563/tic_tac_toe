import { motion } from 'framer-motion'

export default function ScoreBoard({ scores, onResetScores }) {
  const scoreItems = [
    { label: 'X', value: scores.X },
    { label: 'O', value: scores.O },
    { label: 'Draws', value: scores.draws },
  ]

  return (
    <div className="scoreboard-wrap">
      <motion.div
        className="scoreboard"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.08 },
          },
        }}
      >
        {scoreItems.map((item) => (
          <motion.div
            key={item.label}
            className="score-card"
            variants={{
              hidden: { opacity: 0, y: 12, scale: 0.96 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.25 },
              },
            }}
            whileHover={{ y: -2, scale: 1.02 }}
          >
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </motion.div>
        ))}
      </motion.div>

      <button className="mini-btn" onClick={onResetScores}>
        Reset Scores
      </button>
    </div>
  )
}