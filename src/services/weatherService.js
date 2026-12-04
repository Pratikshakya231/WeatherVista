const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export async function getWeather(city, signal) {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`,
    { signal }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to fetch weather.");
  }

  return data;
}