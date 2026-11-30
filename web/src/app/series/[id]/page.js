import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Player from "@/app/movie/[id]/Player";
import { findSeries } from "@/lib/series";

export const instant = false;

export default async function SeriesDetailPage({ params }) {
  const { id } = await params;
  const show = await findSeries(id);
  if (!show) notFound();
  const episodes = show.seasons.flatMap((season) =>
    season.episodes.map((episode) => ({
      ...episode,
      season: season.number,
      file: episode.files?.[0],
    }))
  );
  const first = episodes[0]?.file?.url;

  return (
    <>
      <Header />
      <main id="main" className="container series-detail">
        <header className="series-detail-head">
          <p className="card-meta">{show.category} · {show.year}</p>
          <h1>{show.title}</h1>
          <p>{show.seasonCount} season · {show.episodeCount} episodes</p>
        </header>
        {first && <Player src={first} title={show.title} />}
        <section className="episode-list" aria-labelledby="episodes-title">
          <h2 id="episodes-title">Episodes</h2>
          {episodes.map((episode) => (
            <a className="episode-row" href={`#episode-${episode.season}-${episode.number}`} key={`${episode.season}-${episode.number}`}>
              <strong>S{String(episode.season).padStart(2, "0")}E{String(episode.number).padStart(2, "0")}</strong>
              <span>{episode.file?.name || "Unavailable"}</span>
            </a>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
