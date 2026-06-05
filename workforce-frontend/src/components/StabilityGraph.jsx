import React from "react";
import { Bar } from "react-chartjs-2";

const StabilityGraph = ({ data }) => {
  const chartData = {
    labels: data.map((d) => d.department),
    datasets: [
      {
        label: "Stability Score",
        data: data.map((d) => d.score),
        backgroundColor: "rgba(16,185,129,0.6)",
      },
    ],
  };

  return (
    <div className="chart-container">
      <Bar data={chartData} />
    </div>
  );
};

export default StabilityGraph;
