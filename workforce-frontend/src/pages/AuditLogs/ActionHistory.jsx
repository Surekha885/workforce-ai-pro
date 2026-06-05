import React, { useEffect, useState } from "react";
import { auditLogsApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const ActionHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    auditLogsApi.getAuditLogs().then((res) => {
      setHistory(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading action history..." />;
  if (history.length === 0) return <EmptyState message="No actions recorded." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Action History</h2>
      <TableAdvanced columns={["user", "action", "details", "timestamp"]} data={history} />
    </div>
  );
};

export default ActionHistory;
