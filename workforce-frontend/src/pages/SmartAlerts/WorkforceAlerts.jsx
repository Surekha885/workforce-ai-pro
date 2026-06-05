import React, { useState } from "react";
import { createWorkforceAlert } from "../../api/smartAlerts";

const WorkforceAlerts = () => {
  const [message, setMessage] = useState("");
  const [priority, setPriority] = useState("medium");

  const handleCreate = async () => {
    try {
      await createWorkforceAlert({ message, priority });
      alert("Workforce Alert created successfully!");
    } catch (error) {
      console.error(error);
      alert("Error creating workforce alert");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Workforce Alerts</h2>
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
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Create Workforce Alert
      </button>
    </div>
  );
};

export default WorkforceAlerts;
