import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function TrackGrievance() {
  const location = useLocation();
  const navigate = useNavigate();
  const language = location.state?.language || "English";

  const texts = {
    English: {
      title: "Track Your Grievance",
      desc: "Check the current status of your grievance by entering your reference ID.",
      placeholder: "Enter grievance ID...",
      button: "Track",
      back: "Back",
    },
    Telugu: {
      title: "ఫిర్యాదు స్థితిని తెలుసుకోండి",
      desc: "మీ ఫిర్యాదుకు సంబంధించిన రిఫరెన్స్ ID నమోదు చేయండి.",
      placeholder: "ఫిర్యాదు ID నమోదు చేయండి...",
      button: "ట్రాక్ చేయండి",
      back: "వాపసు",
    },
  };

  const t = texts[language];

  return (
    <div className="min-h-screen bg-[#dcdcdc] p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-[#6a60f4] mb-4">{t.title}</h1>
      <p className="text-black mb-6 text-center max-w-md">{t.desc}</p>

      <input
        type="text"
        placeholder={t.placeholder}
        className="w-full max-w-md p-3 rounded-lg border border-gray-300 mb-4"
      />
      <button className="bg-blue-00 text-gray-800 px-6 py-2 rounded-lg mb-4">
        {t.button}
      </button>

      <button
        onClick={() => navigate("/home", { state: { language } })}
        className="text-black underline"
      >
        {t.back}
      </button>
    </div>
  );
}
