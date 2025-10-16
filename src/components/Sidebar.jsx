import React from "react";
import { Link, useLocation } from "react-router-dom";
import "../styles/ui.css";

// 1. Accept { onLogout } as a prop
export default function Sidebar({ onLogout }){ 
  const { pathname } = useLocation();
  return (
    <aside className="sidebar">
      <h2>Menu</h2>
      <nav className="nav">
        <Link className={pathname==='/'?'active':''} to="/">Dashboard</Link>
        <Link className={pathname==='/products'?'active':''} to="/products">Products</Link>
        <Link className={pathname==='/orders'?'active':''} to="/orders">Orders</Link>
        <Link className={pathname==='/settings'?'active':''} to="/settings">Settings</Link>
        
        {/* 2. Add the logout button here */}
        <button 
          onClick={onLogout} 
          className="logout-button-sidebar"
        >
          Log Out
        </button>
        
      </nav>
    </aside>
  );
}