import React from "react";

const RecommendationCard = ({ title, description }) => (
  <div className="card">
    <h4 className="text-lg font-semibold mb-2">{title}</h4>
    <p className="text-gray-600">{description}</p>
  </div>
);

export default RecommendationCard;
