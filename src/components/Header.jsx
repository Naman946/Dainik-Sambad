import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // For mobile click

  const states = [
    "आंध्र प्रदेश", "अरुणाचल प्रदेश", "असम", "बिहार", "छत्तीसगढ़", "गोवा", "गुजरात", "हरियाणा",
    "हिमाचल प्रदेश", "झारखंड", "कर्नाटक", "केरल", "मध्य प्रदेश", "महाराष्ट्र", "मणिपुर",
    "मेघालय", "मिज़ोरम", "नागालैंड", "ओडिशा", "पंजाब", "राजस्थान", "सिक्किम", "तमिलनाडु",
    "तेलंगाना", "त्रिपुरा", "उत्तर प्रदेश", "उत्तराखंड", "पश्चिम बंगाल", "दिल्ली", "जम्मू-कश्मीर", "लद्दाख"
  ];

  const manoranjanOptions = ["फिल्में", "टीवी", "संगीत", "वेब सीरीज़"];
  const dharmaOptions = ["हिंदू धर्म", "इस्लाम", "सिख धर्म", "ईसाई धर्म"];

  const toggleDropdown = (name) => {
    // If already open, close it
    if (openDropdown === name) {
      setOpenDropdown(null);
    } else {
      setOpenDropdown(name);
    }
  };

  return (
    <header className="header">
      <div className="container header-container">
        {/* Logo */}
        <div className="logo">
          <span className="logo-icon">📰</span>
          <h1>दैनिक संवाद</h1>
        </div>

        {/* Navigation */}
        <nav className={`nav ${menuOpen ? "open" : ""}`}>
          <Link to="/">होम</Link>

          {/* States Dropdown */}
          <div className="dropdown">
            <button
              className="dropbtn"
              onClick={() => toggleDropdown("states")}
            >
              राज्य ▼
            </button>
            <div
              className={`dropdown-content ${
                openDropdown === "states" ? "show" : ""
              }`}
            >
              {states.map((state, index) => (
                <Link key={index} to={`/state/${state}`}>
                  {state}
                </Link>
              ))}
            </div>
          </div>

          {/* Manoranjan Dropdown */}
          <div className="dropdown">
            <button
              className="dropbtn"
              onClick={() => toggleDropdown("manoranjan")}
            >
मनोरंजन ▼
            </button>
            <div
              className={`dropdown-content ${
                openDropdown === "manoranjan" ? "show" : ""
              }`}
            >
              {manoranjanOptions.map((opt, index) => (
                <Link key={index} to={`/manoranjan/${opt}`}>
                  {opt}
                </Link>
              ))}
            </div>
          </div>

          {/* Dharma Dropdown */}
          <div className="dropdown">
            <button
              className="dropbtn"
              onClick={() => toggleDropdown("dharma")}
            >
              धर्म ▼
            </button>
            <div
              className={`dropdown-content ${
                openDropdown === "dharma" ? "show" : ""
              }`}
            >
              {dharmaOptions.map((opt, index) => (
                <Link key={index} to={`/dharma/${opt}`}>
                  {opt}
                </Link>
              ))}
            </div>
          </div>

          {/* Other Categories */}
          <Link to="/desh">देश</Link>
          <Link to="/videsh">विदेश</Link>
          <Link to="/khel">खेल</Link>
          <Link to="/business">बिज़नेस</Link>
          <Link to="/tech">टेक</Link>
        </nav>

        {/* Mobile Menu Icon */}
        <div className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>
      </div>
    </header>
  );
}
