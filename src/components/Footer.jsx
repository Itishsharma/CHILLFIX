export default function Footer({ scrollTo }) {
  return (
    <footer style={{ background: "#0d2461", color: "white", padding: "50px 24px 30px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 40, marginBottom: 40 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: "linear-gradient(135deg,#1565C0,#0288D1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>❄️</div>
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 22 }}>CHILLFIX AC REPAIR</span>
              </div>
              <p style={{ opacity: 0.7, fontSize: 14, lineHeight: 1.8, maxWidth: 320 }}>Delhi NCR's trusted AC repair and service company. Fast, affordable, and reliable — since 2014.</p>
              <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
                {["📘","📸","🐦"].map((icon, i) => (
                  <div key={i} style={{ width: 36, height: 36, background: "rgba(255,255,255,0.1)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, cursor: "pointer" }}>{icon}</div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 800, marginBottom: 16, fontSize: 14 }}>Quick Links</div>
              {["Home","Services","About Us","Book a Service"].map(l => (
                <div key={l} style={{ opacity: 0.7, marginBottom: 10, fontSize: 14, cursor: "pointer" }} onClick={() => scrollTo(l.toLowerCase().split(" ")[0])}>{l}</div>
              ))}
            </div>
            <div>
              <div style={{ fontWeight: 800, marginBottom: 16, fontSize: 14 }}>Contact</div>
              {[["📞","98765 43210"],["📧","support@chillfix.in"],["📍","Delhi, Noida, Gurgaon, Faridabad"],["⏰","Mon–Sat: 9 AM – 7 PM"]].map(([icon, val]) => (
                <div key={val} style={{ display: "flex", gap: 8, marginBottom: 10, opacity: 0.75, fontSize: 13 }}>
                  <span>{icon}</span><span>{val}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <div style={{ opacity: 0.55, fontSize: 13 }}>© 2026 ChillFix AC Repair. All rights reserved.</div>
            <div style={{ opacity: 0.55, fontSize: 13 }}>Made with ❤️ in Delhi</div>
          </div>
        </div>
      </footer>
  );
}