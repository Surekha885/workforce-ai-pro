import React, { useState } from "react";
import { uploadDocument } from "../../api/documents";

const UploadDocument = () => {
  const [form, setForm] = useState({ employee_id: "", file: null });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("employee_id", form.employee_id);
    formData.append("file", form.file);
    await uploadDocument(formData);
    alert("Document uploaded successfully!");
  };

  return (
    <div className="p-8 bg-gradient-to-r from-green-50 to-teal-100 min-h-screen">
      <h2 className="text-2xl font-bold text-teal-700 mb-6">📤 Upload Document</h2>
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
          type="file"
          className="w-full border p-2 rounded"
          onChange={(e) => setForm({ ...form, file: e.target.files[0] })}
        />
        <button className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700">
          Upload
        </button>
      </form>
    </div>
  );
};

export default UploadDocument;
