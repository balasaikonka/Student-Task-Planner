import React, { useState } from "react";

function Tasks({ tasks, setTasks }) {

  const [taskInput, setTaskInput] = useState("");

  const addTask = (e) => {

    e.preventDefault();

    const trimmedTask = taskInput.trim();

    if (trimmedTask === "") return;

    // Prevent duplicate tasks
    if (tasks.some(task => task.text === trimmedTask)) {
      alert("Task already exists!");
      return;
    }

    const newTask = {
      id: Date.now(),
      text: trimmedTask,
      done: false
    };

    setTasks([...tasks, newTask]);
    setTaskInput("");

  };

  const markDone = (id) => {

    const updatedTasks = tasks.map(task =>
      task.id === id ? { ...task, done: true } : task
    );

    setTasks(updatedTasks);

  };

  const pendingTasks = tasks.filter(task => !task.done);

  return (
    <div className="card">

      <h2>Add Study Task</h2>

      {/* FORM */}
      <form onSubmit={addTask}>

        <input
          type="text"
          placeholder="Enter task"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
        />

        <button type="submit">Add</button>

      </form>

      <h3>Pending Tasks</h3>

      {/* CONDITIONAL RENDERING */}
      {pendingTasks.length === 0 ? (

        <p>No pending tasks</p>

      ) : (

        <ul>

          {/* LIST & KEY */}
          {pendingTasks.map(task => (

            <li key={task.id}>

              {task.text}

              <button onClick={() => markDone(task.id)}>
                Done
              </button>

            </li>

          ))}

        </ul>

      )}

    </div>
  );
}

export default Tasks;