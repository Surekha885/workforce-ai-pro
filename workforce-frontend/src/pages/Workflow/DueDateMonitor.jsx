import React, { useEffect, useState } from "react";
import { workflowApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const DueDateMonitor = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    workflowApi.getWorkflows().then((res) => {
      setTasks(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Monitoring due dates..." />;
  if (tasks.length === 0) return <EmptyState message="No due dates found." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Due Date Monitoring</h2>
      <TableAdvanced
        columns={["task", "assignedTo", "dueDate", "status"]}
        data={tasks}
      />
    </div>
  );
};

export default DueDateMonitor;
