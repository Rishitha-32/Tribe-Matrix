import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function DigitalLocker() {
  const [files, setFiles] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();
  const language = location.state?.language || "English";

  const texts = {
    English: {
      title: "Digital Locker",
      desc: "Securely upload and manage your legal documents.",
      upload: "Upload Document",
      back: "Back",
    },
    Telugu: {
      title: "డిజిటల్ లాకర్",
      desc: "మీ చట్టపరమైన డాక్యుమెంట్లను సురక్షితంగా అప్‌లోడ్ చేయండి మరియు నిర్వహించండి.",
      upload: "డాక్యుమెంట్ అప్‌లోడ్ చేయండి",
      back: "వాపసు",
    },
  };

  const t = texts[language];

  const handleFileUpload = (e) => {
    const uploaded = Array.from(e.target.files);
    setFiles([...files, ...uploaded]);
  };

  return (
    <div className="min-h-screen bg-[#ededed] p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-[#4fb6ff] mb-4">{t.title}</h1>
      <p className="text-black mb-6 text-center max-w-md">{t.desc}</p>

      <label className="bg-blue-200 text-gray-800 px-6 py-2 rounded-lg cursor-pointer mb-4">
        {t.upload}
        <input
          type="file"
          multiple
          onChange={handleFileUpload}
          className="hidden"
        />
      </label>

      <div className="bg-white rounded-lg p-4 w-full max-w-md shadow-md">
        {files.length === 0 ? (
          <p className="text-black-600 text-center">No files uploaded</p>
        ) : (
          <ul>
            {files.map((file, idx) => (
              <li key={idx} className="border-b py-1 text-black-700">
                📄 {file.name}
              </li>
            ))}
          </ul>
        )}
      </div>

      <button
        onClick={() => navigate("/home", { state: { language } })}
        className="text-white underline mt-4"
      >
        {t.back}
      </button>
    </div>
  );
}
