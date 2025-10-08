import React from "react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  const selectLanguage = (lang) => {
    navigate("/login", { state: { language: lang } });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">Tribal Matrix</h1>
      <p className="text-gray-500 mb-8">
        Select your preferred language
      </p>

      <div className="flex space-x-4">
        <button
          onClick={() => selectLanguage("English")}
          className="px-6 py-3 bg-yellow-200 rounded-lg font-bold hover:bg-yellow-300"
        >
          English
        </button>
        <button
          onClick={() => selectLanguage("Telugu")}
          className="px-6 py-3 bg-blue-200 rounded-lg font-bold hover:bg-blue-300"
        >
          తెలుగు
        </button>
      </div>
    </div>
  );
}
