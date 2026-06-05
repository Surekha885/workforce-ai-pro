import React, { useState } from "react";
import { generatePayroll } from "../../api/payroll";

const GeneratePayroll = () => {
  const [month, setMonth] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await generatePayroll({ month });
    alert("Payroll generated successfully!");
  };

  return (
    <div className="p-8 bg-gradient-to-r from-gray-50 to-blue-100 min-h-screen">
      <h2 className="text-2xl font-bold text-blue-700 mb-6">💵 Generate Payroll</h2>
      <form
        onSubmit={handleSubmit}
        className="space-y-4 max-w-md mx-auto bg-white p-6 rounded-xl shadow-lg"
      >
        <input
          type="month"
          className="w-full border p-2 rounded"
          onChange={(e) => setMonth(e.target.value)}
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Generate
        </button>
      </form>
    </div>
  );
};

export default GeneratePayroll;
