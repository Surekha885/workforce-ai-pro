import React, { useEffect, useState } from "react";
import { stabilityApi } from "../../api";
import StabilityGraph from "../../components/StabilityGraph";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const GrowthPrediction = () => {
  const [growthData, setGrowthData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    stabilityApi.getStabilityData().then((res) => {
      setGrowthData(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading workforce growth predictions..." />;
  if (growthData.length === 0) return <EmptyState message="No growth prediction data available." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Workforce Growth Prediction</h2>
      <StabilityGraph data={growthData} />
    </div>
  );
};

export default GrowthPrediction;
