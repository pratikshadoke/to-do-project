import React from "react";
function getContrastYIQ(hexcolor){
  hexcolor = hexcolor.replace("#", "");
  const r = parseInt(hexcolor.substr(0,2),16);
  const g = parseInt(hexcolor.substr(2,2),16);
  const b = parseInt(hexcolor.substr(4,2),16);
  const yiq = ((r*299)+(g*587)+(b*114))/1000;
  return (yiq >= 128) ? 'black' : 'white';
}

function TodoItem({ todo, removeTodo }) {
  return (
    <div className="todo-item" style={{ backgroundColor: todo.color }}>
      <div>
      <strong>{todo.title}</strong>
        <p>{todo.description}</p>
        <div className="timestamp" style={{color: getContrastYIQ(todo.color)}}>
  {todo.time}
</div>
      </div>
      <button onClick={() => removeTodo(todo.id)}>❌</button>
    </div>
  );
}

export default TodoItem;
