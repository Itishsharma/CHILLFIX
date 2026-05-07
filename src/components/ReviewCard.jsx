import StarRating from './StarRating';

export default function ReviewCard({ r }) {
  return (
     <div style={{
      background: "white", borderRadius: 16, padding: "28px 24px",
      boxShadow: "0 2px 20px rgba(0,80,180,0.08)", border: "1.5px solid #e8f0fe",
      transition: "transform 0.2s",
    }}
      onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
      onMouseLeave={e => e.currentTarget.style.transform = "none"}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
        <div style={{
          width: 46, height: 46, borderRadius: "50%",
          background: "linear-gradient(135deg,#1565C0,#0288D1)",
          color: "white", display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 800, fontSize: 15, flexShrink: 0,
        }}>{r.avatar}</div>
        <div>
          <div style={{ fontWeight: 700, color: "#1a2a4a", fontSize: 15 }}>{r.name}</div>
          <div style={{ color: "#0288D1", fontSize: 12, fontWeight: 500 }}>📍 {r.location}</div>
        </div>
        <div style={{ marginLeft: "auto" }}><StarRating rating={r.rating} /></div>
      </div>
      <p style={{ color: "#4a5a7a", fontSize: 14, lineHeight: 1.7, margin: "0 0 12px" }}>"{r.review}"</p>
      <div style={{ background: "#f0f7ff", borderRadius: 8, padding: "6px 12px", display: "inline-block", fontSize: 12, color: "#1565C0", fontWeight: 600 }}>
        ✅ {r.service}
      </div>
    </div>
  );
}