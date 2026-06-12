import { PRIMARY, SECONDARY } from "../constants/theme";

const globalCss = `
  @keyframes spin { to { transform: rotate(360deg); } }
  * { box-sizing: border-box; }
  body { margin: 0; }
  input[type=search]::-webkit-search-cancel-button { display: none; }

  .prod-card { transition: transform .18s, box-shadow .18s; }
  .prod-card:hover { transform: translateY(-5px); box-shadow: 0 10px 32px rgba(255,69,0,.2) !important; }
  .prod-card:hover .prod-img { transform: scale(1.07); }
  .prod-img { transition: transform .22s; }

  .add-btn:hover  { opacity: .85; }
  .chip:hover     { border-color: ${PRIMARY} !important; color: ${PRIMARY} !important; }
  .page-btn:hover:not([disabled]) { border-color: ${PRIMARY} !important; color: ${PRIMARY} !important; }

  @media(max-width:1100px){ .grid4 { grid-template-columns: repeat(3,1fr) !important; } }
  @media(max-width:750px)  { .grid4 { grid-template-columns: repeat(2,1fr) !important; } }
  @media(max-width:480px)  {
    .grid4 { grid-template-columns: 1fr !important; }
    header .search-wrap { min-width: 0; width: 100%; }
  }

  ::-webkit-scrollbar       { width: 6px; }
  ::-webkit-scrollbar-thumb { background: ${SECONDARY}; border-radius: 4px; }
`;

export default globalCss;
