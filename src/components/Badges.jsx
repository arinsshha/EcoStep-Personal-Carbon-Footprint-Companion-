import React from "react";
import "../styles/ui.css";

export default function Badges({ badges }){
  return (
    <div className="card">
      <h3 className="section-title">Your Badges</h3>
      <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
        {badges.map((b,i)=>(
          <span key={i} className="tag">{b}</span>
        ))}
      </div>
    </div>
  );
}
