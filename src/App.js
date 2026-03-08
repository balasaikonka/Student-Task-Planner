import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./Home";
import Tasks from "./Tasks";
import Completed from "./Completed";

function App() {

  const [tasks, setTasks] = useState([]);

  // Load tasks from localStorage
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) setTasks(savedTasks);
  }, []);

  // Save tasks whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <BrowserRouter>

      <div className="container">

        <h1>Student Task Planner</h1>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/tasks">Tasks</Link>
          <Link to="/completed">Completed</Link>
        </nav>

        <Routes>

          <Route path="/" element={<Home />} />

          <Route
            path="/tasks"
            element={<Tasks tasks={tasks} setTasks={setTasks} />}
          />

          <Route
            path="/completed"
            element={<Completed tasks={tasks} />}
          />

        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;