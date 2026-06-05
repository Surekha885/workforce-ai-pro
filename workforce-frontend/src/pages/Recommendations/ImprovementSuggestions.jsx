import React, { useEffect, useState } from "react";
import { recommendationsApi } from "../../api";
import RecommendationCard from "../../components/RecommendationCard";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const ImprovementSuggestions = () => {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    recommendationsApi.getRecommendations().then((res) => {
      setSuggestions(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading improvement suggestions..." />;
  if (suggestions.length === 0) return <EmptyState message="No suggestions available." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Improvement Suggestions</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {suggestions.map((s, i) => (
          <RecommendationCard key={i} title={s.title} description={s.description} />
        ))}
      </div>
    </div>
  );
};

export default ImprovementSuggestions;
