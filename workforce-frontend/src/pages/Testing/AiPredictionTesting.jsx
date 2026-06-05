import React, { useEffect, useState } from "react";
import { testingApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const AiPredictionTesting = () => {
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    testingApi.getTests().then((res) => {
      setPredictions(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Testing AI predictions..." />;
  if (predictions.length === 0) return <EmptyState message="No AI prediction test results available." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">AI Prediction Testing</h2>
      <TableAdvanced columns={["model", "input", "expectedOutput", "actualOutput", "status"]} data={predictions} />
    </div>
  );
};

export default AiPredictionTesting;
