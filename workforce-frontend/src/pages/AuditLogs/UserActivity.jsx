import React, { useEffect, useState } from "react";
import { auditLogsApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const UserActivity = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    auditLogsApi.getAuditLogs().then((res) => {
      setLogs(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading user activity..." />;
  if (logs.length === 0) return <EmptyState message="No user activity found." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">User Activity Logs</h2>
      <TableAdvanced columns={["user", "action", "timestamp"]} data={logs} />
    </div>
  );
};

export default UserActivity;
