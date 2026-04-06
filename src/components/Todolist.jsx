import { useState } from "react";
function Todolist(){
    const [inputtodos, setInputTodos] = useState([""]);
    const [todos, setTodos] = useState([]);

    const adadTodos = () => {
        if (inputtodos.trim() === "") {
            return;
        }
        setTodos([...todos, inputtodos]);
        setInputTodos("");
    };

    return (
        <>
            <h1>Todo list</h1>
            <input type="text" placeholder="Tambah Aktifitas" onChange={(e) => setInputTodos(e.target.value)} value={inputtodos} />

            <button onClick={adadTodos}>Tambah</button>

            <ul>
                {todos.map((todo, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </>
    )
}