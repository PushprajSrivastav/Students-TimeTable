import React from "react";

const MarksCard = ({ title, marks }) => {
  return (
    <div className="bg-white border-2 p-4 rounded-lg shadow">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-2xl font-bold text-blue-600">{marks}</p>
    </div>
  );
};

export default MarksCard;
