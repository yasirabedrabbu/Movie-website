import Link from "next/link";
import Poster from "./Poster";

export default function MovieCard({ movie }) {
  return (
    <Link className="card" href={`/movie/${movie.id}`}>
      <Poster
        src={movie.poster}
        alt={`${movie.title} poster`}
        fallback={movie.title}
      />
      {movie.quality && <span className="badge">{movie.quality}</span>}
      <div className="card-overlay">
        <div className="card-title">{movie.title}</div>
        <div className="card-meta">
          {[movie.year, movie.category].filter(Boolean).join(" · ")}
        </div>
      </div>
    </Link>
  );
}
