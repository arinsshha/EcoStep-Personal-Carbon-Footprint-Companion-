import React from "react";

export default function KPICards({ data }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      {data.map((kpi, idx) => (
        <div key={idx} className="bg-white p-4 rounded-xl shadow text-center">
          <h3 className="text-gray-500">{kpi.label}</h3>
          <p className="text-2xl font-bold text-green-600">{kpi.value}</p>
        </div>
      ))}
    </div>
  );
}
