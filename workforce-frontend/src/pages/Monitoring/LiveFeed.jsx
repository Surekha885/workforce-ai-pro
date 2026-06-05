import React, { useEffect, useState } from "react";
import { getActivityLogs } from "../../api/monitoring";

const LiveFeed = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        // Fetch all recent activity logs (could be department-wide or global)
        const res = await getActivityLogs("all"); 
        setLogs(res.data);
      } catch (error) {
        console.error(error);
        alert("Error fetching live feed");
      }
    };

    // Poll every 5 seconds for live updates
    const interval = setInterval(fetchLogs, 5000);
    fetchLogs();

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Live Workforce Feed</h2>
      {logs.length > 0 ? (
        <ul className="list-disc pl-6">
          {logs.map((log, i) => (
            <li key={i}>
              Employee {log.employee_id} — {log.activity_type} ({log.status}) at{" "}
              {new Date(log.timestamp).toLocaleTimeString()}
            </li>
          ))}
        </ul>
      ) : (
        <p>No live activity found.</p>
      )}
    </div>
  );
};

export default LiveFeed;
