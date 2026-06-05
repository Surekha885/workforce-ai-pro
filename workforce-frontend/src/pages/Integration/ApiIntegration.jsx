import React, { useEffect, useState } from "react";
import { integrationApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const ApiIntegration = () => {
  const [integrations, setIntegrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    integrationApi.getIntegrationLogs().then((res) => {
      setIntegrations(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading API integration logs..." />;
  if (integrations.length === 0) return <EmptyState message="No API integration records found." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">API Integration</h2>
      <TableAdvanced columns={["service", "endpoint", "status", "remarks"]} data={integrations} />
    </div>
  );
};

export default ApiIntegration;
