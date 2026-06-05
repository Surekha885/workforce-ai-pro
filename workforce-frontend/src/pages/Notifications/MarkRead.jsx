import React, { useState } from "react";
import { markAsRead } from "../../api/notifications";

const MarkRead = () => {
  const [notificationId, setNotificationId] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await markAsRead(notificationId);
    alert("Notification marked as read!");
  };

  return (
    <div className="p-8 bg-gradient-to-r from-yellow-50 to-orange-100 min-h-screen">
      <h2 className="text-2xl font-bold text-orange-700 mb-6">✅ Mark Notification as Read</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto bg-white p-6 rounded-xl shadow-lg">
        <input
          type="number"
          placeholder="Notification ID"
          className="w-full border p-2 rounded"
          onChange={(e) => setNotificationId(e.target.value)}
        />
        <button className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700">
          Mark Read
        </button>
      </form>
    </div>
  );
};

export default MarkRead;
