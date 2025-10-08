import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function FindLawyer() {
  const location = useLocation();
  const navigate = useNavigate();
  const language = location.state?.language || "English";

  const texts = {
    English: {
      title: "Find a Lawyer",
      desc: "Search for verified legal experts near you to get professional legal help.",
      placeholder: "Enter city or specialization...",
      button: "Search",
      back: "Back",
    },
    Telugu: {
      title: "లాయర్‌ను కనుగొనండి",
      desc: "మీ ప్రాంతంలో ధృవీకరించబడిన న్యాయ నిపుణులను కనుగొనండి.",
      placeholder: "నగరం లేదా నిపుణతను నమోదు చేయండి...",
      button: "శోధించండి",
      back: "వాపసు",
    },
  };

  const t = texts[language];

  const [search, setSearch] = useState("");

  const lawyers = [
    { name: "Adv. Ramesh Kumar", city: "Hyderabad", specialization: "Criminal Law", avatar: "https://i.pravatar.cc/100?img=10" },
    { name: "Adv. Priya Singh", city: "Mumbai", specialization: "Family Law", avatar: "https://i.pravatar.cc/100?img=11" },
    { name: "Adv. Arjun Rao", city: "Bangalore", specialization: "Property Law", avatar: "https://i.pravatar.cc/100?img=12" },
    { name: "Adv. Neha Sharma", city: "Delhi", specialization: "Corporate Law", avatar: "https://i.pravatar.cc/100?img=13" },
    { name: "Adv. Suresh Patel", city: "Ahmedabad", specialization: "Constitutional Law", avatar: "https://i.pravatar.cc/100?img=14" },
  ];

  const filteredLawyers = lawyers.filter(
    (lawyer) =>
      lawyer.name.toLowerCase().includes(search.toLowerCase()) ||
      lawyer.city.toLowerCase().includes(search.toLowerCase()) ||
      lawyer.specialization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white p-6">
      {/* Header */}
      <h1 className="text-3xl font-bold text-[#E89F71] mb-2">{t.title}</h1>
      <p className="text-gray-700 mb-6 text-center max-w-md">{t.desc}</p>

      {/* Search Bar */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder={t.placeholder}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md p-3 rounded-lg border-2 border-gray-200 focus:outline-none focus:border-blue-300 shadow-sm"
        />
      </div>

      {/* Lawyers List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredLawyers.map((lawyer, idx) => (
          <div
            key={idx}
            className="flex items-center p-4 bg-white rounded-xl shadow hover:shadow-lg transition"
          >
            <img
              src={lawyer.avatar}
              alt={lawyer.name}
              className="w-16 h-16 rounded-full border-2 border-blue-200"
            />
            <div className="ml-4">
              <h2 className="text-xl font-semibold text-gray-800">{lawyer.name}</h2>
              <p className="text-gray-600">{lawyer.city}</p>
              <p className="text-blue-600 font-medium">{lawyer.specialization}</p>
            </div>
          </div>
        ))}

        {filteredLawyers.length === 0 && (
          <p className="text-gray-500 col-span-full text-center mt-6">
            No lawyers found.
          </p>
        )}
      </div>

      {/* Buttons */}
      <div className="flex justify-center mt-6 space-x-4">
        <button
          className="bg-blue-200 hover:bg-blue-300 text-gray-800 font-semibold px-6 py-2 rounded-lg shadow"
        >
          {t.button}
        </button>
        <button
          onClick={() => navigate("/home", { state: { language } })}
          className="bg-[#E89F71] hover:bg-[#d5845a] text-white font-semibold px-6 py-2 rounded-lg shadow"
        >
          {t.back}
        </button>
      </div>
    </div>
  );
}
