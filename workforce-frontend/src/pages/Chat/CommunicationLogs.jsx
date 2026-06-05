import React, { useState } from "react";
import { getCommunicationLogs } from "../../api/chat";

const CommunicationLogs = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [logs, setLogs] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await getCommunicationLogs(employeeId);
    setLogs(res.data);
  };

  return (
    <div className="p-8 bg-gradient-to-r from-purple-50 to-pink-100 min-h-screen">
      <h2 className="text-2xl font-bold text-purple-700 mb-6">🗂️ Communication Logs</h2>
      <form
        onSubmit={handleSubmit}
        className="space-y-4 max-w-md mx-auto bg-white p-6 rounded-xl shadow-lg"
      >
        <input
          type="number"
          placeholder="Employee ID"
          className="w-full border p-2 rounded"
          onChange={(e) => setEmployeeId(e.target.value)}
        />
        <button className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">
          Get Logs
        </button>
      </form>

      <div className="mt-6 bg-white p-6 rounded-xl shadow-md">
        {logs.length > 0 ? (
          <ul className="space-y-3">
            {logs.map((l) => (
              <li key={l.id} className="border-b pb-2">
                <p className="text-gray-700">
                  <strong>{l.sender_id} ➡ {l.receiver_id}</strong>
                </p>
                <p className="text-gray-600">{l.message}</p>
                <p className="text-xs text-gray-400">
                  {new Date(l.timestamp).toLocaleString()}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No logs found.</p>
        )}
      </div>
    </div>
  );
};

export default CommunicationLogs;
