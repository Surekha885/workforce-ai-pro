import React, { useEffect, useState } from "react";
import { recommendationsApi } from "../../api";
import RecommendationCard from "../../components/RecommendationCard";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const TeamInsights = () => {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    recommendationsApi.getRecommendations().then((res) => {
      setInsights(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading team insights..." />;
  if (insights.length === 0) return <EmptyState message="No team insights available." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Team Insights</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((i, idx) => (
          <RecommendationCard key={idx} title={i.title} description={i.description} />
        ))}
      </div>
    </div>
  );
};

export default TeamInsights;
