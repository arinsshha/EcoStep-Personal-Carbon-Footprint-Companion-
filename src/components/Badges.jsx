import React from "react";

export default function Badges({ badges }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h3 className="text-lg font-bold mb-2">Your Badges</h3>
      <div className="flex flex-wrap gap-3">
        {badges.map((b, idx) => (
          <span key={idx} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
            {b}
          </span>
        ))}
      </div>
    </div>
  );
}
