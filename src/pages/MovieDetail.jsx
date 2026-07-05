import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { tmdb, poster, backdrop, year, runtime } from "../tmdb.js";
import { useFetch } from "../hooks/useFetch.js";
import MovieCard from "../components/MovieCard.jsx";
import { AdBanner, AdInline } from "../components/AdBanner.jsx";

export default function MovieDetail() {
  const { id } = useParams();
  const { data: movie, loading, error } = useFetch(() => tmdb.details(id), [id]);

  if (loading) return (
    <div style={{ paddingTop: 120, textAlign: "center", color: "var(--muted)" }}>
      <div style={{ fontSize: 40 }}>🎬</div>
      <p style={{ marginTop: 12 }}>Loading…</p>
    </div>
  );
  if (error) return <div style={{ paddingTop: 120, textAlign: "center", color: "var(--red)" }}>Failed to load movie.</div>;
  if (!movie) return null;

  const trailer = movie.videos?.results?.find(
    (v) => v.type === "Trailer" && v.site === "YouTube"
  );
  const cast = movie.credits?.cast?.slice(0, 8) ?? [];
  const similar = movie.similar?.results?.slice(0, 6) ?? [];
  const bg = backdrop(movie.backdrop_path, "original");
  const img = poster(movie.poster_path, "w500");

  const SMART_LINK = "https://www.effectivecpmnetwork.com/kr30q1jc?key=9624e388a2121ecc7b7c27aa3458df01";

  return (
    <div>
      {/* Backdrop hero */}
      <div style={{ position: "relative", height: "60vh", overflow: "hidden" }}>
        {bg && <img src={bg} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, var(--bg) 20%, rgba(10,10,15,0.5) 100%)" }} />
      </div>

      <div className="container" style={{ paddingBottom: 80 }}>
        {/* Main info */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 40, marginTop: -160, position: "relative", zIndex: 2 }}
          className="detail-grid"
        >
          {/* Poster */}
          <div style={{ flexShrink: 0 }}>
            {img ? (
              <img src={img} alt={movie.title} style={{ width: "100%", borderRadius: "var(--radius-lg)", boxShadow: "0 20px 60px rgba(0,0,0,0.7)" }} />
            ) : (
              <div style={{ aspectRatio: "2/3", background: "var(--surface2)", borderRadius: "var(--radius-lg)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40 }}>🎬</div>
            )}
          </div>

          {/* Details */}
          <div style={{ paddingTop: 160 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
              {movie.genres?.map((g) => <span key={g.id} className="badge">{g.name}</span>)}
            </div>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 5vw, 60px)", lineHeight: 0.95, letterSpacing: "0.02em", marginBottom: 12 }}>
              {movie.title}
            </h1>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 20, color: "var(--muted)", fontSize: 14, marginBottom: 20 }}>
              <span>📅 {year(movie.release_date)}</span>
              {movie.runtime > 0 && <span>⏱ {runtime(movie.runtime)}</span>}
              {movie.vote_average > 0 && (
                <span style={{ color: "var(--amber)", fontWeight: 600 }}>
                  ★ {movie.vote_average.toFixed(1)} ({movie.vote_count?.toLocaleString()} votes)
                </span>
              )}
            </div>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: "rgba(232,232,240,0.85)", maxWidth: 640, marginBottom: 28 }}>
              {movie.overview}
            </p>
            {trailer && (
              <a
                href={`https://www.youtube.com/watch?v=${trailer.key}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ marginRight: 12 }}
              >
                ▶ Watch Trailer
              </a>
            )}
            <a href={SMART_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              🎟 Get Tickets
            </a>
          </div>
        </motion.div>

        {/* Ad after details */}
        <div style={{ marginTop: 48 }}><AdBanner /></div>

        {/* Cast */}
        {cast.length > 0 && (
          <section style={{ marginTop: 48 }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, letterSpacing: "0.03em", marginBottom: 20 }}>CAST</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))", gap: 16 }}>
              {cast.map((person) => (
                <div key={person.id} style={{ textAlign: "center" }}>
                  <div style={{ width: "100%", aspectRatio: "1", borderRadius: "50%", overflow: "hidden", background: "var(--surface2)", marginBottom: 8 }}>
                    {person.profile_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w185${person.profile_path}`}
                        alt={person.name}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    ) : (
                      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>👤</div>
                    )}
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.3 }}>{person.name}</div>
                  <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{person.character}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Inline ad */}
        <div style={{ marginTop: 48 }}><AdInline /></div>

        {/* Similar movies */}
        {similar.length > 0 && (
          <section style={{ marginTop: 48 }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, letterSpacing: "0.03em", marginBottom: 20 }}>YOU MIGHT ALSO LIKE</h2>
            <div className="movie-grid">
              {similar.map((m, i) => <MovieCard key={m.id} movie={m} index={i} />)}
            </div>
          </section>
        )}

        <div style={{ marginTop: 48 }}><AdBanner /></div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .detail-grid { grid-template-columns: 1fr !important; }
          .detail-grid > div:first-child { max-width: 180px; }
          .detail-grid > div:last-child { padding-top: 0 !important; }
        }
      `}</style>
    </div>
  );
}
