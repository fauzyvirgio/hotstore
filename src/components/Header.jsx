import { PRIMARY } from "../constants/theme";

export default function Header({ search, onSearch, cartCount }) {
  return (
    <header style={{ background: `linear-gradient(135deg,${PRIMARY} 0%,#c73600 100%)`, position: "sticky", top: 0, zIndex: 100, boxShadow: "0 4px 20px rgba(255,69,0,.35)" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "14px 24px", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>

        {/* Logo */}
        <div style={{ fontSize: 22, fontWeight: 800, color: "#fff", display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap" }}>
          <span style={{ background: "rgba(255,255,255,.18)", borderRadius: 8, padding: "2px 8px" }}>🔥</span>
          HotStore
        </div>

        {/* Search */}
        <div className="search-wrap" style={{ flex: 1, maxWidth: 420, position: "relative", minWidth: 200 }}>
          <span style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,.7)", pointerEvents: "none" }}>🔍</span>
          <input
            type="search"
            placeholder="Cari produk..."
            value={search}
            onChange={e => onSearch(e.target.value)}
            style={{ width: "100%", padding: "9px 14px 9px 40px", borderRadius: 24, border: "none", background: "rgba(255,255,255,.18)", color: "#fff", fontSize: 14, outline: "none" }}
          />
        </div>

        {/* Cart button */}
        <button style={{ background: "rgba(255,255,255,.15)", border: "2px solid rgba(255,255,255,.3)", color: "#fff", borderRadius: 24, padding: "8px 18px", cursor: "pointer", fontSize: 14, fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
          🛒 Keranjang
          {cartCount > 0 && (
            <span style={{ background: "#fff", color: PRIMARY, borderRadius: "50%", width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800 }}>
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
