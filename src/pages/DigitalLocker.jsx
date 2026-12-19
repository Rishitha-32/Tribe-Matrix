import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function DigitalLocker() {
  const [files, setFiles] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("tribal-matrix-locker"));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("tribal-matrix-locker", JSON.stringify(files));
  }, [files]);
  const location = useLocation();
  const navigate = useNavigate();
  const language = location.state?.language || "English";

  const texts = {
    English: {
      title: "Digital Locker",
      desc: "Securely upload and manage your legal documents.",
      upload: "Upload Document",
      back: "Back",
      empty: "No files uploaded",
      remove: "Remove",
    },
    Telugu: {
      title: "డిజిటల్ లాకర్",
      desc: "మీ చట్టపరమైన డాక్యుమెంట్లను సురక్షితంగా అప్‌లోడ్ చేయండి మరియు నిర్వహించండి.",
      upload: "డాక్యుమెంట్ అప్‌లోడ్ చేయండి",
      back: "వాపసు",
      empty: "ఫైళ్లు అప్‌లోడ్ చేయబడలేదు",
      remove: "తొలగించండి",
    },
  };

  const t = texts[language];

  const handleFileUpload = (e) => {
    const uploaded = Array.from(e.target.files).map((file) => ({
      name: file.name,
      size: file.size,
      addedAt: new Date().toISOString(),
    }));
    setFiles((current) => [...current, ...uploaded]);
    e.target.value = "";
  };

  const removeFile = (index) => {
    setFiles((current) => current.filter((_, i) => i !== index));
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
          <p className="text-gray-600 text-center">{t.empty}</p>
        ) : (
          <ul>
            {files.map((file, idx) => (
              <li
                key={`${file.name}-${idx}`}
                className="border-b py-2 text-gray-800 flex justify-between items-center gap-3"
              >
                <span className="break-all">📄 {file.name}</span>
                <button
                  onClick={() => removeFile(idx)}
                  className="text-red-600 underline shrink-0"
                >
                  {t.remove}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <button
        onClick={() => navigate("/home", { state: { language } })}
        className="text-blue-700 underline mt-4"
      >
        {t.back}
      </button>
    </div>
  );
}
