import { useState } from "react";

function TodoList() {
  const [inputTodos, setInputTodos] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodos = () => {
    if (inputTodos.trim() === "") return;
    {
      setTodos([...todos, inputTodos.trim()]);
      setInputTodos("");
    }
  };

  const deleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  console.log(todos);
  return (
    <>
      <h1>To Do List</h1>
      <input
        type="text"
        name=""
        id=""
        placeholder="Tambah Aktifitas"
        onChange={(e) => setInputTodos(e.target.value)}
        value={inputTodos}
      />

      <button onClick={addTodos}>Tambah</button>

      <ul>
        {todos.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => deleteTodo(index)}>Hapus</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default TodoList;