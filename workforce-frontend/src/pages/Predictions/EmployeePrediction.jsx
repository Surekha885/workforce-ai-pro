import React, { useState } from "react";
import { getEmployeePrediction } from "../../api/predictions";

const EmployeePrediction = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [result, setResult] = useState(null);

  const handlePredict = async () => {
    try {
      const res = await getEmployeePrediction(employeeId);
      setResult(res.data);
    } catch (error) {
      console.error(error);
      alert("Error fetching prediction");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Employee Prediction</h2>
      <input
        type="number"
        placeholder="Employee ID"
        value={employeeId}
        onChange={(e) => setEmployeeId(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <button
        onClick={handlePredict}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Predict
      </button>

      {result && (
        <div className="mt-4">
          <p>Risk Percentage: {result.risk_percentage}%</p>
          <p>Confidence Score: {result.confidence_score}</p>
        </div>
      )}
    </div>
  );
};

export default EmployeePrediction;
