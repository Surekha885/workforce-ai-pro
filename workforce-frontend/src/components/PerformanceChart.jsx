import React from "react";
import { Line } from "react-chartjs-2";

const PerformanceChart = ({ data }) => {
  const chartData = {
    labels: data.map((d) => d.month),
    datasets: [
      {
        label: "Performance Rating",
        data: data.map((d) => d.score),
        borderColor: "#4f46e5",
        backgroundColor: "rgba(79,70,229,0.2)",
      },
    ],
  };

  return (
    <div className="chart-container">
      <Line data={chartData} />
    </div>
  );
};

export default PerformanceChart;
