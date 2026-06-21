import type { WeatherCurrent } from "../types/weather";

/**
 * Partial WeatherAPI response structure (only fields we use).
 */
type WeatherApiResponse = {
  location?: { name?: string; country?: string };
  current?: {
    temp_c?: number;
    wind_kph?: number;
    condition?: { text?: string; icon?: string };
  };
};

/**
 * Fetch current weather by English locality name.
 * Logs the final URL before sending the request (instructor requirement).
 * Supports AbortSignal to avoid stuck loading / race conditions.
 */
export async function fetchCurrentWeather(
  localityEn: string,
  signal?: AbortSignal
): Promise<WeatherCurrent> {
  const key = import.meta.env.VITE_WEATHER_API_KEY as string | undefined;

  if (!key) {
    throw new Error("Missing API key (VITE_WEATHER_API_KEY)");
  }

  const url =
    `https://api.weatherapi.com/v1/current.json` +
    `?key=${encodeURIComponent(key)}` +
    `&q=${encodeURIComponent(localityEn)}`;

  // Instructor requirement: show the URL before sending the request
  console.log("Weather API URL:", url);

  const res = await fetch(url, { signal });

  if (!res.ok) {
    // Keep it simple for the project, but still useful for debugging
    throw new Error(`Failed to load weather (HTTP ${res.status})`);
  }

  const data = (await res.json()) as WeatherApiResponse;

  const country = data.location?.country ?? "";
  const city = data.location?.name ?? "";
  const tempC = Number(data.current?.temp_c ?? 0);
  const windKph = Number(data.current?.wind_kph ?? 0);
  const conditionText = data.current?.condition?.text ?? "";
  const iconRaw = data.current?.condition?.icon ?? "";
  const iconUrl = iconRaw.startsWith("http") ? iconRaw : `https:${iconRaw}`;

  return { country, city, tempC, conditionText, windKph, iconUrl };
}
