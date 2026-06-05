import React, { useEffect, useState } from "react";
import { getAllAnalytics } from "../../api/analytics";

const TurnoverAnalytics = () => {
  const [analytics, setAnalytics] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getAllAnalytics();
        setAnalytics(res.data);
      } catch (error) {
        console.error(error);
        alert("Error fetching turnover analytics");
      }
    };
    fetchData();
  }, []);

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Turnover Analytics</h2>
      {analytics.length > 0 ? (
        <ul className="list-disc pl-6">
          {analytics.map((a, i) => (
            <li key={i}>
              Department: {a.department} — Turnover Rate: {a.turnover_rate}%
            </li>
          ))}
        </ul>
      ) : (
        <p>No turnover data available.</p>
      )}
    </div>
  );
};

export default TurnoverAnalytics;
