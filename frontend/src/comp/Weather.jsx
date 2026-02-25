import React, { useState } from "react";
import Header from "./Header";
import "./Weather.css";
const Weather = () => 
{
  const [city, setCity]=useState("");
  const [weather, setWeather] =useState(null);
  const [loading, setLoading] =useState(false);
  const [error, setError] =useState("");
  const API_KEY ="b5b623cda0888e5e935aa9b88058aded";
  const fetchWeather =async () => {
    if (!city) 
    {
      setError("Please enter a city name");
      return;
    }
    try 
    {
      setLoading(true);
      setError("");
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();
      if (res.ok) {
        setWeather(data);
      } else {
        setError(data.message || "City not found");
      }
    } catch (err) {
      setError("Unable to fetch weather data. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="weather-container">
      <Header />

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) =>setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Search</button>
      </div>
      {loading && <p className="status">Loading weather details...</p>}
      {error && <p className="error">{error}</p>}
      {weather && (
        <div className="card">
          <h2>{weather.name}, {weather.sys.country}</h2>
          <h1>{weather.main.temp}°C</h1>
          <div className="details">
            <p><b>Weather:</b> {weather.weather[0].main}</p>
            <p><b>Humidity:</b> {weather.main.humidity}</p>
            <p><b>Pressure:</b> {weather.main.pressure}</p>
            <p><b>Wind Speed:</b> {weather.wind.speed}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Weather;