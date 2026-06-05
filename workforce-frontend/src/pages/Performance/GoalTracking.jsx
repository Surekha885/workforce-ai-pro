import React, { useEffect, useState } from "react";
import { performanceApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const GoalTracking = () => {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    performanceApi.getPerformanceReviews().then((res) => {
      setGoals(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading goals..." />;
  if (goals.length === 0) return <EmptyState message="No goals available." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Goal Tracking</h2>
      <TableAdvanced
        columns={["employeeId", "name", "goal", "progress", "deadline"]}
        data={goals}
      />
    </div>
  );
};

export default GoalTracking;
