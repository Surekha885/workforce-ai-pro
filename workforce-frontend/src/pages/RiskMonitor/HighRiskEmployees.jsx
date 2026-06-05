import React, { useEffect, useState } from "react";
import { getHighRiskEmployees } from "../../api/riskMonitor";

const HighRiskEmployees = () => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getHighRiskEmployees();
        const payload = res?.data;
        if (Array.isArray(payload)) {
          setEmployees(payload);
        } else if (payload?.employees && Array.isArray(payload.employees)) {
          setEmployees(payload.employees);
        } else {
          console.error("Unexpected high-risk response shape:", payload);
          setEmployees([]);
        }
      } catch (error) {
        console.error(error);
        alert("Error fetching high-risk employees");
      }
    };
    fetchData();
  }, []);

  const highRiskEmployees = Array.isArray(employees) ? employees : [];

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">High-Risk Employees</h2>
      {highRiskEmployees.length > 0 ? (
        <table className="table-auto w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Employee ID</th>
              <th className="border px-4 py-2">Risk Level</th>
            </tr>
          </thead>
          <tbody>
            {highRiskEmployees.map((e, i) => (
              <tr key={i}>
                <td className="border px-4 py-2">{e.employee_id}</td>
                <td className="border px-4 py-2">{e.risk_level}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No high-risk employees found.</p>
      )}
    </div>
  );
};

export default HighRiskEmployees;
