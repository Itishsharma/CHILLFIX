export default function StarRating({ rating }) {
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} style={{ color: s <= rating ? "#FFB800" : "#ddd", fontSize: 16 }}>★</span>
      ))}
    </div>
  );
}