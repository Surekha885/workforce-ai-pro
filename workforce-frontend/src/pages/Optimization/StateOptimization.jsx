import React, { useEffect, useState } from "react";
import { optimizationApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const StateOptimization = () => {
  const [states, setStates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    optimizationApi.getOptimizationLogs().then((res) => {
      setStates(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading state optimization logs..." />;
  if (states.length === 0) return <EmptyState message="No state optimization records found." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">State Optimization</h2>
      <TableAdvanced columns={["component", "stateKey", "optimizationApplied"]} data={states} />
    </div>
  );
};

export default StateOptimization;
