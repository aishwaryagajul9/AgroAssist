import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import "./Navbar.css";
import logo from "../components/logo.png";

function Navbar({ lang, setLang }) {

  const [menuOpen, setMenuOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.replace("/login");
  };

  // 🔥 Translations
  const translations = {
    en: {
      home: "Home",
      weather: "Weather",
      crop: "Crop Advice",
      market: "Market",
      login: "Login",
      logout: "Logout"
    },
    hi: {
      home: "होम",
      weather: "मौसम",
      crop: "फसल सलाह",
      market: "बाजार",
      login: "लॉगिन",
      logout: "लॉगआउट"
    },
    mr: {
      home: "मुख्यपृष्ठ",
      weather: "हवामान",
      crop: "पीक सल्ला",
      market: "बाजार",
      login: "लॉगिन",
      logout: "बाहेर पडा"
    }
  };

  return (
    <nav className="navbar">

      <div className="logo-area">
        <img src={logo} alt="logo" className="logo-img"/>
        <h2 className="logo">AgroAssist</h2>
      </div>

      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <FaBars />
      </div>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>

        <li><Link to="/home">{translations[lang].home}</Link></li>
        <li><Link to="/weather">{translations[lang].weather}</Link></li>
        <li><Link to="/crop">{translations[lang].crop}</Link></li>
        <li><Link to="/market">{translations[lang].market}</Link></li>

        <li>
          <select
            className="language-select"
            onChange={(e) => setLang(e.target.value)}
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="mr">मराठी</option>
          </select>
        </li>

        <li className="logout-item">
          {user ? (
            <>
              <span className="user-name">👋 {user.name}</span>
              <button onClick={handleLogout}>
                {translations[lang].logout}
              </button>
            </>
          ) : (
            <Link to="/login">{translations[lang].login}</Link>
          )}
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;