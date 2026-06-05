import React, { useState } from "react";
import { logActivity } from "../../api/monitoring";

const LogActivity = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [activityType, setActivityType] = useState("Login");
  const [status, setStatus] = useState("Active");

  const handleLog = async () => {
    try {
      await logActivity({ employee_id: employeeId, activity_type: activityType, status });
      alert("Activity logged successfully!");
    } catch (error) {
      console.error(error);
      alert("Error logging activity");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Log Activity</h2>
      <input
        type="number"
        placeholder="Employee ID"
        value={employeeId}
        onChange={(e) => setEmployeeId(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <select
        value={activityType}
        onChange={(e) => setActivityType(e.target.value)}
        className="border p-2 mb-2 w-full"
      >
        <option value="Login">Login</option>
        <option value="Logout">Logout</option>
        <option value="Break">Break</option>
        <option value="TaskUpdate">Task Update</option>
      </select>
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="border p-2 mb-2 w-full"
      >
        <option value="Active">Active</option>
        <option value="Completed">Completed</option>
        <option value="Idle">Idle</option>
      </select>
      <button
        onClick={handleLog}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Log Activity
      </button>
    </div>
  );
};

export default LogActivity;
