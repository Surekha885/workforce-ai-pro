import React, { useEffect, useState } from "react";
import { auditLogsApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const ChangeMonitoring = () => {
  const [changes, setChanges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    auditLogsApi.getAuditLogs().then((res) => {
      setChanges(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Monitoring changes..." />;
  if (changes.length === 0) return <EmptyState message="No changes detected." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Change Monitoring</h2>
      <TableAdvanced
        columns={["entity", "change", "user", "timestamp"]}
        data={changes}
      />
    </div>
  );
};

export default ChangeMonitoring;
