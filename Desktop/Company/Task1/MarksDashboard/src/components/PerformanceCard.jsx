import React from "react";

const PerformanceCard = ({ label, value }) => {
  return (
    <div className="bg-white border-2 p-4 rounded-lg">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="font-semibold">{value}</p>
    </div>
  );
};

export default PerformanceCard;