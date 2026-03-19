import { motion } from 'framer-motion'

export default function SoundToggle({ isSoundEnabled, toggleSound }) {
  return (
    <motion.button
      className="sound-toggle"
      onClick={toggleSound}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.96 }}
    >
      {isSoundEnabled ? 'Sound: On' : 'Sound: Off'}
    </motion.button>
  )
}