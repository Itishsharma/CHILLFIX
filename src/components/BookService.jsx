import { useState } from "react";
import SERVICES from '../data/services';
import TIMES from '../constants/times';

export default function BookService() {
  const [form, setForm] = useState({ name: "", phone: "", location: "", service: "", date: "", time: "", notes: "" });
  const [submitted, setSubmitted] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = () => {
    if (!form.name || !form.phone || !form.location || !form.service || !form.date || !form.time) {
      alert("Please fill in all required fields.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <section id="book" style={{ background: "linear-gradient(135deg,#f0f7ff,#e4f0ff)", padding: "70px 24px" }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ color: "#0288D1", fontWeight: 800, fontSize: 13, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10 }}>Get Started</div>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 42, color: "#0d2461", margin: "0 0 12px" }}>Book a Service</h2>
          <p style={{ color: "#5a6a8a", fontSize: 15 }}>Fill in your details below. Our team will call you to confirm your appointment.</p>
        </div>

        {submitted ? (
          <div style={{
            background: "white", borderRadius: 20, padding: "60px 40px", textAlign: "center",
            boxShadow: "0 8px 40px rgba(0,80,180,0.12)",
          }}>
            <div style={{ fontSize: 60, marginBottom: 20 }}>✅</div>
            <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 30, color: "#0d2461", marginBottom: 12 }}>Booking Received!</h3>
            <p style={{ color: "#5a6a8a", fontSize: 16, lineHeight: 1.7 }}>
              Thank you, <strong>{form.name}</strong>! We've received your request for <strong>{form.service}</strong> on <strong>{form.date}</strong> at <strong>{form.time}</strong>.
            </p>
            <p style={{ color: "#0288D1", fontWeight: 700, fontSize: 15, marginTop: 16 }}>
              Our team will call you on <strong>{form.phone}</strong> within 30 minutes to confirm your appointment.
            </p>
            <button onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", location: "", service: "", date: "", time: "", notes: "" }); }} style={{
              marginTop: 28, background: "linear-gradient(90deg,#1565C0,#0288D1)", color: "white",
              border: "none", borderRadius: 10, padding: "12px 28px", fontWeight: 800, fontSize: 14, cursor: "pointer",
            }}>Book Another Service</button>
          </div>
        ) : (
          <div style={{
            background: "white", borderRadius: 20, padding: "40px",
            boxShadow: "0 8px 40px rgba(0,80,180,0.1)",
          }}>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 2fr", gap: 20, marginBottom: 20 }}>

              {<div>
                <label style={{ fontWeight: 700, fontSize: 13, color: "#4a5a7a", display: "block", marginBottom: 6 }}>Full Name *</label>
                <input
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={e => {
                    const value = e.target.value;
                    if (/^[a-zA-Z\s]*$/.test(value)) {
                      setForm(p => ({ ...p, name: value }));
                    }
                  }}
                  style={{
                    width: "100%", padding: "12px 14px", borderRadius: 10,
                    border: "1.5px solid #d0dff0", fontSize: 14, outline: "none",
                    transition: "border-color 0.2s",
                  }}
                  onFocus={e => e.target.style.borderColor = "#0288D1"}
                  onBlur={e => e.target.style.borderColor = "#d0dff0"}
                />
              </div>}
              {<div>
                <label style={{ fontWeight: 700, fontSize: 13, color: "#4a5a7a", display: "block", marginBottom: 6 }}>Phone Number *</label>
                <input
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={form.phone}
                  onChange={e => {
                    const value = e.target.value;
                    if (/^[0-9]*$/.test(value) && value.length <= 10) {
                      setForm(p => ({ ...p, phone: value }));
                    }
                  }}
                  style={{
                    width: "100%", padding: "12px 14px", borderRadius: 10,
                    border: "1.5px solid #d0dff0", fontSize: 14, outline: "none",
                    transition: "border-color 0.2s",
                  }}
                  onFocus={e => e.target.style.borderColor = "#0288D1"}
                  onBlur={e => e.target.style.borderColor = "#d0dff0"}
                />
              </div>}
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ fontWeight: 700, fontSize: 13, color: "#4a5a7a", display: "block", marginBottom: 6 }}>Location / Address *</label>
              <input type="text" placeholder="Enter your full address (e.g. Flat 4B, Green Park, Delhi)" value={form.location}
                onChange={e => setForm(p => ({ ...p, location: e.target.value }))}
                style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1.5px solid #d0dff0", fontSize: 14, outline: "none" }}
                onFocus={e => e.target.style.borderColor = "#0288D1"}
                onBlur={e => e.target.style.borderColor = "#d0dff0"}
              />
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontWeight: 700, fontSize: 13, color: "#4a5a7a", display: "block", marginBottom: 6 }}>Select Service *</label>
              <select value={form.service} onChange={e => setForm(p => ({ ...p, service: e.target.value }))}
                style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1.5px solid #d0dff0", fontSize: 14, outline: "none", background: "white" }}>
                <option value="">-- Choose a service --</option>
                {SERVICES.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
              </select>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
              <div>
                <label style={{ fontWeight: 700, fontSize: 13, color: "#4a5a7a", display: "block", marginBottom: 6 }}>Preferred Date *</label>
                <input type="date" min={today} value={form.date}
                  onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
                  style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1.5px solid #d0dff0", fontSize: 14, outline: "none" }}
                  onFocus={e => e.target.style.borderColor = "#0288D1"}
                  onBlur={e => e.target.style.borderColor = "#d0dff0"}
                />
              </div>
              <div>
                <label style={{ fontWeight: 700, fontSize: 13, color: "#4a5a7a", display: "block", marginBottom: 6 }}>Preferred Time *</label>
                <select value={form.time} onChange={e => setForm(p => ({ ...p, time: e.target.value }))}
                  style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1.5px solid #d0dff0", fontSize: 14, outline: "none", background: "white" }}>
                  <option value="">-- Select time --</option>
                  {TIMES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div style={{ marginBottom: 28 }}>
              <label style={{ fontWeight: 700, fontSize: 13, color: "#4a5a7a", display: "block", marginBottom: 6 }}>Additional Notes (optional)</label>
              <textarea rows={3} placeholder="e.g. AC brand, specific issue, any access instructions..." value={form.notes}
                onChange={e => setForm(p => ({ ...p, notes: e.target.value }))}
                style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1.5px solid #d0dff0", fontSize: 14, outline: "none", resize: "vertical" }}
                onFocus={e => e.target.style.borderColor = "#0288D1"}
                onBlur={e => e.target.style.borderColor = "#d0dff0"}
              />
            </div>
            <button onClick={handleSubmit} style={{
              width: "100%", background: "linear-gradient(90deg,#1565C0,#0288D1)", color: "white",
              border: "none", borderRadius: 12, padding: "16px", fontWeight: 800, fontSize: 16,
              cursor: "pointer", letterSpacing: 0.3, transition: "opacity 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.9"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              📅 Request Appointment — We'll Call to Confirm
            </button>
            <p style={{ textAlign: "center", color: "#8a9aba", fontSize: 12, marginTop: 14 }}>
              🔒 Your information is safe with us. No spam, ever.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}