import React, { useState } from "react";
import UserDashboard from "./UserDashboard";
import ProfessionalDashboard from "./ProfessionalDashboard";
import AdminDashboard from "./AdminDashboard";
import SupportDashboard from "./SupportDashboard";

const navTabs = [
  { label: "User" },
  { label: "Professional" },
  { label: "Admin" },
  { label: "Support" }
];

export default function App() {
  const [selectedTab, setSelectedTab] = useState("User");
  return (
    <div>
      {/* Top Navbar */}
      <nav className="w-full bg-white border-b border-gray-200 flex items-center h-16 px-8 justify-between">
        <div className="text-xl font-extrabold select-none tracking-tight pl-2">ProConnect</div>
        <div className="flex gap-2">
          {navTabs.map(tab => (
            <button
              key={tab.label}
              onClick={() => setSelectedTab(tab.label)}
              className={`px-4 py-1 rounded-lg text-sm font-medium transition-all border-2
                ${selectedTab === tab.label ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-800 border-transparent"}
                hover:bg-gray-100`}
            >{tab.label}</button>
          ))}
          <span className="ml-4 text-xs px-2 py-1 rounded bg-gray-100 font-semibold select-none">Demo Mode</span>
        </div>
      </nav>
      {/* Render the dashboards */}
      {selectedTab === "User" && <UserDashboard />}
      {selectedTab === "Professional" && <ProfessionalDashboard />}
      {selectedTab === "Admin" && <AdminDashboard />}
      {selectedTab === "Support" && <SupportDashboard />}
    </div>
  );
}
