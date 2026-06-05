import React, { useEffect, useState } from "react";
import { stabilityApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const RetentionForecast = () => {
  const [retention, setRetention] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    stabilityApi.getStabilityData().then((res) => {
      setRetention(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading retention forecasts..." />;
  if (retention.length === 0) return <EmptyState message="No retention forecast data available." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Employee Retention Forecast</h2>
      <TableAdvanced columns={["department", "retentionProbability", "timePeriod"]} data={retention} />
    </div>
  );
};

export default RetentionForecast;
