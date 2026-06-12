import { PRIMARY, SECONDARY, CARD_BG } from "../constants/theme";

export default function ProductCard({ product, onSelect, onAddToCart }) {
  const p = product;
  return (
    <div className="prod-card"
      onClick={() => onSelect(p)}
      style={{ background: CARD_BG, borderRadius: 16, overflow: "hidden", border: "1.5px solid #f0ddd6", boxShadow: "0 2px 10px rgba(255,69,0,.07)", cursor: "pointer", display: "flex", flexDirection: "column" }}>

      {/* Image */}
      <div style={{ background: "#fff", padding: 20, display: "flex", alignItems: "center", justifyContent: "center", height: 200, borderBottom: "1.5px solid #f0ddd6", overflow: "hidden" }}>
        <img className="prod-img" src={p.image} alt={p.title} style={{ maxWidth: "100%", maxHeight: 160, objectFit: "contain" }} />
      </div>

      {/* Info */}
      <div style={{ padding: "12px 14px 14px", display: "flex", flexDirection: "column", gap: 5, flex: 1 }}>
        <span style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: .8, color: SECONDARY }}>{p.category}</span>
        <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.4, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{p.title}</div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto", paddingTop: 8 }}>
          <span style={{ fontSize: 17, fontWeight: 800, color: PRIMARY }}>${p.price.toFixed(2)}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 3, background: "#fff3e0", borderRadius: 10, padding: "3px 8px", fontSize: 11, fontWeight: 600, color: "#cc6600" }}>
            ★ {p.rating.rate}
          </span>
        </div>

        <button className="add-btn"
          onClick={e => onAddToCart(p, e)}
          style={{ marginTop: 8, padding: 9, background: `linear-gradient(135deg,${PRIMARY},#c73600)`, color: "#fff", border: "none", borderRadius: 10, cursor: "pointer", fontSize: 13, fontWeight: 700, width: "100%" }}>
          + Keranjang
        </button>
      </div>
    </div>
  );
}
