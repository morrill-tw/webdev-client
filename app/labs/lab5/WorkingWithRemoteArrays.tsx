"use client";
import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function WorkingWithRemoteArrays() {
  const API = `${HTTP_SERVER}/lab5/todos`;
  const [todo, setTodo] = useState({
    id: "1",
    title: "",
    completed: false,
    description: "",
  });
  return (
    <div>
      <h4>Retrieving Arrays</h4>
      <a
        id="wd-retrieve-todos"
        href={API}
        className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-white"
      >
        Get Todos
      </a>
      <h4>Retrieving an Item from an Array by ID</h4>
      <a
        id="wd-retrieve-todo-by-id"
        href={`${API}/${todo.id}`}
        className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-white"
      >
        Get Todo by ID
      </a>
      <input
        id="wd-todo-id"
        value={todo.id}
        className="rounded-lg border border-gray-400 px-3 py-2"
        onChange={(e) => setTodo({ ...todo, id: e.target.value })}
      />
      <h4>Filtering Array Items</h4>
      <a
        id="wd-retrieve-completed-todos"
        href={`${API}?completed=true`}
        className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-white"
      >
        Get Completed Todos
      </a>
      <h4>Creating new Items in an Array</h4>
      <a
        id="wd-create-todo"
        href={`${API}/create`}
        className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-white"
      >
        Create Todo
      </a>
      <h4>Removing from an Array</h4>
      <a
        id="wd-remove-todo"
        href={`${API}/${todo.id}/delete`}
        className="inline-block rounded-lg bg-red-600 px-4 py-2 text-white"
      >
        Remove Todo with ID = {todo.id}
      </a>
      <input
        id="wd-remove-todo-id"
        value={todo.id}
        className="rounded-lg border border-gray-400 px-3 py-2"
        onChange={(e) => setTodo({ ...todo, id: e.target.value })}
      />
      <h4>Updating an Item in an Array</h4>
      <a
        href={`${API}/${todo.id}/title/${todo.title}`}
        className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-white"
        id="wd-update-todo-title"
      >
        Update Todo
      </a>
      <input
        value={todo.id}
        className="rounded-lg border border-gray-400 px-3 py-2"
        onChange={(e) => setTodo({ ...todo, id: e.target.value })}
      />
      <input
        value={todo.title}
        className="rounded-lg border border-gray-400 px-3 py-2"
        onChange={(e) => setTodo({ ...todo, title: e.target.value })}
      />
      <br />
      <a
        href={`${API}/${todo.id}/completed/${todo.completed}`}
        className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-white"
        id="wd-complete-todo"
      >
        Complete Todo
      </a>
      <input
        value={todo.id}
        className="rounded-lg border border-gray-400 px-3 py-2"
        onChange={(e) => setTodo({ ...todo, id: e.target.value })}
      />
      <input
        type="checkbox"
        checked={todo.completed}
        className="rounded-lg border border-gray-400 px-3 py-2"
        onChange={(e) => setTodo({ ...todo, completed: e.target.checked })}
      />
      <br />
      <a
        href={`${API}/${todo.id}/description/${todo.description}`}
        className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-white"
        id="wd-update-todo-description"
      >
        Describe Todo
      </a>
      <input
        value={todo.id}
        className="rounded-lg border border-gray-400 px-3 py-2"
        onChange={(e) => setTodo({ ...todo, id: e.target.value })}
      />
      <input
        value={todo.description}
        className="rounded-lg border border-gray-400 px-3 py-2"
        onChange={(e) => setTodo({ ...todo, description: e.target.value })}
      />
    </div>
  );
}
