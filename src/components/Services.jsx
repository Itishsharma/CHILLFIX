import { useState } from "react";
import ServiceCard from './ServiceCard';
import SERVICES from '../data/services';

export default function Services({ scrollTo }) {
  const [acType, setAcType] = useState("split");

  return (
    <section id="services" style={{ padding: "70px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ color: "#0288D1", fontWeight: 800, fontSize: 13, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10 }}>What We Offer</div>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 42, margin: "0 0 16px", color: "#0d2461" }}>Our Services & Pricing</h2>
          <p style={{ color: "#5a6a8a", maxWidth: 540, margin: "0 auto 28px", fontSize: 15 }}>
            Clear, competitive pricing for every AC brand and model. No surprises, just expert service.
          </p>
          {/* Toggle */}
          <div style={{
            display: "inline-flex", background: "#e8f0fe", borderRadius: 12, padding: 4, gap: 4,
          }}>
            {["split", "window"].map(t => (
              <button key={t} onClick={() => setAcType(t)} style={{
                background: acType === t ? "linear-gradient(90deg,#1565C0,#0288D1)" : "transparent",
                color: acType === t ? "white" : "#5a6a8a",
                border: "none", borderRadius: 10, padding: "10px 28px",
                fontWeight: 800, fontSize: 14, cursor: "pointer", transition: "all 0.25s",
                textTransform: "capitalize",
              }}>
                {t === "split" ? "🌬️ Split AC" : "🪟 Window AC"}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: 22 }}>
          {SERVICES.map(svc => <ServiceCard key={svc.title} svc={svc} acType={acType} />)}
        </div>
        <div style={{
          marginTop: 36, background: "linear-gradient(90deg,#1565C0,#0288D1)", borderRadius: 16,
          padding: "24px 32px", color: "white", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16,
        }}>
          <div>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 22 }}>Parts replacement pricing varies by component</div>
            <div style={{ opacity: 0.85, fontSize: 14, marginTop: 4 }}>Capacitor • PCB Board • Fan Motor • Compressor • Thermostat & more — all sourced from genuine brands</div>
          </div>
          <button onClick={() => scrollTo("book")} style={{
            background: "white", color: "#1565C0", border: "none",
            borderRadius: 10, padding: "12px 28px", fontWeight: 800, fontSize: 14, cursor: "pointer",
          }}>Get Free Inspection →</button>
        </div>
      </section>
  );
}