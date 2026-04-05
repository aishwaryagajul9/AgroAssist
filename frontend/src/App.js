import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Weather from "./pages/Weather";
import Market from "./pages/Market";
import Register from "./pages/Register";
import Crop from "./pages/Crop";
import ChatlingWidget from "./components/ChatlingWidget";

const PrivateRoute = ({ children }) => {
  const user = localStorage.getItem("user");
  return user ? children : <Navigate to="/login" />;
};

function App() {
  const user = localStorage.getItem("user");

  // ✅ ADD THIS
  const [lang, setLang] = useState("en");

  return (
    <Router>

      {/* ✅ PASS LANG */}
      <Navbar lang={lang} setLang={setLang} />

      <Routes>

        <Route path="/" element={
          user ? <Navigate to="/home" /> : <Navigate to="/login" />
        } />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/home" element={
          <PrivateRoute>
            <Home />
          </PrivateRoute>
        } />

        <Route path="/weather" element={
          <PrivateRoute>
            <Weather />
          </PrivateRoute>
        } />

        <Route path="/crop" element={
          <PrivateRoute>
            <Crop lang={lang} />
          </PrivateRoute>
        } />

        <Route path="/market" element={
          <PrivateRoute>
            <Market lang={lang} />
          </PrivateRoute>
        } />

        <Route path="/chat" element={
          <PrivateRoute>
            <ChatlingWidget />
          </PrivateRoute>
        } />

      </Routes>

    </Router>
  );
}

export default App;