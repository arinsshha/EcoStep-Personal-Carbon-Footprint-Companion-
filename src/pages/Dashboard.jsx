import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import KPICards from "../components/KPICards";
import WeeklyChart from "../charts/WeeklyChart";
import CategoryChart from "../charts/CategoryChart";
import ActivityList from "../components/ActivityList";
import Suggestions from "../components/Suggestions";
import Badges from "../components/Badges";
import mockData from "../data/mockData";
import "../styles/ui.css";

// 1. Accept onLogout and user as props here
export default function Dashboard({ onLogout, user }) {
  return (
    <div className="app">
      {/* 2. Pass those props down to the Navbar */}
      <Navbar onLogout={onLogout} user={user} />
      
      <div className="main">
        {/* 3. Pass the onLogout prop to the Sidebar */}
        <Sidebar onLogout={onLogout} /> 
        <div className="content">
          <div className="kpis">{/* KPI strip already styled inside component */}</div>
          <KPICards data={mockData.kpis} />

          <div className="grid two mt">
            <WeeklyChart data={mockData.weekly} />
            <CategoryChart data={mockData.categories} />
          </div>

          <div className="mt">
            <ActivityList activities={mockData.activities} />
          </div>

          <div className="grid two mt">
            <Suggestions suggestions={mockData.suggestions} />
            <Badges badges={mockData.badges} />
          </div>
        </div>
      </div>
    </div>
  );
}