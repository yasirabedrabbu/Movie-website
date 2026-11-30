import { readFile } from "node:fs/promises";
import path from "node:path";
import { proxyImg } from "./movies";

const FILE = path.join(process.cwd(), "public", "series.json");

export async function listSeries({ category = "All", query = "" } = {}) {
  const data = JSON.parse(await readFile(FILE, "utf8"));
  const needle = query.toLowerCase().trim();
  const series = data.series
    .filter((show) => category === "All" || show.category === category)
    .filter((show) => !needle || show.title.toLowerCase().includes(needle))
    .map((show) => ({
      ...show,
      poster: proxyImg(show.poster),
      episodeLabel: `${show.seasonCount} season${show.seasonCount === 1 ? "" : "s"} · ${show.episodeCount} episodes`,
    }));
  return { series, categories: [...new Set(data.series.map((show) => show.category))] };
}

export async function findSeries(id) {
  const data = JSON.parse(await readFile(FILE, "utf8"));
  return data.series.find((show) => show.id === id) || null;
}
