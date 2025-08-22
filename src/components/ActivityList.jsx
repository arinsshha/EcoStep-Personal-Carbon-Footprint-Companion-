import React from "react";

export default function ActivityList({ activities }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h3 className="text-lg font-bold mb-2">Recent Activities</h3>
      <ul className="space-y-2">
        {activities.map((act, idx) => (
          <li key={idx} className="flex justify-between">
            <span>{act.type}</span>
            <span className="text-green-600">- {act.co2} kg CO₂</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
