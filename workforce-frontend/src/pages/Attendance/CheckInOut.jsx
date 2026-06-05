import React, { useState } from "react";
import { checkIn, checkOut } from "../../api/attendance";

const CheckInOut = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [attendanceId, setAttendanceId] = useState("");

  const handleCheckIn = async () => {
    if (!employeeId) {
      return alert("Please enter an employee ID to check in.");
    }

    const res = await checkIn({ employee_id: employeeId });
    alert("Checked in: " + JSON.stringify(res.data));
  };

  const handleCheckOut = async () => {
    if (!attendanceId) {
      return alert("Please enter an attendance ID to check out.");
    }

    const res = await checkOut(attendanceId);
    alert("Checked out: " + JSON.stringify(res.data));
  };

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-xl font-bold mb-4">Check In / Out</h2>
      <div className="flex flex-col gap-3 max-w-md">
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Employee ID"
            className="flex-1 border p-2"
            onChange={(e) => setEmployeeId(e.target.value)}
          />
          <button onClick={handleCheckIn} className="bg-green-600 text-white px-4 py-2">Check In</button>
        </div>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Attendance ID"
            className="flex-1 border p-2"
            onChange={(e) => setAttendanceId(e.target.value)}
          />
          <button onClick={handleCheckOut} className="bg-red-600 text-white px-4 py-2">Check Out</button>
        </div>
      </div>
    </div>
  );
};

export default CheckInOut;
