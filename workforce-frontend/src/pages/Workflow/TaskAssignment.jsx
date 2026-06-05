import React, { useState } from "react";
import { workflowApi } from "../../api";
import WorkflowTracker from "../../components/WorkflowTracker";

const TaskAssignment = () => {
  const [tasks, setTasks] = useState([]);

  const assignTask = async () => {
    const res = await workflowApi.createWorkflow({
      name: "New Task",
      status: "Pending",
    });
    setTasks([...tasks, res.data]);
  };

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Task Assignment</h2>
      <button onClick={assignTask} className="btn-primary">
        Assign Task
      </button>
      <WorkflowTracker tasks={tasks} />
    </div>
  );
};

export default TaskAssignment;
