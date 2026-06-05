import React from "react";

const ResponsivePreview = () => {
  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Responsive Preview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="card">Mobile View (sm)</div>
        <div className="card">Tablet View (md)</div>
        <div className="card">Desktop View (lg)</div>
      </div>
    </div>
  );
};

export default ResponsivePreview;
