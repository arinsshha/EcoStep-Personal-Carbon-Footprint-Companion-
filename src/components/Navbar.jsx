import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-green-600">EcoStep Dashboard</h1>
      <button className="bg-green-500 text-white px-4 py-2 rounded-lg shadow">
        Log Activity
      </button>
    </nav>
  );
}
