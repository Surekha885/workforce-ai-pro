import React, { useEffect, useState } from "react";
import { optimizationApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const DatabaseOptimization = () => {
  const [dbLogs, setDbLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    optimizationApi.getOptimizationLogs().then((res) => {
      setDbLogs(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading database optimization logs..." />;
  if (dbLogs.length === 0) return <EmptyState message="No database optimization records found." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Database Optimization</h2>
      <TableAdvanced columns={["query", "executionPlan", "optimizationApplied"]} data={dbLogs} />
    </div>
  );
};

export default DatabaseOptimization;
