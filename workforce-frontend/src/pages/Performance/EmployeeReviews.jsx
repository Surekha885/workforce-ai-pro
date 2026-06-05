import React, { useEffect, useState } from "react";
import { performanceApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const EmployeeReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    performanceApi.getPerformanceReviews().then((res) => {
      setReviews(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading employee reviews..." />;
  if (reviews.length === 0) return <EmptyState message="No reviews available." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Employee Reviews</h2>
      <TableAdvanced
        columns={["employeeId", "name", "rating", "comments"]}
        data={reviews}
      />
    </div>
  );
};

export default EmployeeReviews;
