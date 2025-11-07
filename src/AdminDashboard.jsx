import React, { useState } from "react";

const adminStats = [
  { label: "Total Users", value: "2,847", change: "+12%" },
  { label: "Active Professionals", value: "892", change: "+8%" },
  { label: "Completed Jobs", value: "1,234", change: "+23%" },
  { label: "Platform Rating", value: "4.8", change: "+0.2" }
];
const adminSectionTabs = [
  "Pending Verifications", "Support Issues", "User Management", "Service Categories"
];
const adminTopTabs = ["Analytics", "Management", "Settings"];
const adminVerifications = [
  {
    name: "Alex Rodriguez", profession: "Mobile App Developer", verification: "Basic",
    documents: ["ID", "Portfolio"], submitted: "2 hours ago"
  },
  {
    name: "Jordan Smith", profession: "Graphic Designer", verification: "Premium",
    documents: ["ID", "Certifications", "Portfolio", "References"], submitted: "4 hours ago"
  },
  {
    name: "Taylor Wilson", profession: "Content Writer", verification: "Basic",
    documents: ["ID", "Writing Samples"], submitted: "1 day ago"
  }
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState(adminSectionTabs[0]);
  const [topTab, setTopTab] = useState(adminTopTabs[1]);
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Admin Dashboard</h2>
        <div className="flex gap-2">
          {adminTopTabs.map(tab => (
            <button
              key={tab}
              onClick={() => setTopTab(tab)}
              className={`px-4 py-1 rounded-lg text-sm font-medium transition-all border-2
                ${topTab === tab ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-800 border-transparent"}
                hover:bg-gray-100`}
            >{tab}</button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mb-4">
        {adminStats.map((stat) => (
          <div key={stat.label} className="bg-white rounded shadow p-4 flex flex-col items-start border border-gray-100">
            <div className="text-gray-500 font-medium">{stat.label}</div>
            <div className="text-2xl font-extrabold mt-2">{stat.value}</div>
            <div className="text-green-500 text-sm font-bold mt-1">{stat.change}</div>
          </div>
        ))}
      </div>
      <div className="flex gap-2 mb-6 flex-wrap">
        {adminSectionTabs.map(tab => (
          <button key={tab}
            className={`px-4 py-1 rounded font-semibold text-sm transition
              ${activeTab===tab?"bg-gray-900 text-white":"bg-gray-100 text-gray-800 hover:bg-gray-200"}`}
            onClick={()=>setActiveTab(tab)}
          >{tab}</button>
        ))}
      </div>
      <div className="bg-white rounded-xl p-5 shadow border border-gray-100">
        <div className="font-bold text-lg mb-3">Professional Verifications</div>
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="text-gray-600 border-b">
              <th className="pb-2">Professional</th>
              <th className="pb-2">Profession</th>
              <th className="pb-2">Verification Level</th>
              <th className="pb-2">Documents</th>
              <th className="pb-2">Submitted</th>
              <th className="pb-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {adminVerifications.map((p, idx) => (
              <tr key={idx} className="border-b last:border-b-0">
                <td className="py-3">{p.name}</td>
                <td className="py-3">{p.profession}</td>
                <td className="py-3">{p.verification}</td>
                <td className="py-3">
                  {p.documents.map((doc, d) => (
                    <span key={d} className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded text-xs font-bold mr-2">{doc}</span>
                  ))}
                </td>
                <td className="py-3">{p.submitted}</td>
                <td className="py-3">
                  <button className="bg-gray-200 text-gray-900 px-3 py-1 rounded mr-2 font-semibold text-xs">Review</button>
                  <button className="bg-gray-900 text-white px-3 py-1 rounded font-semibold text-xs mr-2">Approve</button>
                  <button className="bg-red-500 text-white px-3 py-1 rounded font-semibold text-xs">Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
