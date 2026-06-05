import React from "react";

const ReportCard = ({ title, count, icon }) => (
  <div className="card flex items-center justify-between">
    <div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-gray-500">{count} records</p>
    </div>
    {icon && <div className="text-3xl text-blue-600">{icon}</div>}
  </div>
);

export default ReportCard;
