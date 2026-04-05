import React, { useState } from "react";
import "./Crop.css";

function CropRecommendation() {
  const [season, setSeason] = useState("");
  const [soil, setSoil] = useState("");
  const [data, setData] = useState([]);

  const handleSearch = () => {
    fetch(
      `http://127.0.0.1:8000/api/recommend/?season=${season}&soil=${soil}`
    )
      .then((res) => res.json())
      .then((resData) => {
        setData(resData);
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="crop-container">
      <div className="crop-card">
        <h2>Crop Recommendation 🌾</h2>

        <input
          type="text"
          placeholder="Enter Season (Kharif/Rabi)"
          value={season}
          onChange={(e) => setSeason(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Soil Type"
          value={soil}
          onChange={(e) => setSoil(e.target.value)}
        />

        <button onClick={handleSearch}>Get Recommendation</button>

        <div className="crop-results">
          {data.length > 0 ? (
            data.map((item, index) => (
              <div key={index} className="crop-item">
                <p><strong>{item.crop_name}</strong></p>
                <p>Season: {item.season}</p>
                <p>Soil: {item.soil_required}</p>
              </div>
            ))
          ) : (
            <p>No data found</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default CropRecommendation;