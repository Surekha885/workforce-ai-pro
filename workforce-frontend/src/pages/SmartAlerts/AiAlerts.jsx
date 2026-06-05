import React, { useState } from "react";
import { createAiAlert } from "../../api/smartAlerts";

const AiAlerts = () => {
  const [message, setMessage] = useState("");
  const [priority, setPriority] = useState("medium");

  const handleCreate = async () => {
    try {
      await createAiAlert({ message, priority });
      alert("AI Alert created successfully!");
    } catch (error) {
      console.error(error);
      alert("Error creating AI alert");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">AI Alerts</h2>
      <textarea
        placeholder="Alert Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="border p-2 mb-2 w-full"
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button
        onClick={handleCreate}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Create AI Alert
      </button>
    </div>
  );
};

export default AiAlerts;
