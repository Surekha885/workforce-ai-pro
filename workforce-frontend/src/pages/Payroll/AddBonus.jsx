import React, { useState } from "react";
import { addBonus } from "../../api/payroll";

const AddBonus = () => {
  const [form, setForm] = useState({ employee_id: "", amount: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await addBonus(form.employee_id, { amount: form.amount });
    alert("Bonus added successfully!");
  };

  return (
    <div className="p-8 bg-gradient-to-r from-yellow-50 to-orange-100 min-h-screen">
      <h2 className="text-2xl font-bold text-orange-700 mb-6">🎁 Add Bonus</h2>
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
          type="number"
          placeholder="Bonus Amount"
          className="w-full border p-2 rounded"
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />
        <button className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700">
          Add Bonus
        </button>
      </form>
    </div>
  );
};

export default AddBonus;
