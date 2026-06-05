import React, { useEffect, useState } from "react";
import { integrationApi } from "../../api";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const GlobalState = () => {
  const [state, setState] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    integrationApi.getIntegrationLogs().then((res) => {
      setState(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading global state..." />;
  if (!state) return <EmptyState message="No global state data available." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Global State Management</h2>
      <pre className="bg-gray-100 p-4 rounded-md">{JSON.stringify(state, null, 2)}</pre>
    </div>
  );
};

export default GlobalState;
