import React, { useState } from "react";
import { getAttendanceReport } from "../../api/attendance";

const AttendanceReport = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [report, setReport] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await getAttendanceReport(employeeId);
    setReport(res.data);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Attendance Report</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="number"
          placeholder="Employee ID"
          className="border p-2"
          onChange={(e) => setEmployeeId(e.target.value)}
        />
        <button className="bg-blue-600 text-white px-4 py-2">Get Report</button>
      </form>
      {report && (
        <pre className="mt-4 bg-gray-100 p-4">{JSON.stringify(report, null, 2)}</pre>
      )}
    </div>
  );
};

export default AttendanceReport;
