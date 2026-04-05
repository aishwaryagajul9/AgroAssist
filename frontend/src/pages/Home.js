import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import { FaCloudSun, FaSeedling, FaChartLine, FaUserFriends } from "react-icons/fa";

function Home() {

  const videos = ["/farm.mp4"];
  const [index, setIndex] = useState(0);

  // ✅ Video slider
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % videos.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [videos.length]);

  // ✅ Chatling Chatbot Integration (FIXED)
  useEffect(() => {
    const script1 = document.createElement("script");
    script1.innerHTML = `window.chtlConfig = { chatbotId: "2698386716" }`;
    document.body.appendChild(script1);

    const script2 = document.createElement("script");
    script2.src = "https://chatling.ai/js/embed.js";
    script2.async = true;
    script2.id = "chtl-script";
    document.body.appendChild(script2);

    return () => {
      if (document.body.contains(script1)) {
        document.body.removeChild(script1);
      }
      if (document.getElementById("chtl-script")) {
        document.body.removeChild(script2);
      }
    };
  }, []);

  return (
    <div>

      {/* HERO SECTION */}
      <section className="hero">
        <video className="video-bg" autoPlay muted loop key={index}>
          <source src={videos[index]} type="video/mp4" />
        </video>

        <div className="overlay"></div>

        <div className="hero-content">
          <h1>Smart Farming for a Better Future</h1>

          <p>
            AgroAssist helps farmers with weather insights, crop recommendations,
            and market price information in one simple platform.
          </p>

          <div className="hero-buttons">
            <Link to="/crop">
              <button className="btn-primary">Get Started</button>
            </Link>

            <Link to="/weather">
              <button className="btn-secondary">Check Weather</button>
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURE CARDS */}
      <section className="features">
        <h2>Our Features</h2>

        <div className="feature-container">
          <Link to="/weather" className="feature-card">
            <h3>🌦 Weather Forecast</h3>
            <p>Check real-time weather updates to plan your farming activities.</p>
          </Link>

          <Link to="/crop" className="feature-card">
            <h3>🌱 Crop Recommendation</h3>
            <p>Get crop suggestions based on soil nutrients and environmental data.</p>
          </Link>

          <Link to="/market" className="feature-card">
            <h3>📈 Market Prices</h3>
            <p>View latest agricultural market prices to sell crops at the right time.</p>
          </Link>
        </div>
      </section>

      {/* WHY AGROASSIST */}
      <section className="why-section">
        <h2>Why AgroAssist?</h2>

        <div className="why-wrapper">
          <div className="why-image">
            <img src="/farmer.png" alt="Farmer working in field" />
          </div>

          <div className="why-grid">

            <div className="why-card">
              <FaCloudSun className="why-icon" />
              <div>
                <h3>Real-time Weather Updates</h3>
                <p>Accurate forecasts help farmers plan irrigation and harvesting.</p>
              </div>
            </div>

            <div className="why-card">
              <FaSeedling className="why-icon" />
              <div>
                <h3>Smart Crop Recommendations</h3>
                <p>Suggests the best crops based on soil nutrients and climate.</p>
              </div>
            </div>

            <div className="why-card">
              <FaChartLine className="why-icon" />
              <div>
                <h3>Latest Market Prices</h3>
                <p>Stay updated with agricultural market prices.</p>
              </div>
            </div>

            <div className="why-card">
              <FaUserFriends className="why-icon" />
              <div>
                <h3>Easy to Use</h3>
                <p>Simple interface designed for farmers.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <h2>AgroAssist Impact</h2>

        <div className="stats-container">
          <div className="stat-card">
            <h3>10+</h3>
            <p>Crops Supported</p>
          </div>

          <div className="stat-card">
            <h3>500+</h3>
            <p>Farmers Helped</p>
          </div>

          <div className="stat-card">
            <h3>24/7</h3>
            <p>Weather Updates</p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;