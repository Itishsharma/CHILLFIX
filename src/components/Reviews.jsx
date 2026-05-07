import ReviewCard from './ReviewCard';
import StarRating from './StarRating';
import REVIEWS from '../data/reviews';

export default function Reviews() {
  return (
    <section id="about" style={{ background: "white", padding: "70px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
            <div>
              <div style={{ color: "#0288D1", fontWeight: 800, fontSize: 13, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>About ChillFix</div>
              <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 42, margin: "0 0 20px", color: "#0d2461", lineHeight: 1.1 }}>
                Delhi's AC Repair<br />Experts Since 2014
              </h2>
              <p style={{ color: "#5a6a8a", lineHeight: 1.8, fontSize: 15, marginBottom: 20 }}>
                ChillFix was founded with one mission: make quality AC repair accessible, affordable, and hassle-free for every home and business in Delhi NCR. We're not just technicians — we're your comfort partners.
              </p>
              <p style={{ color: "#5a6a8a", lineHeight: 1.8, fontSize: 15, marginBottom: 28 }}>
                With over 5,000 satisfied customers and a 4.8-star average rating, our certified team handles everything from routine servicing to complex repairs — for all major AC brands.
              </p>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                {[["All Major Brands","Samsung, LG, Voltas, Daikin & more"],["GST Invoice","Provided for all services"],["Trained Staff","Background-verified technicians"]].map(([t, d]) => (
                  <div key={t} style={{ background: "#f0f7ff", borderRadius: 10, padding: "12px 16px", flex: 1, minWidth: 140 }}>
                    <div style={{ fontWeight: 800, fontSize: 13, color: "#1565C0", marginBottom: 4 }}>✓ {t}</div>
                    <div style={{ fontSize: 12, color: "#6a7a9a" }}>{d}</div>
                  </div>
                ))}
              </div>
            </div>
 
            {/* Reviews side */}
            <div>
              <div style={{ textAlign: "center", marginBottom: 28 }}>
                <div style={{ fontWeight: 800, fontSize: 15, color: "#1a2a4a" }}>Customer Reviews</div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 8 }}>
                  <StarRating rating={5} />
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 22, color: "#1565C0" }}>4.8</span>
                  <span style={{ color: "#6a7a9a", fontSize: 13 }}>/ 5.0 &nbsp;•&nbsp; 2,500+ reviews</span>
                </div>
              </div>
              <div style={{ display: "grid", gap: 16 }}>
                {REVIEWS.slice(0, 3).map(r => <ReviewCard key={r.name} r={r} />)}
              </div>
            </div>
          </div>
 
          {/* More reviews */}
          <div style={{ marginTop: 48 }}>
            <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 26, textAlign: "center", marginBottom: 28, color: "#0d2461" }}>More Happy Customers</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
              {REVIEWS.slice(3).map(r => <ReviewCard key={r.name} r={r} />)}
            </div>
          </div>
        </div>
      </section>
  );
}