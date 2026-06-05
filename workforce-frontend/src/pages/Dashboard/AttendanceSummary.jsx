import React, { useEffect, useState } from "react";
import { getAttendanceSummary } from "../../api/dashboard";

const AttendanceSummary = () => {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    getAttendanceSummary().then((res) => setSummary(res.data));
  }, []);

  return (
    <div className="p-8 bg-gradient-to-r from-green-50 to-teal-100 min-h-screen">
      <h2 className="text-2xl font-bold text-teal-700 mb-6">🕒 Attendance Summary</h2>
      {summary ? (
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <pre>{JSON.stringify(summary, null, 2)}</pre>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default AttendanceSummary;
