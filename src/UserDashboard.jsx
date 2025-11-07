import React, { useState } from "react";

// Mock data for professionals — extend as needed!
const professionals = [
  {
    name: "Sarah Johnson",
    role: "Senior Graphic Designer",
    location: "New York, NY",
    rating: 4.9,
    reviews: 47,
    price: 75,
    available: "now",
    time: "2 hours",
    badges: ["Premium Verified", "Pro Plus"],
    skills: ["Adobe Creative Suite", "Brand Design", "Logo Design", "Print Design", "Web Design"],
    about: "Creative graphic designer with 8+ years of experience in brand identity and digital design. Specialized in creating visual solutions for businesses.",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    profile: {
      badges: ["Premium Verified", "Pro Plus"],
      skills: ["Adobe Creative Suite", "Brand Design", "Logo Design", "Print Design", "Web Design"],
      verification: "Premium Verified",
      projects: 47,
      response: "Usually within 2 hours",
      experiences: [
        { title: "E-commerce Website Redesign", desc: "Complete redesign for online fashion store", img: "https://i.imgur.com/nGGZ8gA.png" },
        { title: "Brand Identity Package", desc: "Logo and brand guidelines for tech startup", img: "https://i.imgur.com/4V1ceFh.png" },
        { title: "Mobile App UI Design", desc: "User interface design for fitness tracking app", img: "https://i.imgur.com/21l4F49.png" }
      ]
    }
  },
  {
    name: "Mike Chen",
    role: "Full Stack Developer",
    location: "San Francisco, CA",
    rating: 4.8,
    reviews: 32,
    price: 95,
    available: "in 2 days",
    time: "1 hour",
    badges: ["Enterprise Verified", "Pro Elite"],
    skills: ["React", "Nodejs", "Python"],
    about: "Experienced full-stack developer specializing in modern web applications.",
    avatar: "",
    profile: {
      badges: ["Enterprise Verified", "Pro Elite"],
      skills: ["React", "Nodejs", "Python"],
      verification: "Enterprise Verified",
      projects: 32,
      response: "Usually within 4 hours",
      experiences: []
    }
  },
  {
    name: "Emily Davis",
    role: "Content Marketing Strategist",
    location: "Austin, TX",
    rating: 4.7,
    reviews: 28,
    price: 60,
    available: "now",
    time: "now",
    badges: ["Verified", "Pro Plus"],
    skills: ["Content Strategy", "SEO", "Social Media"],
    about: "Strategic content marketer with proven track record.",
    avatar: "",
    profile: {
      badges: ["Verified", "Pro Plus"],
      skills: ["Content Strategy", "SEO", "Social Media"],
      verification: "Verified",
      projects: 28,
      response: "Usually within 3 hours",
      experiences: []
    }
  }
  // Add more professionals for 6+ grid!
];

const categories = [
  "All Categories",
  "Design & Creative",
  "Development & IT",
  "Marketing & Sales",
  "Writing & Content",
  "Business & Consulting"
];

const profileTabs = ["Portfolio", "Reviews", "Experience", "About"];

