import React, { useState } from "react";
import { deleteDocument } from "../../api/documents";

const DeleteDocument = () => {
  const [documentId, setDocumentId] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await deleteDocument(documentId);
    alert("Document deleted successfully!");
  };

  return (
    <div className="p-8 bg-gradient-to-r from-red-50 to-pink-100 min-h-screen">
      <h2 className="text-2xl font-bold text-red-700 mb-6">🗑️ Delete Document</h2>
      <form
        onSubmit={handleSubmit}
        className="space-y-4 max-w-md mx-auto bg-white p-6 rounded-xl shadow-lg"
      >
        <input
          type="number"
          placeholder="Document ID"
          className="w-full border p-2 rounded"
          onChange={(e) => setDocumentId(e.target.value)}
        />
        <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
          Delete
        </button>
      </form>
    </div>
  );
};

export default DeleteDocument;
