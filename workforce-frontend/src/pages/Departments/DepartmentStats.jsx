import React, { useEffect, useState } from "react";
import { getDepartmentStats } from "../../api/departments";

const DepartmentStats = () => {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    getDepartmentStats().then((res) => setStats(res.data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Department Statistics</h2>
      <ul className="list-disc pl-6">
        {stats.map((s, idx) => (
          <li key={idx}>{s.department}: {s.count} employees</li>
        ))}
      </ul>
    </div>
  );
};

export default DepartmentStats;
