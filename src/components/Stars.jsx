export default function Stars({ rate }) {
  const full = Math.round(rate);
  return (
    <span style={{ letterSpacing: -1 }}>
      {"★".repeat(full)}{"☆".repeat(5 - full)}
    </span>
  );
}
