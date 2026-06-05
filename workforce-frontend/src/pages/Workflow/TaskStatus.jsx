import React, { useEffect, useState } from "react";
import { workflowApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const TaskStatus = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    workflowApi.getWorkflows().then((res) => {
      setTasks(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading task status..." />;
  if (tasks.length === 0) return <EmptyState message="No tasks available." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Employee Task Status</h2>
      <TableAdvanced
        columns={["task", "assignedTo", "status", "dueDate"]}
        data={tasks}
      />
    </div>
  );
};

export default TaskStatus;
