export default function SkeletonGrid({ count = 12 }) {
  return (
    <div className="movie-grid">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i}>
          <div className="skeleton" style={{ aspectRatio: "2/3", borderRadius: 16 }} />
          <div className="skeleton" style={{ height: 14, borderRadius: 6, marginTop: 10, width: "80%" }} />
          <div className="skeleton" style={{ height: 12, borderRadius: 6, marginTop: 6, width: "40%" }} />
        </div>
      ))}
    </div>
  );
}
