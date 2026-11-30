import { NextResponse } from "next/server";
import { listMovies } from "@/lib/movies";

const VALUE_LIMIT = 100;

function value(params, key, fallback = "") {
  return String(params.get(key) || fallback).trim().slice(0, VALUE_LIMIT);
}

export async function GET(request) {
  try {
    const params = new URL(request.url).searchParams;
    const result = await listMovies({
      category: value(params, "category", "All"),
      query: value(params, "q"),
      page: value(params, "page", "1"),
      pageSize: value(params, "pageSize", "60"),
      sort: value(params, "sort", "new"),
      quality: value(params, "quality", "All"),
      lang: value(params, "lang", "All"),
      decade: value(params, "decade", "All"),
    });

    return NextResponse.json(result, {
      headers: { "Cache-Control": "private, max-age=30" },
    });
  } catch {
    return NextResponse.json(
      { error: "Could not load movies" },
      { status: 500 }
    );
  }
}
