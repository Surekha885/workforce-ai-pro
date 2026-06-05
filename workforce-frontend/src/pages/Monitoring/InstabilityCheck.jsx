import React, { useState } from "react";
import { checkInstability } from "../../api/monitoring";

const InstabilityCheck = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [result, setResult] = useState(null);

  const handleCheck = async () => {
    try {
      const res = await checkInstability(employeeId);
      setResult(res.data);
    } catch (error) {
      console.error(error);
      alert("Error checking instability");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Workforce Instability Check</h2>
      <input
        type="number"
        placeholder="Employee ID"
        value={employeeId}
        onChange={(e) => setEmployeeId(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <button
        onClick={handleCheck}
        className="bg-red-600 text-white px-4 py-2 rounded"
      >
        Check Instability
      </button>

      {result && (
        <div className="mt-4">
          <p>Status: {result.status}</p>
          <p>Instability Score: {result.instability_score}</p>
          <p>Remarks: {result.remarks}</p>
        </div>
      )}
    </div>
  );
};

export default InstabilityCheck;
