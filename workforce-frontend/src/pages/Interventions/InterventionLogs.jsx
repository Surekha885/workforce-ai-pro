import React, { useEffect, useState } from "react";
import { getAllInterventions } from "../../api/interventions";

const InterventionLogs = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await getAllInterventions();
        setLogs(res.data);
      } catch (error) {
        console.error(error);
        alert("Error fetching intervention logs");
      }
    };
    fetchLogs();
  }, []);

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Intervention Logs</h2>
      {logs.length > 0 ? (
        <table className="table-auto w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">ID</th>
              <th className="border px-4 py-2">Employee ID</th>
              <th className="border px-4 py-2">Recommendation</th>
              <th className="border px-4 py-2">Status</th>
              <th className="border px-4 py-2">Notes</th>
              <th className="border px-4 py-2">Created At</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log, i) => (
              <tr key={i}>
                <td className="border px-4 py-2">{log.id}</td>
                <td className="border px-4 py-2">{log.employee_id}</td>
                <td className="border px-4 py-2">{log.recommendation}</td>
                <td className="border px-4 py-2">{log.status}</td>
                <td className="border px-4 py-2">{log.notes}</td>
                <td className="border px-4 py-2">
                  {new Date(log.created_at).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No intervention logs found.</p>
      )}
    </div>
  );
};

export default InterventionLogs;
