import React from "react";

const ExportButton = ({ onExport, label = "Export PDF" }) => (
  <button onClick={onExport} className="export-button">
    {label}
  </button>
);

export default ExportButton;
