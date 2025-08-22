import React from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import KPICards from "./components/KPICards";
import ActivityList from "./components/ActivityList";
import Suggestions from "./components/Suggestions";
import Badges from "./components/Badges";
import WeeklyChart from "./charts/WeeklyChart";
import CategoryChart from "./charts/CategoryChart";
import mockData from "./data/mockData";

export default function App() {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Navbar />
        <main className="p-6 space-y-6 overflow-y-auto">
          <KPICards data={mockData.kpis} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <WeeklyChart data={mockData.weekly} />
            <CategoryChart data={mockData.categories} />
          </div>
          <ActivityList activities={mockData.activities} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Suggestions suggestions={mockData.suggestions} />
            <Badges badges={mockData.badges} />
          </div>
        </main>
      </div>
    </div>
  );
}
