import React from "react";
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa";
import logo from "../public/logo.jpeg";

//import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Logo */}
        <div className="footer-logo">
        <div className="footer-logo__mask">
        <img src={logo} alt="दैनिक संवाद" className="footer-logo__img"/></div>

        </div>

        {/* <div className="footer-logo">
          <div className="footer-logo__mask">
            <img src="/logo.jpeg" alt="दैनिक संवाद" className="footer-logo__img" />
          </div>
        </div> */}

        {/* About */}
        <div className="footer-section">
          <h2>हमारे बारे में</h2>
          <p>
            हमारी वेबसाइट पर पाएं ताज़ा खबरें, राजनीति, खेल, मनोरंजन और अन्य
            श्रेणियों की हर अपडेट सबसे पहले।
          </p>
        </div>

        {/* Categories */}
        <div className="footer-section">
          <h2>श्रेणियाँ</h2>
          <ul>
            <li><a href="#">राजनीति</a></li>
            <li><a href="#">खेल</a></li>
            <li><a href="#">मनोरंजन</a></li>
            <li><a href="#">टेक्नोलॉजी</a></li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h2>त्वरित लिंक</h2>
          <ul>
            <li><a href="#">होम</a></li>
            <li><a href="#">हमसे जुड़ें</a></li>
            <li><a href="#">संपर्क करें</a></li>
            <li><a href="#">गोपनीयता नीति</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="footer-section">
          <h2>सोशल मीडिया</h2>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaYoutube /></a>
            <a href="#"><FaInstagram /></a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} दैनिक संवाद | सर्वाधिकार सुरक्षित
      </div>
    </footer>
  );
}
