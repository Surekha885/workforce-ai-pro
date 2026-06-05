import React, { useEffect, useState } from "react";
import { performanceApi } from "../../api";
import PerformanceChart from "../../components/PerformanceChart";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const PerformanceRatings = () => {
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    performanceApi.getPerformanceReviews().then((res) => {
      setRatings(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading performance ratings..." />;
  if (ratings.length === 0) return <EmptyState message="No ratings available." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Performance Ratings</h2>
      <PerformanceChart data={ratings} />
    </div>
  );
};

export default PerformanceRatings;
