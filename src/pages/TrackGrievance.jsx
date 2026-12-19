import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { findGrievance, loadGrievances } from "../utils/grievances";

export default function TrackGrievance() {
  const [grievanceId, setGrievanceId] = useState("");
  const [result, setResult] = useState(null);
  const [searched, setSearched] = useState(false);
  const [myGrievances] = useState(loadGrievances);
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
      notFound: "No grievance found with this ID on this device.",
      status: "Status",
      submittedOn: "Submitted on",
      myGrievances: "Your grievances on this device",
    },
    Telugu: {
      title: "ఫిర్యాదు స్థితిని తెలుసుకోండి",
      desc: "మీ ఫిర్యాదుకు సంబంధించిన రిఫరెన్స్ ID నమోదు చేయండి.",
      placeholder: "ఫిర్యాదు ID నమోదు చేయండి...",
      button: "ట్రాక్ చేయండి",
      back: "వాపసు",
      notFound: "ఈ పరికరంలో ఈ ID తో ఫిర్యాదు కనుగొనబడలేదు.",
      status: "స్థితి",
      submittedOn: "సమర్పించిన తేదీ",
      myGrievances: "ఈ పరికరంలో మీ ఫిర్యాదులు",
    },
  };

  const t = texts[language];

  const handleTrack = () => {
    setResult(findGrievance(grievanceId));
    setSearched(true);
  };

  return (
    <div className="min-h-screen bg-[#dcdcdc] p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-[#6a60f4] mb-4">{t.title}</h1>
      <p className="text-black mb-6 text-center max-w-md">{t.desc}</p>

      <input
        type="text"
        placeholder={t.placeholder}
        className="w-full max-w-md p-3 rounded-lg border border-gray-300 mb-4"
        value={grievanceId}
        onChange={(e) => setGrievanceId(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleTrack()}
      />
      <button
        onClick={handleTrack}
        className="bg-blue-200 text-gray-800 px-6 py-2 rounded-lg mb-4 hover:bg-blue-300"
      >
        {t.button}
      </button>

      {searched && !result && (
        <p className="text-red-600 mb-4 text-center">{t.notFound}</p>
      )}

      {result && (
        <div className="w-full max-w-md bg-white rounded-lg shadow-md p-4 mb-4">
          <p className="font-bold">{result.id}</p>
          <p className="mt-2">{result.message}</p>
          <p className="mt-2">
            {t.status}: <span className="font-semibold">{result.status}</span>
          </p>
          <p className="text-sm text-gray-600">
            {t.submittedOn}: {new Date(result.createdAt).toLocaleString()}
          </p>
        </div>
      )}

      {myGrievances.length > 0 && (
        <div className="w-full max-w-md bg-white rounded-lg shadow-md p-4 mb-4">
          <h2 className="font-bold mb-2">{t.myGrievances}</h2>
          <ul>
            {myGrievances.map((item) => (
              <li key={item.id} className="border-b py-2 last:border-b-0">
                <button
                  className="text-blue-700 underline"
                  onClick={() => {
                    setGrievanceId(item.id);
                    setResult(item);
                    setSearched(true);
                  }}
                >
                  {item.id}
                </button>{" "}
                — {item.status}
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        onClick={() => navigate("/home", { state: { language } })}
        className="text-black underline"
      >
        {t.back}
      </button>
    </div>
  );
}
