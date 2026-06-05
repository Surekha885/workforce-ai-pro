import React, { useState } from "react";
import { getNotificationHistory } from "../../api/notifications";

const NotificationHistory = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [history, setHistory] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await getNotificationHistory(employeeId);
    setHistory(res.data);
  };

  return (
    <div className="p-8 bg-gradient-to-r from-purple-50 to-pink-100 min-h-screen">
      <h2 className="text-2xl font-bold text-purple-700 mb-6">📜 Notification History</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto bg-white p-6 rounded-xl shadow-lg">
        <input
          type="number"
          placeholder="Employee ID"
          className="w-full border p-2 rounded"
          onChange={(e) => setEmployeeId(e.target.value)}
        />
        <button className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">
          Get History
        </button>
      </form>
      <ul className="mt-6 space-y-2">
        {history.map((h) => (
          <li key={h.id} className="bg-white p-4 rounded shadow">
            {h.message} - {new Date(h.timestamp).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotificationHistory;
