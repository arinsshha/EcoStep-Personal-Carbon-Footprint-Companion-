import React from "react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-green-700 text-white hidden md:flex flex-col p-6 space-y-4">
      <h2 className="text-2xl font-bold">EcoStep</h2>
      <nav className="flex flex-col space-y-2">
        <a href="#" className="hover:bg-green-600 rounded p-2">Dashboard</a>
        <a href="#" className="hover:bg-green-600 rounded p-2">Activities</a>
        <a href="#" className="hover:bg-green-600 rounded p-2">Rewards</a>
        <a href="#" className="hover:bg-green-600 rounded p-2">Community</a>
      </nav>
    </aside>
  );
}
