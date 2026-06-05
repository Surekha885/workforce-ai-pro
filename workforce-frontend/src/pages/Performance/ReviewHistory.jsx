import React, { useEffect, useState } from "react";
import { performanceApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const ReviewHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    performanceApi.getPerformanceReviews().then((res) => {
      setHistory(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading review history..." />;
  if (history.length === 0) return <EmptyState message="No review history available." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Review History</h2>
      <TableAdvanced
        columns={["employeeId", "name", "rating", "comments", "date"]}
        data={history}
      />
    </div>
  );
};

export default ReviewHistory;
