import { useEffect, useMemo, useState } from "react";
import type { City } from "../../types/city";
import type { WeatherCurrent } from "../../types/weather";
import { fetchCities } from "../../services/citiesApi";
import { fetchCurrentWeather } from "../../services/weatherApi";
import "./Home.css";

type HistoryRow = {
  dateTime: string;
  city: string;
  country: string;
};

const HISTORY_KEY = "weatherHistory";

function readHistorySafe(): HistoryRow[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY) || "[]";
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as HistoryRow[]) : [];
  } catch {
    return [];
  }
}

function writeHistorySafe(rows: HistoryRow[]) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(rows));
  } catch {
    // ignore
  }
}

export default function Home() {
  const [cities, setCities] = useState<City[]>([]);
  const [selectedCityEn, setSelectedCityEn] = useState("");
  const [weather, setWeather] = useState<WeatherCurrent | null>(null);

  const [isLoadingCities, setIsLoadingCities] = useState(false);
  const [isLoadingWeather, setIsLoadingWeather] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function run() {
      try {
        setIsLoadingCities(true);
        setError(null);

        const list = await fetchCities();
        if (!mounted) return;

        setCities(list);
      } catch {
        if (!mounted) return;
        setError("Failed to load cities");
      } finally {
        if (!mounted) return;
        setIsLoadingCities(false);
      }
    }

    run();
    return () => {
      mounted = false;
    };
  }, []);

  const selectedCityHe = useMemo(() => {
    return (
      cities.find((c) => c.city_name_en === selectedCityEn)?.city_name_he ||
      selectedCityEn
    );
  }, [cities, selectedCityEn]);

  useEffect(() => {
    if (!selectedCityEn) {
      setWeather(null);
      setError(null);
      return;
    }

    const controller = new AbortController();

    async function run() {
      try {
        setIsLoadingWeather(true);
        setError(null);

        const data = await fetchCurrentWeather(selectedCityEn, controller.signal);
        setWeather(data);

        const history = readHistorySafe();
        history.push({
          dateTime: new Date().toLocaleString("he-IL"),
          city: selectedCityHe,
          country: data.country,
        });
        writeHistorySafe(history);
      } catch (err: any) {
        if (err?.name === "AbortError") return;

        console.error("Weather fetch error:", err);
        setWeather(null);
        setError("Failed to load weather");
      } finally {
        setIsLoadingWeather(false);
      }
    }

    run();
    return () => {
      controller.abort();
    };
  }, [selectedCityEn, selectedCityHe]);

  return (
    <div className="home">
      <div className="hero">
        <div className="hero__content">
          <h1 className="hero__title">Israel Weather</h1>
          <p className="hero__sub">
            Pick a city and get the current weather instantly.
          </p>
        </div>

        <div className="hero__chip">Live • WeatherAPI</div>
      </div>

      <div className="layout">
        <section className="panel panel--left">
          <h2 className="panel__title">Search</h2>
          <p className="panel__sub">
            Cities are loaded from the Israeli government dataset.
          </p>

          <label htmlFor="citySelect" className="fieldLabel">
            Select City
          </label>

          <div className="field">
            <select
              id="citySelect"
              value={selectedCityEn}
              onChange={(e) => setSelectedCityEn(e.target.value)}
              disabled={isLoadingCities}
              className="select"
            >
              <option value="">
                {isLoadingCities ? "Loading cities..." : "Select a city"}
              </option>

              {cities.map((city) => (
                <option key={city.city_name_en} value={city.city_name_en}>
                  {city.city_name_he}
                </option>
              ))}
            </select>

            <div className="field__hint">
              {selectedCityEn ? `Selected: ${selectedCityHe}` : "No city selected"}
            </div>
          </div>

          {error && <div className="alert alert--error">{error}</div>}
          {isLoadingWeather && (
            <div className="alert alert--info">Loading weather...</div>
          )}
        </section>

        <section className="panel panel--right">
          <div className="panel__head">
            <h2 className="panel__title">Current Weather</h2>
            <span className="pill">{weather ? weather.city : "—"}</span>
          </div>

          {!weather && !isLoadingWeather ? (
            <div className="empty">
              <div className="empty__icon">☀️</div>
              <div className="empty__title">Choose a city</div>
              <div className="empty__sub">Weather details will appear here.</div>
            </div>
          ) : null}

          {weather && !isLoadingWeather ? (
            <div className="weatherCard2">
              <div className="weatherCard2__top">
                <div>
                  <div className="weatherCard2__city">{weather.city}</div>
                  <div className="weatherCard2__country">{weather.country}</div>
                </div>

                <img
                  className="weatherCard2__icon"
                  src={weather.iconUrl}
                  alt={weather.conditionText}
                />
              </div>

              <div className="weatherCard2__temp">
                {weather.tempC}°C
                <span className="weatherCard2__cond">{weather.conditionText}</span>
              </div>

              <div className="stats">
                <div className="stat">
                  <div className="stat__k">Wind</div>
                  <div className="stat__v">{weather.windKph} kph</div>
                </div>

                <div className="stat">
                  <div className="stat__k">Updated</div>
                  <div className="stat__v">{new Date().toLocaleTimeString("he-IL")}</div>
                </div>
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
