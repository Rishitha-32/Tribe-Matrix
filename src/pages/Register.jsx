import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../api/api";

export default function Register() {
  const navigate = useNavigate();
  const location = useLocation();
  const language = location.state?.language || "English";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const texts = {
    English: {
      title: "Create Account",
      subtitle: "Register to access legal support",
      name: "Full Name",
      namePlaceholder: "Enter your full name",
      phone: "Phone Number",
      phonePlaceholder: "Enter your phone number",
      password: "Password",
      passwordPlaceholder: "Enter your password",
      registerButton: "Create Account",
      alreadyAccount: "Already have an account? ",
      signIn: "Sign In",
    },
    Telugu: {
      title: "ఖాతా సృష్టించండి",
      subtitle: "చట్టపరమైన సహాయాన్ని పొందడానికి నమోదు చేసుకోండి",
      name: "పూర్తి పేరు",
      namePlaceholder: "మీ పూర్తి పేరు నమోదు చేయండి",
      phone: "ఫోన్ నంబర్",
      phonePlaceholder: "మీ ఫోన్ నంబర్ నమోదు చేయండి",
      password: "పాస్‌వర్డ్",
      passwordPlaceholder: "మీ పాస్‌వర్డ్ నమోదు చేయండి",
      registerButton: "ఖాతా సృష్టించండి",
      alreadyAccount: "ఇప్పటికే ఖాతా ఉందా? ",
      signIn: "సైన్ ఇన్ చేయండి",
    },
  };

  const t = texts[language];

  const handleRegister = async () => {
    try {
      const res = await API.post("/auth/register", { name, phone, password });
      alert(res.data.message);
      navigate("/login", { state: { language } });
    } catch (err) {
      alert(err.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{t.title}</h1>
        <p className="text-gray-500 mb-6">{t.subtitle}</p>

        {/* Name */}
        <label className="block text-gray-800 mb-1">{t.name}</label>
        <input
          type="text"
          placeholder={t.namePlaceholder}
          className="w-full p-3 mb-4 border-2 border-gray-300 rounded-lg"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Phone */}
        <label className="block text-gray-800 mb-1">{t.phone}</label>
        <input
          type="text"
          placeholder={t.phonePlaceholder}
          className="w-full p-3 mb-4 border-2 border-gray-300 rounded-lg"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        {/* Password */}
        <label className="block text-gray-800 mb-1">{t.password}</label>
        <div className="relative mb-4">
          <input
            type={showPassword ? "text" : "password"}
            placeholder={t.passwordPlaceholder}
            className="w-full p-3 border-2 border-gray-300 rounded-lg"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            className="absolute right-3 top-3 text-lg"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "👁" : "👁‍🗨"}
          </button>
        </div>

        {/* Register Button */}
        <button
          onClick={handleRegister}
          className="w-full bg-blue-200 text-gray-800 font-bold py-3 rounded-lg hover:opacity-90"
        >
          {t.registerButton}
        </button>

        {/* Sign In Link */}
        <div className="mt-4 text-center">
          <span className="text-gray-500">{t.alreadyAccount}</span>
          <button
            className="text-yellow-500 font-bold"
            onClick={() => navigate("/login", { state: { language } })}
          >
            {t.signIn}
          </button>
        </div>
      </div>
    </div>
  );
}
