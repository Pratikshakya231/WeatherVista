
import { useState, useEffect } from "react";
import { getWeather } from "../services/weatherService";
import WeatherCard from "../components/WeatherCard";

const cities = [
  "Kathmandu",
  "London",
  "New York",
  "Tokyo",
  "Dubai",
  "Sydney"
];

export default function HomePage() {
  const [city, setCity] = useState("Kathmandu");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [unit, setUnit] = useState(() => {
    return localStorage.getItem("unit") || "C";
  });

  useEffect(() => {
    localStorage.setItem("unit", unit);
  }, [unit]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchWeather() {
      setLoading(true);
      setError("");

      try {
        const data = await getWeather(city, controller.signal);
        setWeather(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Unable to fetch weather data.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchWeather();

    return () => {
      controller.abort();
    };
  }, [city]);

  function handleUnitChange() {
    setUnit((previousUnit) =>
      previousUnit === "C" ? "F" : "C"
    );
  }

  return (
    <main className="container">
      <section className="hero">
        <p className="subtitle">WEATHER AT YOUR FINGERTIPS</p>
        <h1>Weather Dashboard</h1>
        <p>
          Discover current weather conditions around the world.
        </p>
      </section>

      <section className="controls">
        <div className="city-control">
          <label htmlFor="city">Choose your city</label>

          <select
            id="city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            {cities.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <button
          className="unit-button"
          type="button"
          onClick={handleUnitChange}
        >
          Switch to °{unit === "C" ? "F" : "C"}
        </button>
      </section>

      {loading && (
        <p className="status">
          Loading weather information...
        </p>
      )}

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      {weather && !loading && !error && (
        <WeatherCard weather={weather} unit={unit} />
      )}
    </main>
  );
}
