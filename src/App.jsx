import { useState } from "react";
import "./App.css";

function App() {
  const [todo, setTodo] = useState("");
  const [todoList, setTodoList] = useState([]);

  const handleAdd = () => {
    if (!todo.trim()) return;
    const todoTask = { name: todo, time: time, id: crypto.randomUUID() };
    setTodoList((prev) => [...prev, todoTask]);
    setTodo("");
  };

  const handleRemove = (id) => {
    const afterRemove = todoList.filter((todo) => todo.id !== id);
    setTodoList(afterRemove);
  };

  const time = new Date().toDateString();

  return (
    <div className="App">
      <h2>Tasks</h2>
      <p> {time}</p>
      <div className="input-container">
        <input
          type="text"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          name="todo"
          id="todo"
          placeholder="Try typing something..."
        />
        <button onClick={handleAdd}>Add</button>
      </div>
      <div className="list-container">
        {todoList.map((todo) => {
          return (
            <button
              onClick={() => handleRemove(todo.id)}
              key={todo.id}
              className="todo-item"
            >
              <span className="todo-name">{todo.name}</span>
              <span className="todo-time">{todo.time}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default App;
