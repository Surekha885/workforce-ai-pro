import React, { useEffect, useState } from "react";
import { getEmployeeStats } from "../../api/dashboard";

const EmployeeStats = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getEmployeeStats().then((res) => setStats(res.data));
  }, []);

  return (
    <div className="p-8 bg-gradient-to-r from-gray-50 to-blue-100 min-h-screen">
      <h2 className="text-2xl font-bold text-blue-700 mb-6">👥 Employee Stats</h2>
      {stats ? (
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <pre>{JSON.stringify(stats, null, 2)}</pre>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default EmployeeStats;
