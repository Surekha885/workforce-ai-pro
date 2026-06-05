import React, { useState } from "react";
import { getLeaveBalance } from "../../api/leaves";

const LeaveBalance = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [balance, setBalance] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await getLeaveBalance(employeeId);
    setBalance(res.data);
  };

  return (
    <div className="p-8 bg-gradient-to-r from-yellow-50 to-orange-100 min-h-screen">
      <h2 className="text-2xl font-bold text-orange-700 mb-6">🏖️ Leave Balance</h2>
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
        <button className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700">
          Get Balance
        </button>
      </form>
      {balance && (
        <div className="mt-6 bg-white p-4 rounded-xl shadow-md">
          <pre>{JSON.stringify(balance, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default LeaveBalance;
