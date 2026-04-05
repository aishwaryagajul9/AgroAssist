import { useState } from "react";
import WeatherChart from "../components/WeatherChart";
import "../styles/Weather.css";

function Weather() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");

  const API = "447825553e2cd8c3cbca5c13c2222b0b";

  // 🌦 FETCH WEATHER
  const getWeather = async () => {

    // ✅ BACKEND SAVE CALL (NO UI CHANGE)
    fetch(`http://127.0.0.1:8000/api/users/weather/?city=${city.trim()}`);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city.trim()}&appid=${API}&units=metric`
      );

      const data = await res.json();

      if (data.cod !== "200" && data.cod !== 200) {
        alert(data.message || "City not found ❌");
        return;
      }

      setWeather(data);

    } catch (err) {
      alert("Error fetching weather");
    }
  };

  // 🌾 CROP LOGIC
  const getCrop = (temp) => {
    if (temp > 30) return "🌾 Rice, Sugarcane";
    if (temp > 20) return "🌽 Wheat, Maize";
    return "🥔 Potato, Barley";
  };

  // 📅 UNIQUE DATES (5 days)
  const uniqueDates = weather?.list
    ? [...new Set(weather.list.map(item => item.dt_txt.split(" ")[0]))]
    : [];

  // 📅 FILTER BY DATE
  const filteredList = weather?.list?.filter(item =>
    selectedDate ? item.dt_txt.includes(selectedDate) : true
  );

  // 📊 CHART DATA (AM/PM)
  const chartData = filteredList?.slice(0, 8).map(item => {
    const time = new Date(item.dt_txt);

    return {
      time: time.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }),
      temp: item.main.temp
    };
  }) || [];

  const current = filteredList?.[0];

  // 📅 DAILY SUMMARY CARDS
  const dailySummary = uniqueDates.map(date => {
    const dayData = weather.list.filter(item =>
      item.dt_txt.includes(date)
    );

    return {
      date,
      temp: Math.round(dayData[0].main.temp)
    };
  });

  return (
    <div className="weather-page">

      <div className="search">

        <input
          placeholder="Enter city"
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={getWeather}>Get Weather</button>

        <br /><br />

        {/* DATE DROPDOWN */}
        {uniqueDates.length > 0 && (
          <select onChange={(e) => setSelectedDate(e.target.value)}>
            <option value="">All Days</option>
            {uniqueDates.map((d, i) => (
              <option key={i} value={d}>
                {d}
              </option>
            ))}
          </select>
        )}

      </div>

      {current && (
        <div className="weather-box">

          <div className="top">

            <div>
              <h1>{Math.round(current.main.temp)}°C</h1>
              <p>{current.weather[0].main}</p>

              <p>Humidity: {current.main.humidity}%</p>
              <p>Wind: {current.wind.speed} km/h</p>
            </div>

            <div>
              <h3>{weather.city.name}</h3>
              <p>{current.dt_txt}</p>
            </div>

          </div>

          <WeatherChart data={chartData} />

          {/* DAILY CARDS */}
          <div className="days">
            {dailySummary.map((d, i) => (
              <div className="day-card" key={i}>
                <p>{d.date}</p>
                <h4>{d.temp}°C</h4>
              </div>
            ))}
          </div>

          {/* CROP */}
          <div className="crop-box">
            <h3>🌾 Crop Recommendation</h3>
            <p>{getCrop(current.main.temp)}</p>
          </div>

        </div>
      )}

    </div>
  );
}

export default Weather;