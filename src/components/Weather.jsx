import { useEffect, useState } from "react";
import "../App.css";
import Search from "./Search";

const API_KEY = import.meta.env.VITE_API_KEY;

console.log("API Key:", API_KEY);
console.log("Length:", API_KEY?.length);

const Weather = () => {
  const [search, setSearch] = useState("");
  const [loading, setloading] = useState(false);
  const [weatherData, setWeatherData] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    console.log("Searching for city: ", search);
    fetchWeatherData(search);
  };
  const handleInputChange = (e) => {
    console.log("Typing:", e.target.value);
    setSearch(e.target.value);
  };

  const fetchWeatherData = async (param) => {
    try {
      setloading(true);
      const apiResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${param}&appid=${API_KEY}&units=metric`,
      );
      const data = await apiResponse.json();
      if (!apiResponse.ok) {
        throw new Error(data.message);
      }
      console.log("data ->", data);
      if (data) {
        setWeatherData(data);
      }
    } catch (error) {
      console.log("error", error);
      setWeatherData(null);
    } finally {
      setloading(false);
    }
  };

  const getCurrentDate = () => {
    return new Date().toLocaleString("en-us", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  console.log("Loading->", loading);
  useEffect(() => {
    fetchWeatherData("bangalore");
  }, []);
  return (
    <div className="weather-container">
      <Search
        handleSearch={handleSearch}
        search={search}
        handleInputChange={handleInputChange}
      />

      {loading ? (
        <p className="loading">Loading data..</p>
      ) : (
        <div>
          <div className="city-name">
            <h2>
              {weatherData?.name} <span>{weatherData?.sys?.country}</span>
            </h2>
          </div>
          <div className="date">
            <span>{getCurrentDate()}</span>
          </div>
          <div className="temp">{Math.round(weatherData?.main?.temp)}°C</div>
          <div className="weather-desc">
            {weatherData?.weather?.[0]?.description}
          </div>

          <div className="weather-info">
            <div className="info-card">
              <h4>Feels Like</h4>
              <p>{Math.round(weatherData?.main?.feels_like)}°C</p>
            </div>

            <div className="info-card">
              <h4>Humidity</h4>
              <p>{weatherData?.main?.humidity}%</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default Weather;
