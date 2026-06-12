import { DARK } from "../constants/theme";

export default function Toast({ toast }) {
  return (
    <div style={{
      position: "fixed", bottom: 26, right: 26,
      background: DARK, color: "#fff",
      borderRadius: 14, padding: "13px 20px",
      fontSize: 14, fontWeight: 600,
      boxShadow: "0 8px 24px rgba(0,0,0,.25)",
      zIndex: 300,
      display: "flex", alignItems: "center", gap: 8,
      transform: toast.show ? "translateY(0)" : "translateY(90px)",
      opacity: toast.show ? 1 : 0,
      transition: "all .3s cubic-bezier(.34,1.56,.64,1)",
      maxWidth: 320,
    }}>
      {toast.msg}
    </div>
  );
}
