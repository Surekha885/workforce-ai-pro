import React, { useState } from "react";
import { createDepartment } from "../../api/departments";

const DepartmentForm = () => {
  const [form, setForm] = useState({ name: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await createDepartment(form);
    alert("Department created: " + JSON.stringify(res.data));
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Add Department</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Department Name"
          className="w-full border p-2"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <button className="bg-blue-600 text-white px-4 py-2">Save</button>
      </form>
    </div>
  );
};

export default DepartmentForm;
