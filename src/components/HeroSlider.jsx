import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { backdrop, year } from "../tmdb.js";

export default function HeroSlider({ movies = [] }) {
  const [idx, setIdx] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setIdx((i) => (i + 1) % movies.length);
  }, [movies.length]);

  useEffect(() => {
    if (movies.length < 2) return;
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next, movies.length]);

  if (!movies.length) return null;
  const movie = movies[idx];
  const bg = backdrop(movie.backdrop_path, "original");

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? "8%" : "-8%", opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? "-8%" : "8%", opacity: 0 }),
  };

  return (
    <div style={{
      position: "relative", height: "92vh", minHeight: 560, overflow: "hidden",
      marginBottom: 64,
    }}>
      <AnimatePresence custom={direction} mode="sync">
        <motion.div
          key={movie.id}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Background */}
          {bg && (
            <div style={{
              position: "absolute", inset: 0,
              backgroundImage: `url(${bg})`,
              backgroundSize: "cover", backgroundPosition: "center top",
            }} />
          )}
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to right, rgba(10,10,15,0.95) 30%, rgba(10,10,15,0.3) 70%, rgba(10,10,15,0.6) 100%)",
          }} />
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0, height: "40%",
            background: "linear-gradient(to top, var(--bg), transparent)",
          }} />

          {/* Content */}
          <div className="container" style={{
            position: "relative", height: "100%",
            display: "flex", flexDirection: "column", justifyContent: "center",
            paddingTop: 80,
          }}>
            <div style={{ maxWidth: 560 }}>
              <span className="chip" style={{ marginBottom: 16 }}>
                ★ {movie.vote_average?.toFixed(1)} · {year(movie.release_date)}
              </span>
              <h1 style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(40px, 7vw, 80px)",
                lineHeight: 0.95,
                letterSpacing: "0.02em",
                marginBottom: 16,
              }}>
                {movie.title}
              </h1>
              <p style={{
                fontSize: 15, color: "rgba(232,232,240,0.8)",
                lineHeight: 1.6, marginBottom: 28,
                display: "-webkit-box",
                WebkitLineClamp: 3,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}>
                {movie.overview}
              </p>
              <div style={{ display: "flex", gap: 12 }}>
                <Link to={`/movie/${movie.id}`} className="btn btn-primary">
                  ▶ View Details
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Dots */}
      <div style={{
        position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)",
        display: "flex", gap: 8,
      }}>
        {movies.map((_, i) => (
          <button
            key={i}
            onClick={() => { setDirection(i > idx ? 1 : -1); setIdx(i); }}
            style={{
              width: i === idx ? 24 : 8, height: 8,
              borderRadius: 99, background: i === idx ? "var(--amber)" : "rgba(255,255,255,0.3)",
              transition: "all 0.3s ease", cursor: "pointer",
            }}
          />
        ))}
      </div>

      {/* Arrow controls */}
      <button
        onClick={() => { setDirection(-1); setIdx((i) => (i - 1 + movies.length) % movies.length); }}
        style={{
          position: "absolute", left: 20, top: "50%", transform: "translateY(-50%)",
          background: "rgba(0,0,0,0.5)", borderRadius: "50%",
          width: 44, height: 44, fontSize: 18, color: "#fff",
          display: "flex", alignItems: "center", justifyContent: "center",
          backdropFilter: "blur(6px)",
        }}
      >‹</button>
      <button
        onClick={() => { setDirection(1); next(); }}
        style={{
          position: "absolute", right: 20, top: "50%", transform: "translateY(-50%)",
          background: "rgba(0,0,0,0.5)", borderRadius: "50%",
          width: 44, height: 44, fontSize: 18, color: "#fff",
          display: "flex", alignItems: "center", justifyContent: "center",
          backdropFilter: "blur(6px)",
        }}
      >›</button>
    </div>
  );
}
