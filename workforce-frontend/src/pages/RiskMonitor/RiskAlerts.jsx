import React, { useState } from "react";
import { logRisk } from "../../api/riskMonitor";

const RiskAlerts = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [riskLevel, setRiskLevel] = useState("");

  const handleAlert = async () => {
    try {
      await logRisk({ employee_id: employeeId, risk_level: riskLevel });
      alert("Risk alert logged successfully!");
    } catch (error) {
      console.error(error);
      alert("Error logging risk alert");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Log Risk Alert</h2>
      <input
        type="number"
        placeholder="Employee ID"
        value={employeeId}
        onChange={(e) => setEmployeeId(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <input
        type="text"
        placeholder="Risk Level"
        value={riskLevel}
        onChange={(e) => setRiskLevel(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <button
        onClick={handleAlert}
        className="bg-red-600 text-white px-4 py-2 rounded"
      >
        Log Alert
      </button>
    </div>
  );
};

export default RiskAlerts;
