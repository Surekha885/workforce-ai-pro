import React, { useState } from "react";
import { getLeaveReport } from "../../api/leaves";

const LeaveReport = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [report, setReport] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await getLeaveReport(employeeId);
    setReport(res.data);
  };

  return (
    <div className="p-8 bg-gradient-to-r from-blue-50 to-indigo-100 min-h-screen">
      <h2 className="text-2xl font-bold text-indigo-700 mb-6">📄 Leave Report</h2>
      <form
        onSubmit={handleSubmit}
        className="space-y-4 max-w-md mx-auto bg-white p-6 rounded-xl shadow-lg"
      >
        <input
          type="number"
          placeholder="Employee ID"
          className="w-full border p-2 rounded"
          onChange={(e) => setEmployeeId(e.target.value)}
        />
        <button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
          Get Report
        </button>
      </form>
      {report && (
        <div className="mt-6 bg-white p-4 rounded-xl shadow-md">
          <pre>{JSON.stringify(report, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default LeaveReport;