export default function UserDashboard() {
  // Modal state
  const [activeProfile, setActiveProfile] = useState(null);

  // Dropdown state
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);

  // Modal tabs
  const [modalTab, setModalTab] = useState(profileTabs[0]);

  // For closing modal on outside click
  const handleBackdropClick = (e) => {
    if (e.target.id === "profile-modal-backdrop") setActiveProfile(null);
  };
  const closeDropdownOnBlur = () => setTimeout(()=>setCategoryOpen(false), 100);

  return (
    <div className="relative">
      {/* Headers */}
      <section className="w-full bg-white py-8">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-3xl font-extrabold text-center mb-2 tracking-tight">Find the Perfect Professional for Your Project</h1>
          <div className="text-center text-gray-600 mb-4">Connect with verified experts across design, development, marketing, and more</div>
          {/* Search bar and category dropdown */}
          <div className="flex justify-center gap-2 mb-4">
            <input className="border rounded-lg px-4 py-2 w-96 text-base"
              placeholder="Search by skill, name, or service..." />
            {/* Categories Dropdown */}
            <div className="relative">
              <button
                className="border rounded-lg px-4 py-2 bg-white flex items-center gap-2 min-w-[160px] text-left"
                onClick={() => setCategoryOpen((open) => !open)}
                onBlur={closeDropdownOnBlur}
                type="button"
              >
                {selectedCategory}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                  strokeWidth={2} stroke="currentColor" className="w-4 h-4 ml-auto">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {categoryOpen && (
                <div className="absolute z-10 w-full bg-white rounded-lg border shadow py-1 mt-1">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      className={`block px-4 py-2 w-full text-left hover:bg-gray-100 transition ${
                        selectedCategory===cat ? "text-gray-900 font-bold" : "text-gray-700"
                      }`}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setCategoryOpen(false);
                      }}
                    >{cat}</button>
                  ))}
                </div>
              )}
            </div>
            <button className="bg-gray-900 text-white rounded-lg px-4 py-2 font-semibold ml-2">Search</button>
          </div>
          {/* Statistic counts */}
          <div className="flex justify-center gap-8 my-3 text-gray-700">
            <div className="flex flex-col items-center">
              <span className="font-bold text-xl">2,847</span>
              <span className="text-xs text-gray-500">Active Users</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-bold text-xl">892</span>
              <span className="text-xs text-gray-500">Professionals</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-bold text-xl">1,234</span>
              <span className="text-xs text-gray-500">Projects Completed</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-bold text-xl">4.8</span>
              <span className="text-xs text-gray-500">Average Rating</span>
            </div>
          </div>
        </div>
      </section>
      {/* Professionals GRID */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="mb-6 text-lg font-bold">6 Professionals Found</div>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {professionals.map((pro, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-lg p-5 flex flex-col h-full border border-gray-100">
              {/* Card header */}
              <div className="flex items-center gap-4 mb-2">
                {pro.avatar ? (
                  <img src={pro.avatar} alt={pro.name} className="w-14 h-14 rounded-full object-cover" />
                ) : (
                  <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center text-lg font-bold">
                    {pro.name.split(" ").map(w=>w[0]).join("")}
                  </div>
                )}
                <div>
                  <div className="font-semibold text-base">{pro.name}</div>
                  <div className="text-gray-500 text-sm">{pro.role}</div>
                  <div className="flex items-center text-xs text-gray-400">
                    <span className="mr-1">{pro.location}</span>
                    <span className="text-yellow-500 ml-2">★ {pro.rating}</span>
                    <span className="text-gray-400 ml-1">({pro.reviews})</span>
                  </div>
                </div>
              </div>
              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-1">
                {pro.badges.map((b, i) => (
                  <span key={i} className={`px-2 py-0.5 rounded-full text-xs font-medium
                    ${b === "Premium Verified" && "bg-green-100 text-green-700"}
                    ${b === "Pro Plus" && "bg-purple-100 text-purple-700"}
                    ${b === "Enterprise Verified" && "bg-orange-100 text-orange-700"}
                    ${b === "Pro Elite" && "bg-pink-100 text-pink-700"}
                    ${b === "Verified" && "bg-blue-100 text-blue-700"}
                  `}>{b}</span>
                ))}
              </div>
              {/* Skills */}
              <div className="flex flex-wrap gap-2 my-1">
                {pro.skills.map((sk, i) => (
                  <span key={i} className="bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded text-xs font-semibold">{sk}</span>
                ))}
                {pro.skills.length < 5 &&
                  <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs font-semibold">+2 more</span>
                }
              </div>
              {/* Availability */}
              <div className="flex items-center gap-4 my-1">
                <span className="text-green-600 font-bold">${pro.price}/hr</span>
                <span className="text-xs text-green-700">{pro.time}</span>
                <span className="text-xs text-gray-600">{pro.available && ("Available " + pro.available)}</span>
              </div>
              <div className="text-gray-700 text-sm mt-1 mb-3">{pro.about}</div>
              {/* Actions */}
              <div className="flex gap-2 mt-auto">
                <button className="border border-gray-900 rounded-lg px-4 py-1 font-semibold"
                  onClick={() => { setActiveProfile(pro); setModalTab(profileTabs[0]); }}
                >View Profile</button>
                <button className="bg-gray-900 text-white rounded-lg px-4 py-1 font-semibold">Hire Now</button>
              </div>
            </div>
          ))}
        </div>
      </main>
      {/* Footer/CTA */}
      <footer className="bg-gray-900 text-white py-10 mt-10 text-center">
        <div className="text-2xl font-bold mb-2">Ready to Get Started?</div>
        <div className="mb-4">Join thousands of satisfied clients who found their perfect professional match.</div>
        <div>
          <button className="bg-white text-gray-900 px-6 py-2 rounded-lg font-bold mr-4">Post Your Project</button>
          <button className="border-2 border-white px-6 py-2 rounded-lg font-bold">Browse Professionals</button>
        </div>
      </footer>
      {/* --- Profile Modal --- */}
      {activeProfile && (
        <div
          id="profile-modal-backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40"
          onClick={handleBackdropClick}
        >
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full mx-2 p-8 relative animate-fadein overflow-y-auto max-h-[90vh]">
            <button className="absolute top-3 right-3 text-xl" onClick={()=>setActiveProfile(null)}>&#10005;</button>
            <h2 className="font-bold text-xl mb-1">Professional Profile</h2>
            <div className="flex gap-4 items-center mb-2">
              {activeProfile.avatar ? (
                <img src={activeProfile.avatar} alt={activeProfile.name} className="w-14 h-14 rounded-full object-cover" />
              ) : (
                <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center text-lg font-bold">
                  {activeProfile.name.split(" ").map(w=>w[0]).join("")}
                </div>
              )}
              <div>
                <div className="font-bold text-lg">{activeProfile.name}</div>
                <div className="text-gray-600">{activeProfile.role}</div>
                <div className="flex gap-2 my-1">
                  {activeProfile.badges.map((b, i) => (
                    <span key={i} className={`px-2 py-0.5 rounded-full text-xs font-medium
                      ${b === "Premium Verified" && "bg-green-100 text-green-700"}
                      ${b === "Pro Plus" && "bg-purple-100 text-purple-700"}
                      ${b === "Enterprise Verified" && "bg-orange-100 text-orange-700"}
                      ${b === "Pro Elite" && "bg-pink-100 text-pink-700"}
                      ${b === "Verified" && "bg-blue-100 text-blue-700"}
                    `}>{b}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="text-sm text-gray-500 mb-1">
              <span>{activeProfile.location}</span> ·
              <span className="text-yellow-500 ml-1">★ {activeProfile.rating}</span>
              <span className="text-gray-400 ml-1">({activeProfile.reviews} reviews)</span>
              <span className="ml-2 text-green-700">${activeProfile.price}/hr</span>
            </div>
            <div className="flex gap-3 text-xs mb-2">
              <span className="text-green-700">Available {activeProfile.available}</span>
              <span className="text-green-700">{activeProfile.time}</span>
            </div>
            <div className="mb-2 text-gray-700">{activeProfile.about}</div>
            <div className="flex gap-2 mb-4">
              <button className="bg-gray-900 text-white rounded-lg px-5 py-2 font-semibold">Hire Now</button>
              <button className="border border-gray-900 rounded-lg px-5 py-2 font-semibold">Send Message</button>
            </div>
            {/* Skills & Expertise */}
            <div className="mb-3">
              <div className="font-bold text-base mb-2">Skills & Expertise</div>
              <div className="flex flex-wrap gap-2 mb-2">
                {activeProfile.profile.skills.map((sk, i) => (
                  <span key={i} className="bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded text-xs font-semibold">{sk}</span>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-3 mb-3">
                <div className="bg-white rounded-md border px-2 py-2 flex flex-col items-center">
                  <span className="font-bold text-gray-700 text-xs mb-1">Verification Status</span>
                  <span className="text-green-700 text-xs font-bold">{activeProfile.profile.verification}</span>
                </div>
                <div className="bg-white rounded-md border px-2 py-2 flex flex-col items-center">
                  <span className="font-bold text-gray-700 text-xs mb-1">Projects Completed</span>
                  <span className="text-gray-900 text-xs font-bold">{activeProfile.profile.projects} successful projects</span>
                </div>
                <div className="bg-white rounded-md border px-2 py-2 flex flex-col items-center">
                  <span className="font-bold text-gray-700 text-xs mb-1">Response Time</span>
                  <span className="text-gray-900 text-xs font-bold">{activeProfile.profile.response}</span>
                </div>
              </div>
            </div>
            {/* Modal Tabs & Content */}
            <div className="mb-3">
              <div className="flex gap-3 mb-2">
                {profileTabs.map(tab => (
                  <button
                    key={tab}
                    onClick={()=>setModalTab(tab)}
                    className={`px-4 py-1 rounded-lg font-medium text-sm ${modalTab===tab?'bg-gray-900 text-white':'bg-gray-100 text-gray-900'}`}
                  >{tab}</button>
                ))}
              </div>
              <div>
                {modalTab === "Portfolio" && (
                  <div className="grid grid-cols-2 gap-3">
                    {activeProfile.profile.experiences.length === 0 && (
                      <div className="col-span-2 text-center text-gray-400 text-sm py-3">No portfolio entries yet.</div>
                    )}
                    {activeProfile.profile.experiences.map((ex, i) => (
                      <div key={i} className="bg-gray-50 rounded-md border px-2 py-2 flex flex-col items-center">
                        <img src={ex.img} alt={ex.title} className="w-20 h-14 object-cover rounded" />
                        <div className="font-bold text-sm mt-1">{ex.title}</div>
                        <div className="text-xs text-gray-600">{ex.desc}</div>
                      </div>
                    ))}
                  </div>
                )}
                {modalTab === "Reviews" && (
                  <div className="text-gray-500 py-8 text-center text-xs">No reviews yet.</div>
                )}
                {modalTab === "Experience" && (
                  <div className="text-gray-500 py-8 text-center text-xs">Experience details coming soon.</div>
                )}
                {modalTab === "About" && (
                  <div className="text-gray-800 py-8 text-center text-sm">{activeProfile.about}</div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
