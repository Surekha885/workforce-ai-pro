import React, { useEffect, useState } from "react";
import { workflowApi } from "../../api";
import WorkflowTracker from "../../components/WorkflowTracker";
import LoadingState from "../../components/LoadingState";

const WorkflowTracking = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    workflowApi.getWorkflows().then((res) => {
      setTasks(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Tracking workflows..." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Workflow Tracking</h2>
      <WorkflowTracker tasks={tasks} />
    </div>
  );
};

export default WorkflowTracking;
