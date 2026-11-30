import Link from "next/link";
import Poster from "./Poster";

export default function CategoryTiles({ tiles }) {
  return (
    <div className="tiles">
      {tiles.map((t) => (
        <Link key={t.slug} href={`/category/${t.slug}`} className="tile">
          <Poster
            src={t.poster}
            alt={`${t.name} category poster`}
            fallback={t.name}
          />
          <span>
            <strong>{t.name}</strong>
            <small className="card-meta">{t.count} movies</small>
          </span>
        </Link>
      ))}
    </div>
  );
}
