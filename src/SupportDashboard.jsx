import React, { useState } from "react";

const supportStats = [
  { label: "Open Tickets", value: "23", icon: "🟦" },
  { label: "In Progress", value: "15", icon: "🟨" },
  { label: "Resolved Today", value: "8", icon: "✅" },
  { label: "High Priority", value: "3", icon: "❗" }
];
const supportSectionTabs = [
  "Support Tickets", "Live Chat", "Knowledge Base", "Reports"
];
const supportTickets = [
  { id: "T-001", user: "John Smith", userType: "Client", subject: "Payment not processed", priority: "high", status: "open", created: "2 hours ago", last: "30 min ago" },
  { id: "T-002", user: "Sarah Wilson", userType: "Professional", subject: "Profile verification stuck", priority: "medium", status: "in-progress", created: "4 hours ago", last: "1 hour ago" },
  { id: "T-003", user: "Mike Johnson", userType: "Client", subject: "Cannot access messaging", priority: "low", status: "waiting", created: "1 day ago", last: "6 hours ago" },
  { id: "T-004", user: "Lisa Brown", userType: "Professional", subject: "Incorrect earnings calculation", priority: "high", status: "open", created: "3 hours ago", last: "1 hour ago" }
];
const supportQuickActions = [
  { title: "Send Email", icon: "✉️" },
  { title: "Schedule Call", icon: "📞" },
  { title: "Escalate Ticket", icon: "⚠️" },
  { title: "Create FAQ", icon: "❓" }
];

export default function SupportDashboard() {
  const [activeTab, setActiveTab] = useState(supportSectionTabs[0]);
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Customer Support</h2>
        <div className="flex gap-2">
          <button className="bg-gray-100 text-gray-900 border rounded px-4 py-2">Filters</button>
          <button className="bg-gray-900 text-white rounded px-4 py-2 font-bold">New Ticket</button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mb-4">
        {supportStats.map((stat) => (
          <div key={stat.label} className="bg-white rounded shadow p-4 flex flex-col items-center border border-gray-100">
            <span className="text-3xl">{stat.icon}</span>
            <div className="font-extrabold text-xl mt-2">{stat.value}</div>
            <div className="text-gray-500 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>
      <div className="flex gap-2 mb-6 flex-wrap">
        {supportSectionTabs.map(tab => (
          <button key={tab}
            className={`px-4 py-1 rounded font-semibold text-sm transition
              ${activeTab===tab?"bg-gray-900 text-white":"bg-gray-100 text-gray-800 hover:bg-gray-200"}`}
            onClick={()=>setActiveTab(tab)}
          >{tab}</button>
        ))}
      </div>
      <div className="bg-white rounded-xl p-5 shadow border border-gray-100 mb-5">
        <div className="font-bold text-lg mb-3">Support Tickets</div>
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="text-gray-600 border-b">
              <th className="pb-2">Ticket ID</th>
              <th className="pb-2">User</th>
              <th className="pb-2">Subject</th>
              <th className="pb-2">Priority</th>
              <th className="pb-2">Status</th>
              <th className="pb-2">Created</th>
              <th className="pb-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {supportTickets.map((p, idx) => (
              <tr key={idx} className="border-b last:border-b-0">
                <td className="py-3">{p.id}</td>
                <td className="py-3">{p.user} <span className="text-xs text-gray-400 ml-1">{p.userType}</span></td>
                <td className="py-3">
                  {p.subject}
                  <div className="text-xs text-gray-400">{`Last response: ${p.last}`}</div>
                </td>
                <td className="py-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold shadow
                    ${p.priority==="high"?"bg-red-500 text-white":p.priority==="medium"?"bg-gray-900 text-white":"bg-gray-200 text-gray-900"}`}>
                    {p.priority}
                  </span>
                </td>
                <td className="py-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold shadow
                    ${p.status==="open"?"bg-red-500 text-white":p.status==="in-progress"?"bg-gray-900 text-white":"bg-gray-200 text-gray-900"}`}>
                    {p.status}
                  </span>
                </td>
                <td className="py-3">{p.created}</td>
                <td className="py-3">
                  <button className="bg-gray-200 text-gray-900 px-3 py-1 rounded mr-2 font-semibold text-xs">View</button>
                  <button className="bg-gray-900 text-white px-3 py-1 rounded font-semibold text-xs">Reply</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bg-white rounded-xl p-5 shadow border border-gray-100">
        <div className="font-bold text-lg mb-3">Quick Actions</div>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
          {supportQuickActions.map((action, idx) => (
            <div key={idx} className="bg-gray-50 rounded-lg flex flex-col items-center justify-center py-8 shadow border border-gray-100">
              <div className="text-3xl mb-2">{action.icon}</div>
              <div className="font-bold">{action.title}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
