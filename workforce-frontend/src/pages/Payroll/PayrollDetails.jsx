import React, { useState } from "react";
import { getPayroll } from "../../api/payroll";

const PayrollDetails = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [details, setDetails] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await getPayroll(employeeId);
    setDetails(res.data);
  };

  return (
    <div className="p-8 bg-gradient-to-r from-indigo-50 to-blue-100 min-h-screen">
      <h2 className="text-2xl font-bold text-indigo-700 mb-6">📋 Payroll Details</h2>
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
        <button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
          Get Payroll
        </button>
      </form>
      {details && (
        <div className="mt-6 bg-white p-4 rounded-xl shadow-md">
          <pre>{JSON.stringify(details, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default PayrollDetails;
