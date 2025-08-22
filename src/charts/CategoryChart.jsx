import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import "../styles/ui.css";

const COLORS = ["#22c55e","#38bdf8","#f59e0b","#ef4444"];

export default function CategoryChart({ data }){
  return (
    <div className="card chart-card">
      <h3 className="section-title">By Category</h3>
      <div className="chart">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="category" cx="50%" cy="50%" outerRadius={90} label>
              {data.map((_, i)=><Cell key={i} fill={COLORS[i%COLORS.length]} />)}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
