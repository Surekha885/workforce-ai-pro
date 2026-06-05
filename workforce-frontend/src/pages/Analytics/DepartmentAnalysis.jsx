import React, { useState } from "react";
import { getDepartmentAnalytics } from "../../api/analytics";

const DepartmentAnalysis = () => {
  const [department, setDepartment] = useState("");
  const [data, setData] = useState(null);

  const handleFetch = async () => {
    try {
      const res = await getDepartmentAnalytics(department);
      setData(res.data);
    } catch (error) {
      console.error(error);
      alert("Error fetching department analysis");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Department Analysis</h2>
      <input
        type="text"
        placeholder="Department Name"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <button
        onClick={handleFetch}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Fetch Analysis
      </button>

      {data && (
        <div className="mt-4">
          <p>Total Employees: {data.total_employees}</p>
          <p>Attrition Count: {data.attrition_count}</p>
          <p>Attrition Rate: {data.attrition_rate}%</p>
        </div>
      )}
    </div>
  );
};

export default DepartmentAnalysis;
