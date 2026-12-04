
export default function WeatherCard({ weather, unit }) {
  const temperature =
    unit === "C"
      ? weather.main.temp
      : (weather.main.temp * 9) / 5 + 32;

  const feelsLike =
    unit === "C"
      ? weather.main.feels_like
      : (weather.main.feels_like * 9) / 5 + 32;

  return (
    <section className="weather-card">
      <div className="weather-heading">
        <div>
          <p className="weather-label">Current Weather</p>
          <h2>{weather.name}, {weather.sys.country}</h2>
        </div>

        <img
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt={weather.weather[0].description}
        />
      </div>

      <div className="temperature">
        {temperature.toFixed(1)}°{unit}
      </div>

      <p className="condition">
        {weather.weather[0].description}
      </p>

      <div className="weather-details">
        <div className="detail">
          <span>Humidity</span>
          <h3>{weather.main.humidity}%</h3>
        </div>

        <div className="detail">
          <span>Feels Like</span>
          <h3>{feelsLike.toFixed(1)}°{unit}</h3>
        </div>

        <div className="detail">
          <span>Wind Speed</span>
          <h3>{weather.wind.speed} m/s</h3>
        </div>

        <div className="detail">
          <span>Pressure</span>
          <h3>{weather.main.pressure} hPa</h3>
        </div>
      </div>
    </section>
  );
}
