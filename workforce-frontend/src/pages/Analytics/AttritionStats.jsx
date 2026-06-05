import React, { useEffect, useState } from "react";
import { getAllAnalytics } from "../../api/analytics";

const AttritionStats = () => {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getAllAnalytics();
        setStats(res.data);
      } catch (error) {
        console.error(error);
        alert("Error fetching attrition stats");
      }
    };
    fetchData();
  }, []);

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Attrition Statistics</h2>
      {stats.length > 0 ? (
        <table className="table-auto w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Department</th>
              <th className="border px-4 py-2">Total Employees</th>
              <th className="border px-4 py-2">Attrition Count</th>
              <th className="border px-4 py-2">Attrition Rate</th>
            </tr>
          </thead>
          <tbody>
            {stats.map((s, i) => (
              <tr key={i}>
                <td className="border px-4 py-2">{s.department}</td>
                <td className="border px-4 py-2">{s.total_employees}</td>
                <td className="border px-4 py-2">{s.attrition_count}</td>
                <td className="border px-4 py-2">{s.attrition_rate}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No data available.</p>
      )}
    </div>
  );
};

export default AttritionStats;
