export default function Hero({ scrollTo }) {
  return (
<section id="home" style={{
        background: "linear-gradient(135deg, #0d2461 0%, #1565C0 50%, #0288D1 100%)",
        color: "white", padding: "80px 24px 100px", position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -80, right: -80, width: 400, height: 400,
          borderRadius: "50%", background: "rgba(255,255,255,0.05)",
        }} />
        <div style={{
          position: "absolute", bottom: -60, left: -60, width: 300, height: 300,
          borderRadius: "50%", background: "rgba(255,255,255,0.04)",
        }} />
        <div style={{ maxWidth: 860, margin: "0 auto", textAlign: "center", position: "relative", animation: "fadeUp 0.8s ease both" }}>
          <div className="hero-badge" style={{
            display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.15)",
            borderRadius: 30, padding: "8px 20px", marginBottom: 28, fontSize: 13, fontWeight: 700,
            backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.2)",
          }}>
            ⚡ Same-Day Service Available &nbsp;•&nbsp; Delhi NCR
          </div>
          <h1 style={{
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
            fontSize: "clamp(42px, 8vw, 80px)", margin: "0 0 20px", lineHeight: 1.05,
            letterSpacing: -1,
          }}>
            Delhi's Most Trusted<br />
            <span style={{ color: "#7ecfff" }}>AC Repair & Service</span>
          </h1>
          <p style={{ fontSize: 18, opacity: 0.88, maxWidth: 560, margin: "0 auto 36px", lineHeight: 1.7 }}>
            Expert AC technicians at your doorstep. Fast, affordable, and 100% transparent pricing for all AC brands.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => scrollTo("book")} style={{
              background: "white", color: "#1565C0", border: "none",
              borderRadius: 12, padding: "16px 36px", fontWeight: 800, fontSize: 16,
              cursor: "pointer", boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
              transition: "transform 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.04)"}
              onMouseLeave={e => e.currentTarget.style.transform = "none"}
            >
              📅 Book a Service
            </button>
            <button onClick={() => scrollTo("services")} style={{
              background: "transparent", color: "white",
              border: "2px solid rgba(255,255,255,0.5)",
              borderRadius: 12, padding: "16px 36px", fontWeight: 700, fontSize: 16,
              cursor: "pointer", transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.borderColor = "white"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.5)"; }}
            >
              View Services →
            </button>
          </div>
 
          {/* Stats */}
          <div style={{ display: "flex", gap: 40, justifyContent: "center", marginTop: 60, flexWrap: "wrap" }}>
            {[["5,000+","Customers Served"], ["4.8★","Avg Rating"], ["60 min","Response Time"], ["10+","Years Exp."]].map(([val, label]) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 34, lineHeight: 1 }}>{val}</div>
                <div style={{ fontSize: 13, opacity: 0.75, marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

        );
}