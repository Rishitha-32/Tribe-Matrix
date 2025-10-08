import React from "react";
import { useNavigate } from "react-router-dom";

export default function ThemedPage({ title, children, language, bgColor }) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen p-6" style={{ backgroundColor: bgColor }}>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">{title}</h1>
        <div>
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded-lg mr-2 hover:bg-blue-600"
          >
            🤖 Talk
          </button>
          <button
            className="px-4 py-2 bg-blueGray-500 text-white rounded-lg hover:bg-blueGray-600"
            onClick={() => navigate("/login", { state: { language } })}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Content */}
      {children}
    </div>
  );
}
