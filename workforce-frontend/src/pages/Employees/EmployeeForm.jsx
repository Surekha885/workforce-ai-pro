import React, { useState } from "react";
import { createEmployee } from "../../api/employees";

const EmployeeForm = () => {
  const [form, setForm] = useState({ name: "", designation: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await createEmployee(form);
    alert("Employee created: " + JSON.stringify(res.data));
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Add Employee</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Name" className="w-full border p-2"
          onChange={(e) => setForm({ ...form, name: e.target.value })}/>
        <input type="text" placeholder="Designation" className="w-full border p-2"
          onChange={(e) => setForm({ ...form, designation: e.target.value })}/>
        <button className="bg-blue-600 text-white px-4 py-2">Save</button>
      </form>
    </div>
  );
};

export default EmployeeForm;
