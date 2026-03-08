import React from "react";

function Completed({ tasks }) {

  const completedTasks = tasks.filter(task => task.done);

  return (
    <div className="card">

      <h2>Completed Tasks</h2>

      {completedTasks.length === 0 ? (

        <p>No completed tasks yet</p>

      ) : (

        <ul>

          {completedTasks.map(task => (

            <li key={task.id}>
              {task.text} ✔
            </li>

          ))}

        </ul>

      )}

    </div>
  );
}

export default Completed;