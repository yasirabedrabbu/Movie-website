"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import { BookmarkAdd01Icon, BookmarkCheck01Icon } from "@hugeicons/core-free-icons";

const KEY = "dhakaflix:watchlist";

export default function WatchlistButton({ movie }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const list = JSON.parse(localStorage.getItem(KEY) || "[]");
      setSaved(list.some((item) => item.id === movie.id));
    } catch {}
  }, [movie.id]);

  const toggle = () => {
    try {
      const list = JSON.parse(localStorage.getItem(KEY) || "[]");
      const next = saved
        ? list.filter((item) => item.id !== movie.id)
        : [...list, { id: movie.id, title: movie.title, poster: movie.poster }];
      localStorage.setItem(KEY, JSON.stringify(next));
      setSaved(!saved);
    } catch {}
  };

  return (
    <button type="button" className="btn btn-ghost" onClick={toggle} aria-pressed={saved}>
      <Icon icon={saved ? BookmarkCheck01Icon : BookmarkAdd01Icon} size={19} />
      {saved ? "In watchlist" : "Add to watchlist"}
    </button>
  );
}
