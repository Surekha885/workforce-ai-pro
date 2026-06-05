import React, { useState } from "react";
import { getDepartmentForecasts } from "../../api/forecasting";

const StabilityAnalysis = () => {
  const [department, setDepartment] = useState("");
  const [analysis, setAnalysis] = useState([]);

  const handleFetch = async () => {
    try {
      const res = await getDepartmentForecasts(department);
      setAnalysis(res.data || []);
    } catch (error) {
      console.error(error);
      alert("Error fetching stability analysis");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Workforce Stability Analysis</h2>
      <input
        type="text"
        placeholder="Department Name"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <button
        onClick={handleFetch}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Fetch Analysis
      </button>

      {analysis.length > 0 && (
        <div className="mt-4">
          {analysis.map((a, i) => (
            <div key={i} className="mb-3 p-3 border rounded bg-gray-50">
              <div><strong>Period:</strong> {a.period}</div>
              <div><strong>Predicted:</strong> {a.predicted_value}</div>
              <div><strong>Stability Index:</strong> {a.stability_index}</div>
              <div><strong>Retention Rate:</strong> {a.retention_rate}%</div>
              <div className="text-sm text-gray-500">Created At: {new Date(a.created_at).toLocaleString()}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StabilityAnalysis;
