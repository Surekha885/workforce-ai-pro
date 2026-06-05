import React, { useState } from "react";
import { getDepartmentPredictions } from "../../api/predictions";

const DepartmentPrediction = () => {
  const [department, setDepartment] = useState("");
  const [predictions, setPredictions] = useState([]);

  const handleFetch = async () => {
    try {
      const res = await getDepartmentPredictions(department);
      const payload = res?.data;

      if (Array.isArray(payload)) {
        setPredictions(payload);
      } else if (payload?.predictions && Array.isArray(payload.predictions)) {
        setPredictions(payload.predictions);
      } else {
        console.warn("Unexpected department predictions payload:", payload);
        setPredictions([]);
      }
    } catch (error) {
      console.error(error);
      alert("Error fetching department predictions");
    }
  };

  const predictionList = Array.isArray(predictions) ? predictions : [];

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Department Predictions</h2>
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
        Fetch Predictions
      </button>

      {predictionList.length > 0 && (
        <table className="table-auto w-full mt-4">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Risk %</th>
              <th>Confidence</th>
            </tr>
          </thead>
          <tbody>
            {predictionList.map((p, i) => (
              <tr key={i}>
                <td>{p.employee_id}</td>
                <td>{p.risk_percentage}%</td>
                <td>{p.confidence_score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DepartmentPrediction;
