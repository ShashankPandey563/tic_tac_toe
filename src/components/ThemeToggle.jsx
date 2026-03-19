import { motion } from 'framer-motion'

export default function ThemeToggle({ theme, toggleTheme }) {
  return (
    <motion.button
      className="theme-toggle"
      onClick={toggleTheme}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.96 }}
    >
      {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
    </motion.button>
  )
}