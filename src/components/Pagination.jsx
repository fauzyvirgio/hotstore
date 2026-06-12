import { PRIMARY } from "../constants/theme";

export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div style={{ display: "flex", justifyContent: "center", gap: 8, paddingTop: 32, flexWrap: "wrap" }}>
      <button className="page-btn"
        onClick={() => onPageChange(p => Math.max(1, p - 1))}
        disabled={page === 1}
        style={{ width: 36, height: 36, borderRadius: 10, border: "2px solid #e8d5cc", background: "#fff", color: "#664433", fontWeight: 500, fontSize: 14, cursor: page === 1 ? "not-allowed" : "pointer", opacity: page === 1 ? .4 : 1 }}>
        ‹
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
        <button key={n} className="page-btn"
          onClick={() => onPageChange(n)}
          style={{ width: 36, height: 36, borderRadius: 10, border: `2px solid ${page === n ? PRIMARY : "#e8d5cc"}`, background: page === n ? PRIMARY : "#fff", color: page === n ? "#fff" : "#664433", fontWeight: page === n ? 800 : 500, fontSize: 14, cursor: "pointer" }}>
          {n}
        </button>
      ))}

      <button className="page-btn"
        onClick={() => onPageChange(p => Math.min(totalPages, p + 1))}
        disabled={page === totalPages}
        style={{ width: 36, height: 36, borderRadius: 10, border: "2px solid #e8d5cc", background: "#fff", color: "#664433", fontWeight: 500, fontSize: 14, cursor: page === totalPages ? "not-allowed" : "pointer", opacity: page === totalPages ? .4 : 1 }}>
        ›
      </button>
    </div>
  );
}
