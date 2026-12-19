import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./index.css";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Landing from "./pages/Landing";
import KnowYourRights from "./pages/KnowYour";
import SecureFolder from './pages/SecureFolder';
import FindLawyer from "./pages/FindLawyer";
import FileGrievance from "./pages/FileGrievance";
import TrackGrievance from "./pages/TrackGrievance";
import DigitalLocker from "./pages/DigitalLocker";


ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={<Home />} />
      <Route path="/know-your-rights" element={<KnowYourRights />} />
      <Route path='/secure-folder' element={<SecureFolder/>}/>
      <Route path="/find-lawyer" element={<FindLawyer />} />
      <Route path="/file-grievance" element={<FileGrievance />} />
      <Route path="/track-grievance" element={<TrackGrievance />} />
      <Route path="/digital-locker" element={<DigitalLocker />} />
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  </BrowserRouter>
);
