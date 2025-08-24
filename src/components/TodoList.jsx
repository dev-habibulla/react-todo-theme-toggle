import { useState } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import './TodoList.css'

function TodoList() {
  const [tasks, setTasks] = useState([])
  const [inputValue, setInputValue] = useState('')
  
  const { theme } = useTheme()

  const addTask = () => {
    if (inputValue.trim() !== '') {
      const newTask = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false
      }
      setTasks([...tasks, newTask])
      setInputValue('')
    }
  }

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId))
  }

  const toggleTask = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed }
        : task
    ))
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask()
    }
  }

  return (
    <div className={`todo-container ${theme}`}>
      <div className="todo-header">
        <h1>My Todo List</h1>
        <p>Stay organized and productive!</p>
      </div>

      <div className="input-section">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter a new task..."
          className="task-input"
        />
        <button onClick={addTask} className="add-button">
          Add Task
        </button>
      </div>

      <div className="tasks-section">
        {tasks.length === 0 ? (
          <div className="empty-state">
            <p>No tasks yet!</p>
            <p>Add your first task above to get started.</p>
          </div>
        ) : (
          <div className="tasks-list">
            {tasks.map(task => (
              <div 
                key={task.id} 
                className={`task-item ${task.completed ? 'completed' : ''}`}
              >
                <div className="task-content">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="task-checkbox"
                  />
                  <span className="task-text">{task.text}</span>
                </div>
                <button 
                  onClick={() => deleteTask(task.id)}
                  className="delete-button"
                  title="Delete task"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {tasks.length > 0 && (
        <div className="task-count">
          <p>
            {tasks.filter(task => task.completed).length} of {tasks.length} tasks completed
          </p>
        </div>
      )}
    </div>
  )
}

export default TodoList
