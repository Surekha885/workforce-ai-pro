import React, { useState } from "react";
import { getSalaryBreakdown } from "../../api/payroll";

const SalaryBreakdown = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [breakdown, setBreakdown] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await getSalaryBreakdown(employeeId);
    setBreakdown(res.data);
  };

  return (
    <div className="p-8 bg-gradient-to-r from-green-50 to-teal-100 min-h-screen">
      <h2 className="text-2xl font-bold text-teal-700 mb-6">💰 Salary Breakdown</h2>
      <form
        onSubmit={handleSubmit}
        className="space-y-4 max-w-md mx-auto bg-white p-6 rounded-xl shadow-lg"
      >
        <input
          type="number"
          placeholder="Employee ID"
          className="w-full border p-2 rounded"
          onChange={(e) => setEmployeeId(e.target.value)}
        />
        <button className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700">
          Get Breakdown
        </button>
      </form>
      {breakdown && (
        <div className="mt-6 bg-white p-4 rounded-xl shadow-md">
          <ul className="space-y-2">
            <li>Basic Salary: ₹{breakdown.basic_salary}</li>
            <li>HRA: ₹{breakdown.hra}</li>
            <li>Allowances: ₹{breakdown.allowances}</li>
            <li>Bonus: ₹{breakdown.bonus}</li>
            <li>Deductions: ₹{breakdown.deductions}</li>
            <li className="font-bold">Net Salary: ₹{breakdown.net_salary}</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default SalaryBreakdown;
