import React, { useState } from "react";
import { validateDataset } from "../../api/datasets";

const ValidateDataset = () => {
  const [datasetId, setDatasetId] = useState("");

  const handleValidate = async () => {
    try {
      await validateDataset(datasetId);
      alert("Dataset validated successfully!");
    } catch (error) {
      console.error(error);
      alert("Error validating dataset");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Validate Dataset</h2>
      <input
        type="number"
        placeholder="Dataset ID"
        value={datasetId}
        onChange={(e) => setDatasetId(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <button
        onClick={handleValidate}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Validate
      </button>
    </div>
  );
};

export default ValidateDataset;
