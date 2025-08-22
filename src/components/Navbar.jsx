import React from "react";
import "../styles/ui.css";

export default function Navbar() {
  return (
    <div className="navbar">
      <div className="brand">
        <span>🌿</span>
        <span>EcoStep</span>
      </div>
      <div className="actions">
        <button className="btn">Sync</button>
        <button className="btn">Settings</button>
      </div>
    </div>
  );
}
