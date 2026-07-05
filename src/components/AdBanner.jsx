const SMART_LINK = "https://www.effectivecpmnetwork.com/kr30q1jc?key=9624e388a2121ecc7b7c27aa3458df01";

export function AdBanner({ label = "Advertisement" }) {
  return (
    <a
      href={SMART_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="ad-banner"
      style={{ textDecoration: "none" }}
      aria-label="Sponsored advertisement"
    >
      <div>
        <div style={{ fontSize: 10, letterSpacing: "0.1em", color: "var(--muted)", marginBottom: 6 }}>
          SPONSORED
        </div>
        <div style={{ fontSize: 15, fontWeight: 600, color: "var(--amber)" }}>
          🎬 Discover More — Special Offer Inside
        </div>
        <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 4 }}>
          Click to reveal today's exclusive deal for movie fans
        </div>
      </div>
      <div style={{
        background: "var(--amber)",
        color: "#000",
        padding: "8px 18px",
        borderRadius: 99,
        fontSize: 13,
        fontWeight: 700,
        whiteSpace: "nowrap",
        flexShrink: 0,
      }}>
        See Offer →
      </div>
    </a>
  );
}

export function AdInline() {
  return (
    <a
      href={SMART_LINK}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "linear-gradient(135deg, #1a1a0f 0%, #1c1c27 100%)",
        border: "1px solid rgba(245,166,35,0.25)",
        borderRadius: "var(--radius)",
        padding: "12px 16px",
        gap: 12,
        textDecoration: "none",
        cursor: "pointer",
        transition: "border-color 0.2s",
      }}
    >
      <div style={{ fontSize: 13, color: "var(--muted)" }}>
        <span style={{ color: "var(--amber)", fontWeight: 600 }}>⚡ Sponsored:</span>{" "}
        Exclusive entertainment deals for you
      </div>
      <span style={{ fontSize: 12, color: "var(--amber)", fontWeight: 600, whiteSpace: "nowrap" }}>
        View →
      </span>
    </a>
  );
}
