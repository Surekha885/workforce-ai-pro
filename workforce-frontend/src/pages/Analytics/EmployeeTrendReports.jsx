import React, { useEffect, useState } from "react";
import { getAllAnalytics } from "../../api/analytics";

const EmployeeTrendReports = () => {
  const [trends, setTrends] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getAllAnalytics();
        setTrends(res.data.trends || []);
      } catch (error) {
        console.error(error);
        alert("Error fetching employee trend reports");
      }
    };
    fetchData();
  }, []);

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Employee Trend Reports</h2>
      {trends.length > 0 ? (
        <ul className="list-disc pl-6">
          {trends.map((t, i) => (
            <li key={i}>
              {t.period} — Attrition Rate: {t.attrition_rate}% — Trend: {t.trend}
            </li>
          ))}
        </ul>
      ) : (
        <p>No trend data available.</p>
      )}
    </div>
  );
};

export default EmployeeTrendReports;
