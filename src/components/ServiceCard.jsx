export default function ServiceCard({ svc, acType }) {
  const price = acType === "window" ? svc.window : svc.split;
  return (
    <div style={{
      background: "white",
      borderRadius: 16,
      padding: "28px 24px",
      boxShadow: "0 2px 20px rgba(0,80,180,0.08)",
      border: "1.5px solid #e8f0fe",
      position: "relative",
      transition: "transform 0.2s, box-shadow 0.2s",
      cursor: "default",
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,80,180,0.15)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 2px 20px rgba(0,80,180,0.08)"; }}
    >
      {svc.tag && (
        <div style={{
          position: "absolute", top: -12, right: 18,
          background: "linear-gradient(90deg,#1565C0,#0288D1)",
          color: "white", borderRadius: 20, padding: "4px 14px",
          fontSize: 11, fontWeight: 700, letterSpacing: 0.5,
        }}>{svc.tag}</div>
      )}
      <div style={{ fontSize: 36, marginBottom: 12 }}>{svc.icon}</div>
      <h3 style={{ margin: "0 0 8px", fontSize: 17, color: "#1a2a4a", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, letterSpacing: 0.3 }}>{svc.title}</h3>
      <p style={{ margin: "0 0 16px", color: "#5a6a8a", fontSize: 13.5, lineHeight: 1.6 }}>{svc.desc}</p>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          {price ? (
            <span style={{ fontSize: 22, fontWeight: 800, color: "#1565C0" }}>₹{price.toLocaleString()}</span>
          ) : (
            <span style={{ fontSize: 15, fontWeight: 700, color: "#e65100" }}>Price on Inspection</span>
          )}
        </div>
        <div style={{ background: "#e8f4fd", color: "#0288D1", borderRadius: 8, padding: "4px 10px", fontSize: 12, fontWeight: 600 }}>
          ⏱ {svc.duration}
        </div>
      </div>
    </div>
  );
}