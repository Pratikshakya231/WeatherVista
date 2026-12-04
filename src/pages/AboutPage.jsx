
export default function AboutPage() {
  return (
    <main className="container content-page">
      <p className="subtitle">GET TO KNOW US</p>
      <h1>About WeatherVista</h1>

      <p>
        WeatherVista is a responsive multi-page weather
        application developed using React. It provides
        real-time weather information for cities around
        the world through a third-party weather API.
      </p>

      <h2>Technology Stack</h2>

      <div className="technology-grid">
        <div className="technology-card">
          <h3>React JS</h3>
          <p>Building reusable user interface components.</p>
        </div>

        <div className="technology-card">
          <h3>React Router</h3>
          <p>Managing navigation between application pages.</p>
        </div>

        <div className="technology-card">
          <h3>Axios</h3>
          <p>Fetching weather information from REST APIs.</p>
        </div>

        <div className="technology-card">
          <h3>OpenWeatherMap</h3>
          <p>Providing real-time weather information.</p>
        </div>

        <div className="technology-card">
          <h3>Local Storage</h3>
          <p>Saving user temperature preferences.</p>
        </div>

        <div className="technology-card">
          <h3>CSS</h3>
          <p>Creating a responsive and attractive interface.</p>
        </div>
      </div>
    </main>
  );
}
