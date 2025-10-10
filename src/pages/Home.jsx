import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const location = useLocation();
  const language = location.state?.language || "English";

  const texts = {
    English: {
      title: "Tribal Matrix",
      talk: "🤖 Talk",
      logout: "Logout",
      tiles: [
        "⚖️ Know Your Rights",
        "📤 Upload Docs",
        "📝 File Grievance",
        "👩‍⚖️ Find Lawyer",
    
        "🗄️ Digital Locker",
      
        "📊 Track Grievance",
        
      ],
    },
    Telugu: {
      title: "ట్రైబల్ మ్యాట్రిక్స్",
      talk: "🤖 మాట్లాడండి",
      logout: "లాగ్ అవుట్",
      tiles: [
        "⚖️ మీ హక్కులను తెలుసుకోండి",
        "📤 డాక్యుమెంట్లు అప్‌లోడ్ చేయండి",
        "📝 ఫిర్యాదు దాఖలు చేయండి",
        "👩‍⚖️ లాయర్‌ను కనుగొనండి",
        "🗄️ డిజిటల్ లాకర్",
        "📊 ఫిర్యాదు ట్రాక్ చేయండి",
        
      ],
    },
  };

  const t = texts[language];

  // const handleTileClick = (tile) => {
  // //   if (tile.includes("Know Your Rights") || tile.includes("హక్కులను")) {
  // //     navigate("/know-your-rights", { state: { language } });
  // //   }
  // //   // Add navigation for other tiles here
  // //   if (tile.includes("Upload Docs") || tile.includes("డాక్యుమెంట్లు")) {
  // // navigate("/secure-folder", { state: { language } });


  const handleTileClick = (tile) => {
  if (tile.includes("Find Lawyer") || tile.includes("లాయర్")) {
    navigate("/find-lawyer", { state: { language } });
  } 
  else if (tile.includes("File Grievance") || tile.includes("ఫిర్యాదు")) {
    navigate("/file-grievance", { state: { language } });
  }
  else if (tile.includes("Track Grievance") || tile.includes("ట్రాక్")) {
    navigate("/track-grievance", { state: { language } });
  }
  else if (tile.includes("Know Your Rights") || tile.includes("మీ హక్కులను తెలుసుకోండి")) {
    navigate("/know-your-rights", { state: { language } });
  }
  else if (tile.includes("Upload Docs") || tile.includes("డాక్యుమెంట్లు అప్‌లోడ్ చేయండి")) {
    navigate("/secure-folder", { state: { language } });
  }
  else if (tile.includes("Digital Locker") || tile.includes("లాకర్")) {
    navigate("/digital-locker", { state: { language } });
  }
  else {
    console.warn("No route found for:", tile);
  }


  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-6">
        <select
          className="p-2 border border-gray-300 rounded-lg"
          value={language}
          onChange={(e) =>
            navigate("/home", { state: { language: e.target.value } })
          }
        >
          <option>English</option>
          <option>Telugu</option>
        </select>

        <div>
          <button className="bg-yellow-200 px-4 py-2 rounded-lg mr-2">
            {t.talk}
          </button>
          <button
            className="bg-blue-200 px-4 py-2 rounded-lg"
            onClick={() => navigate("/login", { state: { language } })}
          >
            {t.logout}
          </button>
        </div>
      </div>

      {/* Title */}
      <h1 className="text-4xl font-bold text-gray-800 mb-6">{t.title}</h1>

      {/* Tiles */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {t.tiles.map((tile, idx) => (
          <div
            key={idx}
            className="p-6 bg-white rounded-lg shadow text-center cursor-pointer hover:bg-gray-100"
            onClick={() => handleTileClick(tile)}
          >
            {tile}
          </div>
        ))}
      </div>
    </div>
  );
}
