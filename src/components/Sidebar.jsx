
import React, { useState } from "react";
import {
  Menu,
  X,
  LayoutDashboard,
  CarFront,
  ClipboardList,
  LogOut,
  ChartColumn,
  Settings,
  ParkingCircle,
} from "lucide-react";

import "./Sidebar.css";

function Sidebar({ activePage, setActivePage }) {
  const [isOpen, setIsOpen] = useState(true);

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Vehicle Entry", icon: CarFront },
    { name: "Vehicle Records", icon: ClipboardList },
    { name: "Vehicle Exit", icon: LogOut },
    { name: "Reports", icon: ChartColumn },
    { name: "Settings", icon: Settings },
  ];

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      alert("Logout successful!");
    }
  };

  return (
    <>
      {/* Hamburger Button */}
      <button
        className="sidebar-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? "open" : "closed"}`}>

        {/* Logo */}
        <div className="sidebar-logo">
          <ParkingCircle size={30} />
          {isOpen && <h2>ParkEase</h2>}
        </div>

        <p className="sidebar-subtitle">
          {isOpen ? "Society Parking Management" : ""}
        </p>

        {/* Navigation */}
        <nav className="sidebar-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`sidebar-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => setActivePage(item.name)}
                title={!isOpen ? item.name : ""}
              >
                <Icon size={21} />
                {isOpen && <span>{item.name}</span>}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="sidebar-bottom">
          <button
            className="sidebar-item logout"
            onClick={handleLogout}
            title={!isOpen ? "Logout" : ""}
          >
            <LogOut size={21} />
            {isOpen && <span>Logout</span>}
          </button>
        </div>

      </aside>
    </>
  );
}

export default Sidebar;
