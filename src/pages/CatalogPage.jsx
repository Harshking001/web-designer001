import { useState } from "react";
import { useFetch } from "../hooks/useFetch.js";
import MovieCard from "../components/MovieCard.jsx";
import SkeletonGrid from "../components/SkeletonGrid.jsx";
import { AdBanner, AdInline } from "../components/AdBanner.jsx";

export default function CatalogPage({ title, fetcher }) {
  const [page, setPage] = useState(1);
  const { data, loading, error } = useFetch(() => fetcher(page), [page]);

  return (
    <div className="container" style={{ paddingTop: 100, paddingBottom: 80 }}>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: 42, marginBottom: 8, letterSpacing: "0.03em" }}>
        {title}
      </h1>
      <p style={{ color: "var(--muted)", marginBottom: 32, fontSize: 14 }}>
        Page {page} of {data?.total_pages ?? "…"}
      </p>

      <div style={{ marginBottom: 32 }}>
        <AdBanner />
      </div>

      {loading && <SkeletonGrid />}
      {error && <p style={{ color: "var(--red)" }}>Failed to load: {error}</p>}

      {data && (
        <>
          <div className="movie-grid">
            {data.results.slice(0, 10).map((m, i) => (
              <MovieCard key={m.id} movie={m} index={i} />
            ))}
          </div>

          <div style={{ margin: "32px 0" }}>
            <AdInline />
          </div>

          <div className="movie-grid">
            {data.results.slice(10).map((m, i) => (
              <MovieCard key={m.id} movie={m} index={i + 10} />
            ))}
          </div>
        </>
      )}

      {/* Pagination */}
      <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 48, alignItems: "center" }}>
        <button
          className="btn btn-ghost"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          style={{ opacity: page === 1 ? 0.4 : 1 }}
        >
          ← Prev
        </button>
        <span style={{ color: "var(--muted)", fontSize: 14 }}>
          {page} / {data?.total_pages ?? "…"}
        </span>
        <button
          className="btn btn-ghost"
          onClick={() => setPage((p) => p + 1)}
          disabled={page >= (data?.total_pages ?? 1)}
          style={{ opacity: page >= (data?.total_pages ?? 1) ? 0.4 : 1 }}
        >
          Next →
        </button>
      </div>

      <div style={{ marginTop: 48 }}>
        <AdBanner />
      </div>
    </div>
  );
}
