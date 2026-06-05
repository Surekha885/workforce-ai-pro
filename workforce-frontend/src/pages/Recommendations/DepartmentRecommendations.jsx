import React, { useEffect, useState } from "react";
import { recommendationsApi } from "../../api";
import RecommendationCard from "../../components/RecommendationCard";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const DepartmentRecommendations = () => {
  const [deptRecs, setDeptRecs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    recommendationsApi.getRecommendations().then((res) => {
      setDeptRecs(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading department recommendations..." />;
  if (deptRecs.length === 0) return <EmptyState message="No department recommendations available." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Department Recommendations</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {deptRecs.map((d, i) => (
          <RecommendationCard key={i} title={d.title} description={d.description} />
        ))}
      </div>
    </div>
  );
};

export default DepartmentRecommendations;
