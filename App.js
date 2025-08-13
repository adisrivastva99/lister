import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('todos');
    if (saved) {
      setTodos(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const handleAdd = () => {
    if (inputValue.trim()) {
      const newTodo = {
        id: Date.now(),
        text: inputValue,
        done: false
      };
      setTodos([...todos, newTodo]);
      setInputValue('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? {...todo, done: !todo.done} : todo
    ));
  };

  const removeTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  const remaining = todos.filter(todo => !todo.done).length;

  return (
    <div className="App">
      <h1>My ToDo List</h1>
      
      <div className="input-area">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="What needs to be done?"
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <div className="todo-list">
        {todos.length === 0 ? (
          <p className="empty-message">No tasks yet. Start by adding one above!</p>
        ) : (
          todos.map(todo => (
            <div key={todo.id} className={`todo ${todo.done ? 'done' : ''}`}>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
              />
              <span className="text">{todo.text}</span>
              <button 
                className="delete-btn"
                onClick={() => removeTodo(todo.id)}
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>

      {todos.length > 0 && (
        <div className="footer">
          <span>{remaining} item{remaining !== 1 ? 's' : ''} left</span>
        </div>
      )}
    </div>
  );
}

export default App; 