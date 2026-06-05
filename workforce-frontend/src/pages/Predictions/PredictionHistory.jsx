import React, { useState } from "react";
import { getEmployeePrediction } from "../../api/predictions";

const PredictionHistory = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [history, setHistory] = useState([]);

  const handleFetch = async () => {
    try {
      const res = await getEmployeePrediction(employeeId);
      // Assuming backend returns { history: [...] }
      setHistory(res.data.history || []);
    } catch (error) {
      console.error(error);
      alert("Error fetching prediction history");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Prediction History</h2>
      <input
        type="number"
        placeholder="Employee ID"
        value={employeeId}
        onChange={(e) => setEmployeeId(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <button
        onClick={handleFetch}
        className="bg-purple-600 text-white px-4 py-2 rounded"
      >
        Fetch History
      </button>

      {history.length > 0 && (
        <table className="table-auto w-full mt-4 border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-4 py-2">Date</th>
              <th className="border border-gray-300 px-4 py-2">Risk %</th>
              <th className="border border-gray-300 px-4 py-2">Confidence</th>
            </tr>
          </thead>
          <tbody>
            {history.map((h, i) => (
              <tr key={i}>
                <td className="border border-gray-300 px-4 py-2">{h.date}</td>
                <td className="border border-gray-300 px-4 py-2">{h.risk_percentage}%</td>
                <td className="border border-gray-300 px-4 py-2">{h.confidence_score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default PredictionHistory;
