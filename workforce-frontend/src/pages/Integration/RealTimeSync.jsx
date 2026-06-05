import React, { useEffect, useState } from "react";
import { integrationApi } from "../../api";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";
import TableAdvanced from "../../components/TableAdvanced";

const RealTimeSync = () => {
  const [syncData, setSyncData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    integrationApi.getIntegrationLogs().then((res) => {
      setSyncData(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Synchronizing data in real-time..." />;
  if (syncData.length === 0) return <EmptyState message="No synchronization records found." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Real-Time Synchronization</h2>
      <TableAdvanced
        columns={["system", "status", "message", "timestamp"]}
        data={syncData}
      />
    </div>
  );
};

export default RealTimeSync;
