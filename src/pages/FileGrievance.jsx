import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { createGrievance } from "../utils/grievances";

export default function FileGrievance() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(null);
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
      emptyError: "Please describe your grievance before submitting.",
      success: "Grievance submitted successfully. Save your reference ID:",
      track: "Track Grievance",
    },
    Telugu: {
      title: "ఫిర్యాదు దాఖలు చేయండి",
      desc: "మీ చట్టపరమైన ఫిర్యాదును సమర్పించండి.",
      placeholder: "ఇక్కడ మీ ఫిర్యాదును వ్రాయండి...",
      button: "సమర్పించండి",
      back: "వాపసు",
      emptyError: "సమర్పించే ముందు మీ ఫిర్యాదును వ్రాయండి.",
      success: "ఫిర్యాదు విజయవంతంగా సమర్పించబడింది. మీ రిఫరెన్స్ ID సేవ్ చేయండి:",
      track: "ఫిర్యాదును ట్రాక్ చేయండి",
    },
  };

  const t = texts[language];

  const handleSubmit = () => {
    if (!message.trim()) {
      setError(t.emptyError);
      setSubmitted(null);
      return;
    }
    setError("");
    setSubmitted(createGrievance(message));
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-white p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-black mb-4">{t.title}</h1>
      <p className="text-black mb-6 text-center max-w-md">{t.desc}</p>

      <textarea
        placeholder={t.placeholder}
        className="w-full max-w-md p-3 rounded-lg border border-gray-300 mb-4 h-40"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      {error && <p className="text-red-600 mb-4 text-center">{error}</p>}

      {submitted && (
        <div className="w-full max-w-md bg-green-50 border border-green-300 rounded-lg p-4 mb-4 text-center">
          <p className="text-green-800">{t.success}</p>
          <p className="font-bold text-lg mt-1">{submitted.id}</p>
          <button
            onClick={() =>
              navigate("/track-grievance", { state: { language } })
            }
            className="text-blue-700 underline mt-2"
          >
            {t.track}
          </button>
        </div>
      )}

      <button
        onClick={handleSubmit}
        className="bg-blue-200 text-gray-800 px-6 py-2 rounded-lg mb-4 hover:bg-blue-300"
      >
        {t.button}
      </button>

      <button
        onClick={() => navigate("/home", { state: { language } })}
        className="text-blue-700 underline"
      >
        {t.back}
      </button>
    </div>
  );
}
