import { Link } from "react-router-dom";
import MovieCard from "./MovieCard.jsx";

export default function MovieRow({ title, movies = [], seeAllTo }) {
  return (
    <section style={{ marginBottom: 48 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, letterSpacing: "0.03em" }}>
          {title}
        </h2>
        {seeAllTo && (
          <Link to={seeAllTo} style={{ fontSize: 13, color: "var(--amber)", fontWeight: 600 }}>
            See all →
          </Link>
        )}
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
        gap: 16,
      }}>
        {movies.slice(0, 8).map((m, i) => (
          <MovieCard key={m.id} movie={m} index={i} />
        ))}
      </div>
    </section>
  );
}
