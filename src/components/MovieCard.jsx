import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { poster, year } from "../tmdb.js";

export default function MovieCard({ movie, index = 0 }) {
  const img = poster(movie.poster_path);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.4) }}
    >
      <Link to={`/movie/${movie.id}`} style={{ display: "block" }}>
        <div style={{
          borderRadius: "var(--radius-lg)",
          overflow: "hidden",
          background: "var(--surface)",
          border: "1px solid var(--border)",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
          position: "relative",
        }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-4px)";
            e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.6)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          {/* Poster */}
          <div style={{ aspectRatio: "2/3", overflow: "hidden", position: "relative" }}>
            {img ? (
              <img
                src={img}
                alt={movie.title}
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <div style={{
                width: "100%", height: "100%",
                background: "var(--surface2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 40,
              }}>
                🎬
              </div>
            )}
            {/* Rating badge */}
            {movie.vote_average > 0 && (
              <div style={{
                position: "absolute", top: 8, right: 8,
                background: "rgba(0,0,0,0.8)",
                backdropFilter: "blur(6px)",
                border: "1px solid rgba(245,166,35,0.4)",
                borderRadius: 6,
                padding: "3px 7px",
                fontSize: 12, fontWeight: 700,
                color: "var(--amber)",
              }}>
                ★ {movie.vote_average.toFixed(1)}
              </div>
            )}
          </div>

          {/* Info */}
          <div style={{ padding: "12px 12px 14px" }}>
            <div style={{
              fontSize: 13, fontWeight: 600,
              whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              lineHeight: 1.3,
            }}>
              {movie.title}
            </div>
            <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>
              {year(movie.release_date)}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
