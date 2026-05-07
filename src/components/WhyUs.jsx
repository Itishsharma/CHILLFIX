export default function WhyUs() {
  return (
    <section style={{ padding: "60px 24px 20px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
          {[
            { icon: "🏠", title: "Doorstep Service", desc: "We come to your home, office, or shop across Delhi NCR." },
            { icon: "💰", title: "Transparent Pricing", desc: "No hidden charges. Price shown before we start work." },
            { icon: "🛡️", title: "30-Day Warranty", desc: "All repairs backed by 30-day service guarantee." },
            { icon: "✅", title: "Certified Technicians", desc: "Trained pros with experience across all major AC brands." },
          ].map(f => (
            <div key={f.title} style={{
              background: "white", borderRadius: 14, padding: "24px 20px",
              border: "1.5px solid #e8f0fe", textAlign: "center",
              boxShadow: "0 2px 12px rgba(0,80,180,0.06)",
            }}>
              <div style={{ fontSize: 32, marginBottom: 10 }}>{f.icon}</div>
              <div style={{ fontWeight: 800, fontSize: 15, color: "#1a2a4a", marginBottom: 6 }}>{f.title}</div>
              <div style={{ color: "#6a7a9a", fontSize: 13, lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>
  );
}