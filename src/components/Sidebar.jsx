import React from "react";
import { Link, useLocation } from "react-router-dom";
import "../styles/ui.css";

export default function Sidebar(){
  const { pathname } = useLocation();
  return (
    <aside className="sidebar">
      <h2>Menu</h2>
      <nav className="nav">
        <Link className={pathname==='/'?'active':''} to="/">Dashboard</Link>
        <Link className={pathname==='/products'?'active':''} to="/products">Products</Link>
        <Link className={pathname==='/orders'?'active':''} to="/orders">Orders</Link>
        <Link className={pathname==='/settings'?'active':''} to="/settings">Settings</Link>
      </nav>
    </aside>
  );
}
