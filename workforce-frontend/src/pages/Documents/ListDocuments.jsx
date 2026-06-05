import React, { useState } from "react";
import { listDocuments } from "../../api/documents";

const ListDocuments = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [docs, setDocs] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await listDocuments(employeeId);
    setDocs(res.data);
  };

  return (
    <div className="p-8 bg-gradient-to-r from-blue-50 to-indigo-100 min-h-screen">
      <h2 className="text-2xl font-bold text-indigo-700 mb-6">📚 List Documents</h2>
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
          Get Documents
        </button>
      </form>
      <ul className="mt-6 space-y-2">
        {docs.map((d) => (
          <li key={d.id} className="bg-white p-4 rounded shadow">
            <p className="font-semibold">{d.file_name}</p>
            <p className="text-sm text-gray-500">
              Uploaded on {new Date(d.uploaded_at).toLocaleDateString()}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListDocuments;
