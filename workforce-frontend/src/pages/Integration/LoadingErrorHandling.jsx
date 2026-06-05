import React, { useEffect, useState } from "react";
import { integrationApi } from "../../api";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const LoadingErrorHandling = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    integrationApi.getIntegrationLogs()
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to load integration data.");
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingState message="Loading integration data..." />;
  if (error) return <div className="text-red-600">{error}</div>;
  if (!data) return <EmptyState message="No integration data available." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Loading & Error Handling</h2>
      <pre className="bg-gray-100 p-4 rounded-md">{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default LoadingErrorHandling;
