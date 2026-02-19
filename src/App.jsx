import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);

  const fakeWeather = () => {
    const temps = [22, 25, 28, 30, 18, 35];
    const conditions = ["Sunny", "Cloudy", "Rainy", "Haze", "Windy"];
    const humidity = Math.floor(Math.random() * 40) + 40;
    const wind = (Math.random() * 5 + 1).toFixed(1);

    return {
      temp: temps[Math.floor(Math.random() * temps.length)],
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      humidity,
      wind,
    };
  };

  const handleSearch = () => {
    if (city.trim() === "") return;
    const data = fakeWeather();
    setWeatherData(data);
  };

  const goBack = () => {
    setWeatherData(null);
    setCity("");
  };

  return (
    <div className="app">
      {!weatherData ? (
        <div className="card">
          <h1>Weather App</h1>
          <input
            type="text"
            placeholder="Enter City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={handleSearch}>Get Weather</button>
        </div>
      ) : (
        <div className="card">
          <h2>{city}</h2>
          <h3>{weatherData.temp}°C</h3>
          <p>Condition: {weatherData.condition}</p>
          <p>Humidity: {weatherData.humidity}%</p>
          <p>Wind Speed: {weatherData.wind} m/s</p>
          <button onClick={goBack}>Search Again</button>
        </div>
      )}
    </div>
  );
}

export default App;
