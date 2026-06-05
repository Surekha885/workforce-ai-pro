import React, { useState } from "react";
import { uploadDataset } from "../../api/datasets";

const UploadDataset = () => {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      await uploadDataset(formData);
      alert("Dataset uploaded successfully!");
    } catch (error) {
      console.error(error);
      alert("Error uploading dataset");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Upload Dataset</h2>
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="border p-2 mb-2 w-full"
      />
      <button
        onClick={handleUpload}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Upload
      </button>
    </div>
  );
};

export default UploadDataset;
