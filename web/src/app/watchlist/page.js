"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MovieGrid from "@/components/MovieGrid";

const KEY = "dhakaflix:watchlist";

export default function WatchlistPage() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    try {
      setMovies(JSON.parse(localStorage.getItem(KEY) || "[]"));
    } catch {
      setMovies([]);
    }
  }, []);

  return (
    <>
      <Header />
      <main id="main" className="container watchlist-page">
        <div className="section-heading">
          <h1 className="browse-title">My watchlist</h1>
          <span className="card-meta">{movies.length} saved</span>
        </div>
        {movies.length ? (
          <MovieGrid movies={movies} />
        ) : (
          <div className="empty-state">
            <h2>Your watchlist is empty</h2>
            <p>Save movies from their detail page to find them here.</p>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
