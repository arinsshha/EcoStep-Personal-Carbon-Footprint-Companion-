import React from "react";

export default function Suggestions({ suggestions }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h3 className="text-lg font-bold mb-2">Eco Suggestions</h3>
      <ul className="list-disc pl-6 space-y-1">
        {suggestions.map((s, idx) => (
          <li key={idx}>{s}</li>
        ))}
      </ul>
    </div>
  );
}
