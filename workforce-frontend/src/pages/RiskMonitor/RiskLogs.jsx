import React, { useState } from "react";
import { getMonitoringLogs } from "../../api/riskMonitor";

const RiskLogs = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [logs, setLogs] = useState([]);

  const handleFetch = async () => {
    try {
      const res = await getMonitoringLogs(employeeId);
      setLogs(res.data);
    } catch (error) {
      console.error(error);
      alert("Error fetching risk logs");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Risk Logs</h2>
      <input
        type="number"
        placeholder="Employee ID"
        value={employeeId}
        onChange={(e) => setEmployeeId(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <button
        onClick={handleFetch}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Fetch Logs
      </button>

      {logs.length > 0 && (
        <ul className="mt-4 list-disc pl-6">
          {logs.map((log, i) => (
            <li key={i}>
              {log.date} — Risk Level: {log.risk_level}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RiskLogs;
