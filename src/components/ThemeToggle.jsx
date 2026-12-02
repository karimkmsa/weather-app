import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className="rounded-full bg-gray-200 px-4 py-2 text-sm font-medium
                 hover:bg-gray-300 dark:bg-gray-700 dark:text-white
                 dark:hover:bg-gray-600"
    >
      {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
    </button>
  )
}