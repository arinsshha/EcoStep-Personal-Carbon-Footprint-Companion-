import React from "react";
import "../styles/ui.css";

export default function KPICards({ data }){
  return (
    <div className="kpis">
      {data.map((k, i)=>(
        <div className="kpi" key={i}>
          <div className="label">{k.label}</div>
          <div className="value">{k.value}</div>
        </div>
      ))}
    </div>
  );
}
