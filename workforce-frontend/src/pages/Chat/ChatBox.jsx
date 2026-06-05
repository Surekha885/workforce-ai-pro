import React, { useState } from "react";
import { sendMessage } from "../../api/chat";

const ChatBox = () => {
  const [form, setForm] = useState({ sender_id: "", receiver_id: "", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await sendMessage(form);
    alert("Message sent!");
  };

  return (
    <div className="p-8 bg-gradient-to-r from-green-50 to-teal-100 min-h-screen">
      <h2 className="text-2xl font-bold text-teal-700 mb-6">💬 Chat Box</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto bg-white p-6 rounded-xl shadow-lg">
        <input type="number" placeholder="Sender ID" className="w-full border p-2 rounded"
          onChange={(e) => setForm({ ...form, sender_id: e.target.value })}/>
        <input type="number" placeholder="Receiver ID" className="w-full border p-2 rounded"
          onChange={(e) => setForm({ ...form, receiver_id: e.target.value })}/>
        <textarea placeholder="Message" className="w-full border p-2 rounded"
          onChange={(e) => setForm({ ...form, message: e.target.value })}/>
        <button className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700">Send</button>
      </form>
    </div>
  );
};

export default ChatBox;
