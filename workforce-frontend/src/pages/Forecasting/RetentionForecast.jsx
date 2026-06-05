import React, { useState } from "react";
import { getDepartmentForecasts } from "../../api/forecasting";

const RetentionForecast = () => {
  const [department, setDepartment] = useState("");
  const [forecast, setForecast] = useState([]);

  const handleFetch = async () => {
    try {
      const res = await getDepartmentForecasts(department);
      setForecast(res.data);
    } catch (error) {
      console.error(error);
      alert("Error fetching retention forecast");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Retention Forecast</h2>
      <input
        type="text"
        placeholder="Department Name"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <button
        onClick={handleFetch}
        className="bg-purple-600 text-white px-4 py-2 rounded"
      >
        Fetch Forecast
      </button>

      {forecast.length > 0 && (
        <table className="table-auto w-full mt-4 border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Period</th>
              <th className="border px-4 py-2">Retention Rate</th>
              <th className="border px-4 py-2">Predicted Value</th>
              <th className="border px-4 py-2">Created At</th>
            </tr>
          </thead>
          <tbody>
            {forecast.map((f, i) => (
              <tr key={i}>
                <td className="border px-4 py-2">{f.period}</td>
                <td className="border px-4 py-2">{f.retention_rate}%</td>
                <td className="border px-4 py-2">{f.predicted_value}</td>
                <td className="border px-4 py-2">{new Date(f.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default RetentionForecast;
