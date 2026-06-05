import React, { useEffect, useState } from "react";
import { auditLogsApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const SystemAudit = () => {
  const [audits, setAudits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    auditLogsApi.getAuditLogs().then((res) => {
      setAudits(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading system audits..." />;
  if (audits.length === 0) return <EmptyState message="No system audits found." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">System Audit Tracking</h2>
      <TableAdvanced columns={["event", "status", "timestamp"]} data={audits} />
    </div>
  );
};

export default SystemAudit;
