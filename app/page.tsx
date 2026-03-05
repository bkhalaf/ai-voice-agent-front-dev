export default function Home() {
  return (
    <main style={styles.page}>
      {/* Animated background orbs */}
      <div style={styles.orbBlue} />
      <div style={styles.orbPurple} />

      <div style={styles.container}>
        {/* Logo */}
        <div style={styles.logoWrap}>
          <div style={styles.logoIcon}>
            {/* CPU icon SVG (matches bi-cpu-fill used in backend) */}
            <svg
              width="22"
              height="22"
              viewBox="0 0 16 16"
              fill="currentColor"
              style={{ color: "#fff" }}
            >
              <path d="M5 0a.5.5 0 0 1 .5.5V2h1V.5a.5.5 0 0 1 1 0V2h1V.5a.5.5 0 0 1 1 0V2h1V.5a.5.5 0 0 1 1 0V2A2.5 2.5 0 0 1 14 4.5h1.5a.5.5 0 0 1 0 1H14v1h1.5a.5.5 0 0 1 0 1H14v1h1.5a.5.5 0 0 1 0 1H14v1h1.5a.5.5 0 0 1 0 1H14A2.5 2.5 0 0 1 11.5 14v1.5a.5.5 0 0 1-1 0V14h-1v1.5a.5.5 0 0 1-1 0V14h-1v1.5a.5.5 0 0 1-1 0V14h-1v1.5a.5.5 0 0 1-1 0V14A2.5 2.5 0 0 1 2 11.5H.5a.5.5 0 0 1 0-1H2v-1H.5a.5.5 0 0 1 0-1H2v-1H.5a.5.5 0 0 1 0-1H2v-1H.5a.5.5 0 0 1 0-1H2A2.5 2.5 0 0 1 4.5 2V.5A.5.5 0 0 1 5 0zm-.5 3A1.5 1.5 0 0 0 3 4.5v7A1.5 1.5 0 0 0 4.5 13h7a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 11.5 3h-7zM5 6.5A1.5 1.5 0 0 1 6.5 5h3A1.5 1.5 0 0 1 11 6.5v3A1.5 1.5 0 0 1 9.5 11h-3A1.5 1.5 0 0 1 5 9.5v-3z" />
            </svg>
          </div>
          <div style={styles.logoText}>
            AI<span style={styles.logoAccent}>front</span>.be
          </div>
        </div>

        {/* Badge */}
        <div style={styles.badge}>
          <span style={styles.badgeDot} />
          AI Clinic Assistant Platform
        </div>

        {/* Headline */}
        <h1 style={styles.heading}>
          Something{" "}
          <span style={styles.headingGradient}>remarkable</span>
          <br />
          is coming
        </h1>

        {/* Subtext */}
        <p style={styles.subtext}>
          We&apos;re building the next generation AI-powered clinic assistant
          management platform. Stay tuned — we launch soon.
        </p>

        {/* Divider */}
        <div style={styles.divider} />

        {/* Footer label */}
        <p style={styles.footer}>
          &copy; {new Date().getFullYear()} AIfront.be &mdash; All rights reserved
        </p>
      </div>
    </main>
  );
}

/* ── Inline styles (brand tokens from /backend/templates/base.html) ── */
const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 60%, #080e1a 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
    padding: "24px",
  },

  /* decorative glow orbs */
  orbBlue: {
    position: "absolute",
    width: 520,
    height: 520,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(56,189,248,0.12) 0%, transparent 70%)",
    top: "-120px",
    right: "-80px",
    pointerEvents: "none",
  },
  orbPurple: {
    position: "absolute",
    width: 400,
    height: 400,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(99,102,241,0.10) 0%, transparent 70%)",
    bottom: "-100px",
    left: "-60px",
    pointerEvents: "none",
  },

  container: {
    position: "relative",
    zIndex: 1,
    textAlign: "center",
    maxWidth: 560,
    width: "100%",
  },

  /* Logo */
  logoWrap: {
    display: "inline-flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 32,
  },
  logoIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    background: "linear-gradient(135deg, #38bdf8 0%, #6366f1 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 0 28px rgba(56,189,248,0.45), 0 0 60px rgba(56,189,248,0.15)",
    flexShrink: 0,
  },
  logoText: {
    color: "#fff",
    fontWeight: 800,
    fontSize: "1.5rem",
    letterSpacing: "-0.01em",
  },
  logoAccent: {
    color: "#38bdf8",
  },

  /* Badge */
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    background: "rgba(56,189,248,0.1)",
    border: "1px solid rgba(56,189,248,0.25)",
    color: "#38bdf8",
    fontSize: "0.78rem",
    fontWeight: 600,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    padding: "6px 16px",
    borderRadius: 999,
    marginBottom: 28,
  },
  badgeDot: {
    width: 7,
    height: 7,
    borderRadius: "50%",
    background: "#38bdf8",
    boxShadow: "0 0 8px #38bdf8",
    display: "inline-block",
    animation: "none",
  },

  /* Headline */
  heading: {
    color: "#f1f5f9",
    fontSize: "clamp(2.2rem, 6vw, 3.4rem)",
    fontWeight: 800,
    lineHeight: 1.15,
    margin: "0 0 20px",
    letterSpacing: "-0.02em",
  },
  headingGradient: {
    background: "linear-gradient(90deg, #38bdf8 0%, #818cf8 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },

  /* Subtext */
  subtext: {
    color: "#94a3b8",
    fontSize: "1rem",
    lineHeight: 1.7,
    margin: "0 auto 36px",
    maxWidth: 440,
  },

  /* Divider */
  divider: {
    width: 60,
    height: 2,
    background: "linear-gradient(90deg, #38bdf8, #6366f1)",
    borderRadius: 2,
    margin: "0 auto 28px",
    opacity: 0.6,
  },

  /* Footer */
  footer: {
    color: "rgba(255,255,255,0.2)",
    fontSize: "0.75rem",
    margin: 0,
  },
};
