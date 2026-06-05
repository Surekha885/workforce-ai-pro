import React, { useEffect, useState } from "react";
import { recommendationsApi } from "../../api";
import RecommendationCard from "../../components/RecommendationCard";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const OptimizationTips = () => {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    recommendationsApi.getRecommendations().then((res) => {
      setTips(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading optimization tips..." />;
  if (tips.length === 0) return <EmptyState message="No optimization tips available." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Optimization Tips</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tips.map((t, i) => (
          <RecommendationCard key={i} title={t.title} description={t.description} />
        ))}
      </div>
    </div>
  );
};

export default OptimizationTips;
