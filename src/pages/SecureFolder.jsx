import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function SecureFolder() {
  const location = useLocation();
  const navigate = useNavigate();
  const language = location.state?.language || "English";

  const [files, setFiles] = useState([]);

  const texts = {
    English: {
      title: "Secure Folder",
      upload: "Upload Documents",
      selectFiles: "Select files",
      noFiles: "No files uploaded yet",
      back: "Back",
      submit: "Submit",
    },
    Telugu: {
      title: "సురక్షిత ఫోల్డర్",
      upload: "డాక్యుమెంట్లు అప్‌లోడ్ చేయండి",
      selectFiles: "ఫైళ్ళను ఎంచుకోండి",
      noFiles: "ఇంతవరకు ఎటువంటి ఫైళ్ళు అప్‌లోడ్ చేయబడలేదు",
      back: "వాపసు",
      submit: "సబ్మిట్ చేయండి",
    },
  };

  const t = texts[language];

  const handleFileChange = (e) => {
    setFiles([...e.target.files]);
  };

  const handleSubmit = () => {
    alert(`${files.length} file(s) uploaded successfully!`);
    setFiles([]);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-[#E89F71]">{t.title}</h1>
        <button
          className="bg-[#E89F71] text-white px-4 py-2 rounded-lg"
          onClick={() => navigate("/home", { state: { language } })}
        >
          {t.back}
        </button>
      </div>

      {/* Upload Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4 text-[#E89F71]">
          {t.upload}
        </h2>

        <input
          type="file"
          multiple
          onChange={handleFileChange}
          className="border border-gray-300 rounded p-2 mb-4 w-full"
        />

        {files.length === 0 ? (
          <p className="text-gray-500">{t.noFiles}</p>
        ) : (
          <ul className="mb-4">
            {files.map((file, idx) => (
              <li key={idx} className="text-gray-700">
                {file.name}
              </li>
            ))}
          </ul>
        )}

        <button
          onClick={handleSubmit}
          className="bg-[#E89F71] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#d18c5c]"
        >
          {t.submit}
        </button>
      </div>
    </div>
  );
}
