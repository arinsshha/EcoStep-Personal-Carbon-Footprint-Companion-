import React from "react";
import "../styles/ui.css";

export default function ActivityList({ activities }){
  return (
    <div className="card">
      <h3 className="section-title">Recent Activities</h3>
      <ul className="list">
        {activities.map((a, i)=>(
          <li key={i}>
            <span>{a.type}</span>
            <span className="tag">{a.co2} kg CO₂</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
