import type { City } from "../types/city";

const CITIES_URL =
  "https://data.gov.il/api/3/action/datastore_search?resource_id=8f714b6f-c35c-4b40-a0e7-547b675eee0e&limit=32000";

type GovApiResponse = {
  result?: { records?: Array<Record<string, unknown>> };
};

export async function fetchCities(): Promise<City[]> {
  const res = await fetch(CITIES_URL);
  if (!res.ok) throw new Error("Failed to load cities list");

  const data = (await res.json()) as GovApiResponse;
  const records = data.result?.records ?? [];

  const cities: City[] = records
    .map((r) => ({
      city_name_he: String(r["city_name_he"] ?? "").trim(),
      city_name_en: String(r["city_name_en"] ?? "").trim(),
    }))
    .filter((c) => c.city_name_he && c.city_name_en);

  // remove duplicates by EN:
  const unique = new Map<string, City>();
  for (const c of cities) unique.set(c.city_name_en.toUpperCase(), c);

  return Array.from(unique.values()).sort((a, b) =>
    a.city_name_he.localeCompare(b.city_name_he, "he")
  );
}
