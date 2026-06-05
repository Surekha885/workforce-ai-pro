import React, { useEffect, useState } from "react";
import { getDepartmentAnalytics } from "../../api/dashboard";

const DepartmentAnalytics = () => {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    getDepartmentAnalytics().then((res) => setAnalytics(res.data));
  }, []);

  return (
    <div className="p-8 bg-gradient-to-r from-purple-50 to-pink-100 min-h-screen">
      <h2 className="text-2xl font-bold text-purple-700 mb-6">🏢 Department Analytics</h2>
      {analytics ? (
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <pre>{JSON.stringify(analytics, null, 2)}</pre>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default DepartmentAnalytics;
