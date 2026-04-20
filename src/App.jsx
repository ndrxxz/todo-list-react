import React, { useEffect, useState } from "react";
import {
  RiCheckboxBlankCircleLine,
  RiCheckboxCircleFill,
  RiDeleteBin6Line,
  RiEdit2Line,
  RiSearchLine,
} from "react-icons/ri";

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");

  const addTask = (e) => {
    e.preventDefault();

    if (input.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setInput("");
  };

  const checkToggle = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const updateTask = (id, newInput) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, text: newInput } : task)),
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const EmptyState = () => {
    return (
      <div className="flex flex-col items-center text-center gap-4">
        <img
          src="./no-content.png"
          alt="no task available"
          className="w-48 h-48"
        />
        <div>
          <h1 className="text-2xl font-bold">No Tasks Available</h1>
          <p className="text-gray-500 max-w-xs">
            Looks like you're all caught up! Create a new task to stay
            productive.
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
      <div className="bg-slate-800 p-6 rounded-xl w-100">
        <h1 className="text-2xl font-bold text-center mb-4">📝Todo List</h1>

        <form onSubmit={addTask}>
          <div className="flex justify-between items-center bg-slate-900 rounded-full pl-2.5 mb-5">
            <input
              value={input}
              type="text"
              className="flex-1 p-2.5 bg-transparent text-sm border-0 outline-0"
              onChange={(e) => setInput(e.target.value)}
              placeholder="Add new task..."
            />
            <button className="rounded-full px-3 py-2.5 text-sm min-h-2xl cursor-pointer">
              <RiSearchLine />
            </button>
          </div>
        </form>

        {tasks.length > 0 ? (
          <ul className="mt-3">
            {tasks.map((task) => (
              <li
                key={task.id}
                className="flex justify-between items-center p-1.5 text-md relative bg-transparent cursor-pointer"
              >
                <div
                  className={`flex items-center gap-2 ${task.completed ? "line-through" : "list-none"}`}
                  onClick={() => checkToggle(task.id)}
                >
                  {task.completed ? (
                    <RiCheckboxCircleFill className="text-xl" />
                  ) : (
                    <RiCheckboxBlankCircleLine className="text-xl" />
                  )}
                  {task.text}
                </div>
                <span className="flex items-center gap-3">
                  <RiEdit2Line
                    className="text-xl"
                    onClick={() => {
                      const newText = prompt("Edit task:");
                      if (newText) updateTask(task.id, newText);
                    }}
                  />
                  <RiDeleteBin6Line
                    className="text-xl"
                    onClick={() => deleteTask(task.id)}
                  />
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState />
        )}
      </div>
    </div>
  );
}

export default App;
