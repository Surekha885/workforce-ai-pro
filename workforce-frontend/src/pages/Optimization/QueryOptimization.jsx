import React, { useEffect, useState } from "react";
import { optimizationApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const QueryOptimization = () => {
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    optimizationApi.getOptimizationLogs().then((res) => {
      setQueries(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading query optimization logs..." />;
  if (queries.length === 0) return <EmptyState message="No query optimization records found." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Query Optimization</h2>
      <TableAdvanced columns={["query", "executionTime", "optimizationApplied"]} data={queries} />
    </div>
  );
};

export default QueryOptimization;
