import "./About.css";

export default function About() {
  return (
    <div className="about">
      <div className="pageHero">
        <div>
          <h1 className="pageHero__title">About This Project</h1>
          <p className="pageHero__sub">
            A React-based weather application for cities in Israel.
          </p>
        </div>

        <div className="pill">Weather App</div>
      </div>

      <div className="aboutGrid">
        <section className="card">
          <h2 className="card__title">Project Overview</h2>
          <p className="card__text">
            This website allows users to select a city in Israel and view the
            current weather conditions in real time. The weather data is fetched
            dynamically from an external API, and each search is saved for later
            viewing in the History page.
          </p>
        </section>

        <section className="card">
          <h2 className="card__title">Technologies & Data Sources</h2>
          <ul className="list">
            <li>React + TypeScript (Vite)</li>
            <li>Israeli Government Open Data API (cities list)</li>
            <li>WeatherAPI (current weather data)</li>
          </ul>
        </section>

        <section className="card">
          <h2 className="card__title">Developer</h2>
          <p className="card__text">
            Name: Oren Meshulam <br />
            Course: HTML | CSS | TypeScript | React | API
          </p>
        </section>
      </div>
    </div>
  );
}
