import React, { useState } from "react";
import { applyLeave } from "../../api/leaves";

const ApplyLeave = () => {
  const [form, setForm] = useState({
    employee_id: "",
    start_date: "",
    end_date: "",
    reason: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await applyLeave(form);
    alert("Leave applied successfully!");
  };

  return (
    <div className="p-8 bg-gradient-to-r from-green-50 to-teal-100 min-h-screen">
      <h2 className="text-2xl font-bold text-teal-700 mb-6">📝 Apply Leave</h2>
      <form
        onSubmit={handleSubmit}
        className="space-y-4 max-w-md mx-auto bg-white p-6 rounded-xl shadow-lg"
      >
        <input
          type="number"
          placeholder="Employee ID"
          className="w-full border p-2 rounded"
          onChange={(e) => setForm({ ...form, employee_id: e.target.value })}
        />
        <input
          type="date"
          className="w-full border p-2 rounded"
          onChange={(e) => setForm({ ...form, start_date: e.target.value })}
        />
        <input
          type="date"
          className="w-full border p-2 rounded"
          onChange={(e) => setForm({ ...form, end_date: e.target.value })}
        />
        <textarea
          placeholder="Reason"
          className="w-full border p-2 rounded"
          onChange={(e) => setForm({ ...form, reason: e.target.value })}
        />
        <button className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700">
          Submit
        </button>
      </form>
    </div>
  );
};

export default ApplyLeave;
