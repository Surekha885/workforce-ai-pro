import React, { useState } from "react";
import { createRiskAlert } from "../../api/smartAlerts";

const RiskAlerts = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [riskLevel, setRiskLevel] = useState("high");

  const handleCreate = async () => {
    try {
      await createRiskAlert({ employee_id: employeeId, risk_level: riskLevel });
      alert("Risk Alert created successfully!");
    } catch (error) {
      console.error(error);
      alert("Error creating risk alert");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Risk Alerts</h2>
      <input
        type="number"
        placeholder="Employee ID"
        value={employeeId}
        onChange={(e) => setEmployeeId(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <select
        value={riskLevel}
        onChange={(e) => setRiskLevel(e.target.value)}
        className="border p-2 mb-2 w-full"
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button
        onClick={handleCreate}
        className="bg-red-600 text-white px-4 py-2 rounded"
      >
        Create Risk Alert
      </button>
    </div>
  );
};

export default RiskAlerts;
