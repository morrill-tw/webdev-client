"use client";

import { useState } from "react";
import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const TODOS_API = `${HTTP_SERVER}/lab6/todos`;

type Todo = { _id: string; title: string; completed: boolean };

export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const findAll = async () => {
    try {
      const { data } = await axios.get(TODOS_API);
      setTodos(data);
      setError("");
    } catch {
      setError("unable to reach server");
    }
  };

  const findCompleted = async () => {
    try {
      const { data } = await axios.get(TODOS_API, {
        params: { completed: true },
      });
      setTodos(data);
      setError("");
    } catch {
      setError("unable to reach server");
    }
  };

  const createTodo = async () => {
    if (!title.trim()) return;
    try {
      const { data } = await axios.post(TODOS_API, { title });
      setTodos([...todos, data]);
      setTitle("");
      setError("");
    } catch {
      setError("unable to create todo");
    }
  };

  const toggleCompleted = async (todo: Todo) => {
    try {
      const { data } = await axios.put(`${TODOS_API}/${todo._id}`, {
        completed: !todo.completed,
      });
      setTodos(todos.map((t) => (t._id === todo._id ? data : t)));
      setError("");
    } catch {
      setError("unable to update todo");
    }
  };

  return (
    <div id="wd-lab6-todos">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <div className="mb-2 flex gap-2">
        <button
          id="wd-find-all-todos"
          type="button"
          onClick={() => void findAll()}
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        >
          Find all
        </button>
        <button
          id="wd-find-completed-todos"
          type="button"
          onClick={() => void findCompleted()}
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        >
          Find completed
        </button>
        <button
          id="wd-create-todo"
          type="button"
          onClick={() => void createTodo()}
          className="rounded bg-green-600 px-3 py-1.5 text-sm text-white"
        >
          Create
        </button>
      </div>
      <input
        id="wd-new-todo-title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") void createTodo();
        }}
        placeholder="New todo"
        className="mb-2 w-full max-w-sm rounded border border-neutral-300 px-2 py-1"
      />
      {error && <p className="text-red-600">{error}</p>}
      <ul id="wd-todo-list" className="list-none p-0">
        {todos.map((todo) => (
          <li key={todo._id}>
            <label>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => void toggleCompleted(todo)}
                className="me-2"
              />
              <span className={todo.completed ? "line-through" : ""}>
                {todo.title}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
