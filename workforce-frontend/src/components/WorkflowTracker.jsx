import React from "react";

const WorkflowTracker = ({ tasks }) => (
  <div className="card">
    <h3 className="text-lg font-semibold mb-3">Workflow Tracker</h3>
    <ul className="space-y-2">
      {tasks.map((task) => (
        <li
          key={task.id}
          className={`flex justify-between items-center p-2 rounded-md ${
            task.status === "Completed"
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          <span>{task.name}</span>
          <span className="text-sm">{task.status}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default WorkflowTracker;
