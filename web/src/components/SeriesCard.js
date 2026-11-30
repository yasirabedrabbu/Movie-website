import Link from "next/link";

export default function SeriesCard({ show }) {
  return (
    <Link className="series-card" href={`/series/${show.id}`}>
      {show.poster ? (
        <img src={show.poster} alt={`${show.title} poster`} loading="lazy" />
      ) : (
        <div className="card-fallback">{show.title}</div>
      )}
      <div className="series-card-copy">
        <strong>{show.title}</strong>
        <span>{show.year} · {show.episodeLabel}</span>
      </div>
    </Link>
  );
}
