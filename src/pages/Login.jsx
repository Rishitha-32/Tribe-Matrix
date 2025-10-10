import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from '../api/api'

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const language = location.state?.language || "English";

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const texts = {
    English: {
      title: "Welcome Back",
      subtitle: "Sign in to continue to Legal Aid",
      phone: "Phone Number",
      phonePlaceholder: "Enter your phone number",
      password: "Password",
      passwordPlaceholder: "Enter your password",
      signIn: "Sign In",
      noAccount: "Don't have an account? ",
      signUp: "Sign Up",
    },
    Telugu: {
      title: "స్వాగతం",
      subtitle: "లీగల్ ఎయిడ్‌కి కొనసాగించడానికి సైన్ ఇన్ చేయండి",
      phone: "ఫోన్ నంబర్",
      phonePlaceholder: "మీ ఫోన్ నంబర్ నమోదు చేయండి",
      password: "పాస్‌వర్డ్",
      passwordPlaceholder: "మీ పాస్‌వర్డ్ నమోదు చేయండి",
      signIn: "సైన్ ఇన్",
      noAccount: "ఖాతా లేదా? ",
      signUp: "సైన్ అప్",
    },
  };

  const t = texts[language];

  const handleLogin=async()=>{
    try{
      const res=await API.post("/auth/login",{phone,password});
      alert(res.data.message);
      navigate('/home',{state:{language}});
    }catch(err){

    alert(err.response?.data?.message|| "Login Failed");
  }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{t.title}</h1>
        <p className="text-gray-500 mb-6">{t.subtitle}</p>

        <label className="block text-gray-800 mb-1">{t.phone}</label>
        <input
          type="text"
          placeholder={t.phonePlaceholder}
          className="w-full p-3 mb-4 border-2 border-gray-300 rounded-lg"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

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

        <button
          onClick={handleLogin}
          className="w-full bg-yellow-200 text-gray-800 font-bold py-3 rounded-lg hover:opacity-90"
        >
          {t.signIn}
        </button>

        <div className="mt-4 text-center">
          <span className="text-gray-500">{t.noAccount}</span>
          <button
            className="text-blue-500 font-bold"
            onClick={() => navigate("/register", { state: { language } })}
          >
            {t.signUp}
          </button>
        </div>
      </div>
    </div>
  );
}
