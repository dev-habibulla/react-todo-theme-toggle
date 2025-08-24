import { ThemeProvider, useTheme } from './contexts/ThemeContext'
import TodoList from './components/TodoList'
import ThemeToggle from './components/ThemeToggle'
import './App.css'

function AppContent() {
  const { theme } = useTheme()
  
  return (
    <div className={`App ${theme}`}>
      <header className="app-header">
        <h1>Todo App - Module 4</h1>
        <p>Simple To-Do List with Theme Toggle</p>
        <ThemeToggle />
      </header>
      <main>
        <TodoList />
      </main>
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

export default App
