import React, { useEffect, useState } from "react";
import { listAlerts } from "../../api/smartAlerts";

const AlertPriority = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const res = await listAlerts();
        setAlerts(res.data);
      } catch (error) {
        console.error(error);
        alert("Error fetching alerts");
      }
    };
    fetchAlerts();
  }, []);

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Alert Priority System</h2>
      {alerts.length > 0 ? (
        <table className="table-auto w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Message</th>
              <th className="border px-4 py-2">Priority</th>
              <th className="border px-4 py-2">Created At</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((a, i) => (
              <tr key={i}>
                <td className="border px-4 py-2">{a.message}</td>
                <td className="border px-4 py-2">{a.priority}</td>
                <td className="border px-4 py-2">
                  {new Date(a.created_at).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No alerts found.</p>
      )}
    </div>
  );
};

export default AlertPriority;
