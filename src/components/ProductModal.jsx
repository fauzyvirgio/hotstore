import { PRIMARY, SECONDARY, CARD_BG } from "../constants/theme";
import Stars from "./Stars";

export default function ProductModal({ product, onClose, onAddToCart }) {
  if (!product) return null;
  const p = product;

  return (
    <div
      onClick={onClose}
      style={{ position: "fixed", inset: 0, background: "rgba(26,10,0,.55)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24, backdropFilter: "blur(4px)" }}>

      <div
        onClick={e => e.stopPropagation()}
        style={{ background: "#fff", borderRadius: 20, maxWidth: 620, width: "100%", maxHeight: "90vh", overflowY: "auto", boxShadow: "0 24px 60px rgba(255,69,0,.25)", position: "relative" }}>

        {/* Close button */}
        <button onClick={onClose}
          style={{ position: "absolute", top: 14, right: 14, background: "#f0ddd6", border: "none", borderRadius: "50%", width: 32, height: 32, cursor: "pointer", fontSize: 16, color: PRIMARY, fontWeight: 800 }}>
          ✕
        </button>

        {/* Product image */}
        <div style={{ background: CARD_BG, padding: 32, display: "flex", justifyContent: "center", borderRadius: "20px 20px 0 0", borderBottom: "2px solid #f0ddd6" }}>
          <img src={p.image} alt={p.title} style={{ maxHeight: 200, objectFit: "contain" }} />
        </div>

        {/* Product details */}
        <div style={{ padding: "22px 26px 26px" }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: SECONDARY, marginBottom: 6 }}>{p.category}</div>
          <div style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.3, marginBottom: 10 }}>{p.title}</div>
          <div style={{ fontSize: 14, color: "#664433", lineHeight: 1.7, marginBottom: 18 }}>{p.description}</div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 18 }}>
            <span style={{ fontSize: 26, fontWeight: 900, color: PRIMARY }}>${p.price.toFixed(2)}</span>
            <span style={{ display: "flex", alignItems: "center", gap: 6, background: "#fff3e0", borderRadius: 12, padding: "6px 14px", fontSize: 14, fontWeight: 700, color: "#cc6600" }}>
              <Stars rate={p.rating.rate} /> {p.rating.rate} ({p.rating.count} ulasan)
            </span>
          </div>

          <button onClick={() => { onAddToCart(p); onClose(); }}
            style={{ width: "100%", padding: 14, background: `linear-gradient(135deg,${PRIMARY},#c73600)`, color: "#fff", border: "none", borderRadius: 14, cursor: "pointer", fontSize: 16, fontWeight: 800 }}>
            🛒 Tambah ke Keranjang
          </button>
        </div>
      </div>
    </div>
  );
}
