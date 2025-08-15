import React, { useState } from "react";
import TodoItem from "./TodoItem";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState("#FF6B6B");

  const colorOptions = ["#FF6B6B", "#6BCB77", "#4D96FF", "#FFD93D", "#9B5DE5"];

  const [error, setError] = useState(false);

  const addTodo = () => {
    if (title.trim() === "" || description.trim() === "") {
      setError(true);
      return;
    }
    setError(false);
  
    const now = new Date();
    setTodos([...todos, { id: Date.now(), title, description, time: now.toLocaleString(), color }]);
    setTitle("");
    setDescription("");
    setColor("#FF6B6B");
  };
  
  const removeTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="App">
      <h1>To-Do List</h1>
      <div className="input-container">
      <input
  type="text"
  value={title}
  onChange={(e) => setTitle(e.target.value)}
  placeholder="Task Title"
  style={{ borderColor: error && title.trim() === "" ? "red" : "#ccc" }}
/>

<input
  type="text"
  value={description}
  onChange={(e) => setDescription(e.target.value)}
  placeholder="Task Description"
  style={{ borderColor: error && description.trim() === "" ? "red" : "#ccc" }}
/>

        <div className="color-picker">
          {colorOptions.map((c) => (
            <span
              key={c}
              className={`color-circle ${color === c ? "selected" : ""}`}
              style={{ backgroundColor: c }}
              onClick={() => setColor(c)}
            ></span>
          ))}
        </div>
        <button onClick={addTodo}>Add</button>
      </div>

      <TransitionGroup className="todo-list">
        {todos.map((todo) => (
          <CSSTransition key={todo.id} timeout={300} classNames="fade">
            <TodoItem todo={todo} removeTodo={removeTodo} />
          </CSSTransition>
        ))}
      </TransitionGroup>
    </div>
  );
}

export default App;
