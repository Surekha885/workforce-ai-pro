import React, { useState } from "react";
import { checkIn } from "../../api/attendance";

const MarkAttendance = () => {
  const [employeeId, setEmployeeId] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!employeeId) {
      return alert("Please enter an employee ID.");
    }

    const res = await checkIn({ employee_id: employeeId });
    alert("Attendance marked: " + JSON.stringify(res.data));
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Mark Attendance</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="number"
          placeholder="Employee ID"
          className="w-full border p-2"
          onChange={(e) => setEmployeeId(e.target.value)}
        />
        <button className="bg-blue-600 text-white px-4 py-2">Mark</button>
      </form>
    </div>
  );
};

export default MarkAttendance;
