import React, { useEffect, useState } from "react";
import { getMonthlyForecast } from "../../api/forecasting";

const MonthlyForecast = () => {
  const [forecast, setForecast] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getMonthlyForecast("HR", [120, 118, 122, 125]);
        setForecast(res.data);
      } catch (error) {
        console.error(error);
        alert("Error fetching monthly forecast");
      }
    };
    fetchData();
  }, []);

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Monthly Forecast</h2>
      {forecast ? (
        <div>
          <p>Predicted Workforce: {forecast.predicted_value}</p>
          <p>Stability Index: {forecast.stability_index != null ? Number(forecast.stability_index).toFixed(3) : forecast.stability_index}</p>
          <p>Retention Rate: {forecast.retention_rate != null ? Number(forecast.retention_rate).toFixed(1) : forecast.retention_rate}%</p>
        </div>
      ) : (
        <p>Loading forecast...</p>
      )}
    </div>
  );
};

export default MonthlyForecast;
