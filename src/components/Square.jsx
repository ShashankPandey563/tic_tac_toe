import { motion, AnimatePresence } from 'framer-motion'

export default function Square({
  value,
  onClick,
  isWinningSquare,
  disabled,
}) {
  return (
    <motion.button
      className={`square ${isWinningSquare ? 'winning-square' : ''}`}
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { scale: value ? 1 : 1.04 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      animate={
        isWinningSquare
          ? {
              scale: [1, 1.06, 1],
              boxShadow: [
                '0 0 0 rgba(34,197,94,0)',
                '0 0 24px rgba(34,197,94,0.55)',
                '0 0 0 rgba(34,197,94,0)',
              ],
            }
          : {}
      }
      transition={
        isWinningSquare
          ? { duration: 0.9, repeat: Infinity }
          : { type: 'spring', stiffness: 260, damping: 18 }
      }
    >
      <AnimatePresence mode="wait">
        {value && (
          <motion.span
            key={value}
            className="square-value"
            initial={{ opacity: 0, scale: 0.35, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.35 }}
            transition={{ type: 'spring', stiffness: 260, damping: 16 }}
          >
            {value}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}