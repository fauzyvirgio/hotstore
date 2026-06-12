import { PRIMARY, DARK } from "../constants/theme";

export default function Controls({
  categories, activeCategory, onCategoryChange,
  sort, onSortChange,
  minPrice, maxPrice, onMinPriceChange, onMaxPriceChange,
  minRating, onMinRatingChange,
}) {
  return (
    <div style={{ maxWidth: 1400, margin: "0 auto", padding: "18px 24px 0", display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>

      {/* Category chips */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", flex: 1 }}>
        {["all", ...categories].map(c => {
          const active = activeCategory === c;
          return (
            <button key={c} className="chip"
              onClick={() => onCategoryChange(c)}
              style={{ padding: "6px 15px", borderRadius: 20, border: `2px solid ${active ? PRIMARY : "#e8d5cc"}`, background: active ? PRIMARY : "#fff", color: active ? "#fff" : "#664433", fontSize: 13, fontWeight: active ? 700 : 500, cursor: "pointer", textTransform: "capitalize", whiteSpace: "nowrap" }}>
              {c === "all" ? "Semua" : c}
            </button>
          );
        })}
      </div>

      {/* Sort */}
      <select value={sort} onChange={e => onSortChange(e.target.value)}
        style={{ padding: "8px 14px", borderRadius: 20, border: "2px solid #e8d5cc", background: "#fff", color: "#664433", fontSize: 13, cursor: "pointer", outline: "none" }}>
        <option value="default">Urutkan</option>
        <option value="price_asc">Harga Termurah</option>
        <option value="price_desc">Harga Termahal</option>
      </select>

      {/* Price range */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#fff", borderRadius: 20, padding: "6px 14px", border: "2px solid #e8d5cc", fontSize: 13, color: "#664433" }}>
        💲
        <input type="number" placeholder="Min" value={minPrice} onChange={e => onMinPriceChange(e.target.value)}
          style={{ width: 60, border: "none", outline: "none", fontSize: 13, color: DARK, background: "transparent" }} />
        –
        <input type="number" placeholder="Max" value={maxPrice} onChange={e => onMaxPriceChange(e.target.value)}
          style={{ width: 60, border: "none", outline: "none", fontSize: 13, color: DARK, background: "transparent" }} />
      </div>

      {/* Rating filter */}
      <div style={{ display: "flex", alignItems: "center", gap: 4, background: "#fff", borderRadius: 20, padding: "6px 14px", border: "2px solid #e8d5cc", fontSize: 13, color: "#664433" }}>
        ⭐Min:
        {[1, 2, 3, 4].map(r => (
          <span key={r} onClick={() => onMinRatingChange(minRating === r ? 0 : r)}
            style={{ cursor: "pointer", color: minRating >= r ? "#f57c00" : "#ddd", fontSize: 18, lineHeight: 1 }}>★</span>
        ))}
        {minRating > 0 && (
          <span onClick={() => onMinRatingChange(0)} style={{ cursor: "pointer", fontSize: 11, marginLeft: 2, color: "#999" }}>✕</span>
        )}
      </div>
    </div>
  );
}
