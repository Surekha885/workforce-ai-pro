import React from "react";

const Card = ({ title, children }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">
      <h3 className="text-lg font-bold text-indigo-700 mb-2">{title}</h3>
      {children}
    </div>
  );
};

export default Card;
