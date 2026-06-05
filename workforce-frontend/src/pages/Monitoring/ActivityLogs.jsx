import React, { useState } from "react";
import { getActivityLogs } from "../../api/monitoring";

const ActivityLogs = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [logs, setLogs] = useState([]);

  const handleFetch = async () => {
    try {
      const res = await getActivityLogs(employeeId);
      setLogs(res.data);
    } catch (error) {
      console.error(error);
      alert("Error fetching activity logs");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Activity Logs</h2>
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

      {logs.length > 0 ? (
        <table className="table-auto w-full mt-4 border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Activity Type</th>
              <th className="border px-4 py-2">Status</th>
              <th className="border px-4 py-2">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log, i) => (
              <tr key={i}>
                <td className="border px-4 py-2">{log.activity_type}</td>
                <td className="border px-4 py-2">{log.status}</td>
                <td className="border px-4 py-2">
                  {new Date(log.timestamp).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="mt-4 text-gray-500">No logs found.</p>
      )}
    </div>
  );
};

export default ActivityLogs;
