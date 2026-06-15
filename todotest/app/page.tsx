"use client";

import axios from "axios";
import { useEffect, useState } from "react";

type TodoType = {
  id: string;
  title: string;
  isDone: boolean;
};

export default function Home() {
  const [todos, setTodos] = useState<TodoType[]>([]);
  const [value, setValue] = useState("");

  const getTodos = async () => {
    const response = await axios.get("http://localhost:3000/todos");

    console.log("RESPONSE", response);

    setTodos(response.data.todos);
  };

  useEffect(() => {
    getTodos();
  }, []);

  const onChange = (e: any) => {
    const { value } = e.target;
    setValue(value);
  };

  const addTodo = async () => {
    const response = await axios.post("http://localhost:3000/todo", {
      id: Date.now().toString(),
      title: value,
    });

    console.log("RESPONSE", response);
    getTodos();
    setValue("");
  };
  const onChangeDelete = async (id: any) => {
    await axios.delete(`http://localhost:3000/todo/${id}`);
    getTodos();
  };

  return (
    <div className="flex items-center justify-center h-auto">
      <div className="flex flex-col gap-4 flex-1 items-center rounded-md justify-center bg-zinc-50 font-sans dark:bg-black">
        <div className="flex gap-4">
          <input
            value={value}
            onChange={onChange}
            className="bg-mist-100 text-black text-2xl"
            type="text"
          />
          <button
            onClick={addTodo}
            className="bg-blue-600 rounded-md text-white px-4 py-2"
          >
            Add
          </button>
        </div>

        <div className="flex flex-col gap-2">
          {todos.map((todo) => {
            return (
              <div
                className="w-[300px] flex justify-between px-4 py-2 gap-2  bg-mist-700 rounded-sm"
                key={todo.id}
              >
                {todo.title}
                <button
                  onClick={() => {
                    onChangeDelete(todo.id);
                  }}
                  className="bg-red-600 rounded-md text-white px-4 py-2"
                >
                  delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
