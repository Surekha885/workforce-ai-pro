import React, { useEffect, useState } from "react";
import { optimizationApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const ApiPerformance = () => {
  const [apis, setApis] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    optimizationApi.getOptimizationLogs().then((res) => {
      setApis(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading API performance data..." />;
  if (apis.length === 0) return <EmptyState message="No API performance records found." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">API Performance</h2>
      <TableAdvanced columns={["endpoint", "responseTime", "status", "optimizationApplied"]} data={apis} />
    </div>
  );
};

export default ApiPerformance;
