import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function FileGrievance() {
  const [message, setMessage] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const language = location.state?.language || "English";

  const texts = {
    English: {
      title: "File a Grievance",
      desc: "Submit your legal complaint or issue for review.",
      placeholder: "Describe your grievance here...",
      button: "Submit",
      back: "Back",
    },
    Telugu: {
      title: "ఫిర్యాదు దాఖలు చేయండి",
      desc: "మీ చట్టపరమైన ఫిర్యాదును సమర్పించండి.",
      placeholder: "ఇక్కడ మీ ఫిర్యాదును వ్రాయండి...",
      button: "సమర్పించండి",
      back: "వాపసు",
    },
  };

  const t = texts[language];

  return (
    <div className="min-h-screen bg-[#ffffff] p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-black mb-4">{t.title}</h1>
      <p className="text-black mb-6 text-center max-w-md">{t.desc}</p>

      <textarea
        placeholder={t.placeholder}
        className="w-full max-w-md p-3 rounded-lg border border-gray-300 mb-4 h-40"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      ></textarea>

      <button className="bg-blue-200 text-gray-800 px-6 py-2 rounded-lg mb-4">
        {t.button}
      </button>

      <button
        onClick={() => navigate("/home", { state: { language } })}
        className="text-white underline"
      >
        {t.back}
      </button>
    </div>
  );
}
