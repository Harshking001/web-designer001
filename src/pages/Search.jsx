import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { tmdb } from "../tmdb.js";
import MovieCard from "../components/MovieCard.jsx";
import SkeletonGrid from "../components/SkeletonGrid.jsx";
import { AdBanner, AdInline } from "../components/AdBanner.jsx";

export default function Search() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q") || "";
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (!q) return;
    setLoading(true);
    tmdb.search(q, page)
      .then(setData)
      .finally(() => setLoading(false));
  }, [q, page]);

  return (
    <div className="container" style={{ paddingTop: 100, paddingBottom: 80 }}>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: 38, marginBottom: 6, letterSpacing: "0.03em" }}>
        Search Results
      </h1>
      <p style={{ color: "var(--muted)", marginBottom: 32, fontSize: 14 }}>
        {data ? `${data.total_results.toLocaleString()} results for "${q}"` : `Searching for "${q}"…`}
      </p>

      <div style={{ marginBottom: 32 }}><AdBanner /></div>

      {loading && <SkeletonGrid />}

      {data && data.results.length === 0 && (
        <div style={{ textAlign: "center", padding: "80px 0", color: "var(--muted)" }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
          <p>No movies found for "{q}". Try a different title.</p>
        </div>
      )}

      {data && data.results.length > 0 && (
        <>
          <div className="movie-grid">
            {data.results.slice(0, 10).map((m, i) => <MovieCard key={m.id} movie={m} index={i} />)}
          </div>
          <div style={{ margin: "32px 0" }}><AdInline /></div>
          <div className="movie-grid">
            {data.results.slice(10).map((m, i) => <MovieCard key={m.id} movie={m} index={i + 10} />)}
          </div>

          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 48, alignItems: "center" }}>
            <button className="btn btn-ghost" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} style={{ opacity: page === 1 ? 0.4 : 1 }}>← Prev</button>
            <span style={{ color: "var(--muted)", fontSize: 14 }}>{page} / {data.total_pages}</span>
            <button className="btn btn-ghost" onClick={() => setPage(p => p + 1)} disabled={page >= data.total_pages} style={{ opacity: page >= data.total_pages ? 0.4 : 1 }}>Next →</button>
          </div>
        </>
      )}
    </div>
  );
}
