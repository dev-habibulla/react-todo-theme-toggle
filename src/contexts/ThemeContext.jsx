import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light')

  // show message when theme changes
  useEffect(() => {
    if (theme === 'dark') {
      alert('Theme changed to Dark Mode')
      console.log('Theme changed to Dark Mode')
      document.body.className = 'dark'
    } else {
      alert('Theme changed to Light Mode')
      console.log('Theme changed to Light Mode')
      document.body.className = 'light'
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light')
  }

  const value = {
    theme,
    toggleTheme
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}
