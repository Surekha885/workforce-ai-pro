import React, { useState } from "react";
import { getNotifications } from "../../api/notifications";

const NotificationList = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [notifications, setNotifications] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await getNotifications(employeeId);
    setNotifications(res.data);
  };

  return (
    <div className="p-8 bg-gradient-to-r from-blue-50 to-indigo-100 min-h-screen">
      <h2 className="text-2xl font-bold text-indigo-700 mb-6">🔔 Notifications</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto bg-white p-6 rounded-xl shadow-lg">
        <input
          type="number"
          placeholder="Employee ID"
          className="w-full border p-2 rounded"
          onChange={(e) => setEmployeeId(e.target.value)}
        />
        <button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
          Get Notifications
        </button>
      </form>
      <ul className="mt-6 space-y-2">
        {notifications.map((n) => (
          <li key={n.id} className="bg-white p-4 rounded shadow">
            {n.message} ({n.type})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotificationList;
