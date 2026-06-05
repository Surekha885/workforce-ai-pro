import React, { useState } from "react";
import { getChatHistory } from "../../api/chat";

const ChatHistory = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await getChatHistory(employeeId);
    setMessages(res.data);
  };

  return (
    <div className="p-8 bg-gradient-to-r from-blue-50 to-indigo-100 min-h-screen">
      <h2 className="text-2xl font-bold text-indigo-700 mb-6">📜 Chat History</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto bg-white p-6 rounded-xl shadow-lg">
        <input type="number" placeholder="Employee ID" className="w-full border p-2 rounded"
          onChange={(e) => setEmployeeId(e.target.value)}/>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">Get History</button>
      </form>
      <ul className="mt-6 space-y-2">
        {messages.map((m) => (
          <li key={m.id} className="bg-white p-4 rounded shadow">
            <strong>{m.sender_id} ➡ {m.receiver_id}:</strong> {m.message}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ChatHistory;
