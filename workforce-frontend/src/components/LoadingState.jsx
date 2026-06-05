import React from "react";

const LoadingState = ({ message = "Loading data..." }) => (
  <div className="loading-state">
    <span className="animate-pulse text-gray-500">{message}</span>
  </div>
);

export default LoadingState;
