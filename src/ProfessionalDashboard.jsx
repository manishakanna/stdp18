import React, { useState } from "react";

const dashboardStats = [
  { label: "Total Earnings", value: "$12,450", change: "+18%" },
  { label: "Active Jobs", value: "8", change: "+2" },
  { label: "Client Reviews", value: "4.9", change: "+0.1" },
  { label: "Response Rate", value: "95%", change: "+3%" }
];
const sectionTabs = [
  "Active Jobs", "Messages", "My Services", "Profile Settings"
];
const activeProjects = [
  { client: "TechCorp Inc.", project: "Website Redesign", budget: "$2,500", deadline: "2024-01-15", status: "in-progress" },
  { client: "StartupXYZ", project: "Logo Design", budget: "$800", deadline: "2024-01-10", status: "review" },
  { client: "Local Restaurant", project: "Menu Design", budget: "$400", deadline: "2024-01-20", status: "in-progress" }
];

export default function ProfessionalDashboard() {
  const [activeTab, setActiveTab] = useState(sectionTabs[0]);
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Professional Dashboard</h2>
        <button className="bg-gray-900 text-white rounded px-4 py-2 font-bold text-sm">Edit Profile</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mb-4">
        {dashboardStats.map((stat) => (
          <div key={stat.label} className="bg-white rounded shadow p-4 flex flex-col items-start border border-gray-100">
            <div className="text-gray-500 font-medium">{stat.label}</div>
            <div className="text-2xl font-extrabold mt-2">{stat.value}</div>
            <div className="text-green-500 text-sm font-bold mt-1">{stat.change}</div>
          </div>
        ))}
      </div>
      <div className="flex gap-2 mb-6 flex-wrap">
        {sectionTabs.map(tab => (
          <button key={tab}
            className={`px-4 py-1 rounded font-semibold text-sm transition
              ${activeTab===tab?"bg-gray-900 text-white":"bg-gray-100 text-gray-800 hover:bg-gray-200"}`}
            onClick={()=>setActiveTab(tab)}
          >{tab}</button>
        ))}
      </div>
      <div className="bg-white rounded-xl p-5 shadow border border-gray-100">
        <h3 className="font-bold text-lg mb-3">Active Projects</h3>
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="text-gray-600 border-b">
              <th className="pb-2">Client</th>
              <th className="pb-2">Project</th>
              <th className="pb-2">Budget</th>
              <th className="pb-2">Deadline</th>
              <th className="pb-2">Status</th>
              <th className="pb-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {activeProjects.map((p, idx) => (
              <tr key={idx} className="border-b last:border-b-0">
                <td className="py-3">{p.client}</td>
                <td className="py-3">{p.project}</td>
                <td className="py-3">{p.budget}</td>
                <td className="py-3">{p.deadline}</td>
                <td className="py-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold shadow ${p.status === "in-progress" ? "bg-gray-900 text-white" : "bg-gray-200 text-gray-900"}`}>{p.status}</span>
                </td>
                <td className="py-3">
                  <button className="bg-gray-200 text-gray-900 px-3 py-1 rounded mr-2 font-semibold text-xs">View</button>
                  <button className="bg-gray-900 text-white px-3 py-1 rounded font-semibold text-xs">Update</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
