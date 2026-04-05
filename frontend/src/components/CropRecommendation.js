import React, { useState } from 'react';
import axios from 'axios';
import '../styles/CropRecommendation.css';

const CropRecommendation = () => {
  const [soil, setSoil] = useState('Loamy');
  const [rainfall, setRainfall] = useState(150);
  const [temp, setTemp] = useState(30);
  const [humidity, setHumidity] = useState(70);
  const [crops, setCrops] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.get('http://127.0.0.1:8000/api/crops/recommend/', {
      params: { soil, rainfall, temp, humidity }
    })
    .then(res => setCrops(res.data.crops))
    .catch(err => console.error(err));
  };

  return (
    <div className="crop-card">
      <h2>🌾 Crop Recommendation</h2>

      {/* Input Form */}
      <form className="crop-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Soil Type</label>
          <select value={soil} onChange={e => setSoil(e.target.value)}>
            <option>Loamy</option>
            <option>Sandy</option>
            <option>Clay</option>
          </select>
        </div>

        <div className="form-group">
          <label>Rainfall (mm)</label>
          <input type="number" value={rainfall} onChange={e => setRainfall(e.target.value)} />
        </div>

        <div className="form-group">
          <label>Temperature (°C)</label>
          <input type="number" value={temp} onChange={e => setTemp(e.target.value)} />
        </div>

        <div className="form-group">
          <label>Humidity (%)</label>
          <input type="number" value={humidity} onChange={e => setHumidity(e.target.value)} />
        </div>

        <button type="submit" className="submit-btn">Get Recommendation</button>
      </form>

      {/* Recommended Crops */}
      {crops.length > 0 && (
        <div className="recommendation-result">
          <h3>Recommended Crops:</h3>
          <ul>
            {crops.map((crop, i) => <li key={i}>{crop}</li>)}
          </ul>
          <p>
            Based on {soil} soil, {rainfall} mm rainfall, {temp}°C temperature, and {humidity}% humidity.
          </p>
        </div>
      )}
    </div>
  );
};

export default CropRecommendation;