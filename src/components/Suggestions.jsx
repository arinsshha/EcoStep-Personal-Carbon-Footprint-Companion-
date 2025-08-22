import React from "react";
import "../styles/ui.css";

export default function Suggestions({ suggestions }){
  return (
    <div className="card">
      <h3 className="section-title">Smart Suggestions</h3>
      <ul className="list">
        {suggestions.map((s, i)=>(
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
}
