export default function Navbar({ activeNav, setActiveNav }) {

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveNav(id);
  };

  return (
    <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(255,255,255,0.95)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid #e0eaff", padding: "0 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between", height: 64,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background: "linear-gradient(135deg,#1565C0,#0288D1)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20,
          }}>❄️</div>
          <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 24, color: "#1565C0", letterSpacing: 0.5 }}>
            CHILL<span style={{ color: "#1a2a4a" }}>FIX</span>
          </span>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {["home","services","about","book"].map(sec => (
            <button key={sec} onClick={() => scrollTo(sec)} style={{
              background: activeNav === sec ? "linear-gradient(90deg,#1565C0,#0288D1)" : "transparent",
              color: activeNav === sec ? "white" : "#4a5a7a",
              border: "none", borderRadius: 8, padding: "8px 16px",
              fontWeight: 700, fontSize: 13, cursor: "pointer",
              textTransform: "capitalize", transition: "all 0.2s",
            }}>{sec === "book" ? "Book Now" : sec.charAt(0).toUpperCase() + sec.slice(1)}</button>
          ))}
          <a href="tel:+919999999999" style={{
            background: "#af77f0", color: "white", borderRadius: 8, padding: "8px 16px",
            fontWeight: 800, fontSize: 13, textDecoration: "none", marginLeft: 4,
          }}>📞 Call Us</a>
        </div>
      </nav>
  );
}