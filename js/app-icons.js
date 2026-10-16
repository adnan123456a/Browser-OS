/* ═══════════════════════════════════════
   ArcOS — App Icons v3.3
   One glyph per app, drawn in white on each app's tile.
   Glyphs live on a 48px grid, 2.6px stroke, round caps.
═══════════════════════════════════════ */

const APP_GLYPHS = {
  terminal:       '<path d="M12 16l9 8-9 8"/><path d="M25 33h11"/>',
  editor:         '<path d="M14 8h14l8 8v22a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z"/><path d="M28 8v8h8"/><path d="M18 24h12M18 30h9"/>',
  code:           '<path d="M18 15l-9 9 9 9"/><path d="M30 15l9 9-9 9"/><path d="M27 11l-6 26"/>',
  browser:        '<circle cx="24" cy="24" r="16"/><ellipse cx="24" cy="24" rx="7" ry="16"/><path d="M8 24h32"/>',
  files:          '<path d="M6 15a3 3 0 0 1 3-3h9l3 3h18a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z"/>',
  postman:        '<path d="M8 23l31-13-9 29-7-12z"/><path d="M23 28l8-10"/>',
  spreadsheet:    '<rect x="8" y="10" width="32" height="28" rx="3"/><path d="M8 19h32M8 28h32M20 10v28"/>',
  sticky:         '<path d="M10 10h28v19l-9 9H10z"/><path d="M29 38v-9h9"/>',
  markdown:       '<rect x="6" y="12" width="36" height="24" rx="4"/><path d="M12 30V18l5 6 5-6v12"/><path d="M31 18v12M31 30l4-4 4 4"/>',
  youtube:        '<rect x="5" y="12" width="38" height="24" rx="9"/><path d="M20 18v12l10-6z" fill="#fff"/>',
  camera:         '<path d="M8 16h7l3-4h12l3 4h7v20H8z"/><circle cx="24" cy="26" r="6"/>',
  music:          '<path d="M19 34V12l18-4v22"/><circle cx="15" cy="34" r="4"/><circle cx="33" cy="30" r="4"/>',
  imgviewer:      '<rect x="7" y="9" width="34" height="30" rx="4"/><circle cx="17" cy="19" r="3"/><path d="M7 33l11-9 7 6 5-4 11 8"/>',
  paint:          '<path d="M24 8a16 16 0 1 0 0 32c2 0 3-1.2 3-2.8 0-1.4-.8-2.3-.8-3.5 0-1.5 1.1-2.4 2.6-2.4H34a8 8 0 0 0 8-8c0-7.8-7-14.3-18-14.3z"/><circle cx="15" cy="22" r="1.8" fill="#fff"/><circle cx="22" cy="15" r="1.8" fill="#fff"/><circle cx="31" cy="15" r="1.8" fill="#fff"/>',
  visualizer:     '<path d="M10 30v-6M17 36V18M24 40V10M31 34V16M38 28v-8"/>',
  maps:           '<path d="M24 42s-12-11-12-20a12 12 0 0 1 24 0c0 9-12 20-12 20z"/><circle cx="24" cy="22" r="4"/>',
  github:         '<circle cx="16" cy="13" r="3.5"/><circle cx="16" cy="35" r="3.5"/><circle cx="32" cy="19" r="3.5"/><path d="M16 17v15M32 22.5c0 6-16 3-16 9.5"/>',
  jsonformat:     '<path d="M18 12c-4 0-4 2-4 6v4c0 2-2 4-4 4 2 0 4 2 4 4v4c0 4 0 6 4 6"/><path d="M30 12c4 0 4 2 4 6v4c0 2 2 4 4 4-2 0-4 2-4 4v4c0 4 0 6-4 6"/>',
  hexeditor:      '<path d="M24 6l16 9v18l-16 9-16-9V15z"/><path d="M18 24h12"/>',
  netscanner:     '<circle cx="24" cy="24" r="16"/><circle cx="24" cy="24" r="8"/><path d="M24 24l11-10"/><circle cx="24" cy="24" r="2" fill="#fff"/>',
  processinspect: '<path d="M6 26h8l4-10 6 20 4-10h14"/>',
  arduino:        '<rect x="14" y="14" width="20" height="20" rx="4"/><path d="M18 8v6M24 8v6M30 8v6M18 34v6M24 34v6M30 34v6M8 18h6M8 24h6M8 30h6M34 18h6M34 24h6M34 30h6"/>',
  translator:     '<path d="M6 10h20v14H14l-6 5v-5H6z"/><path d="M24 18h18v12h-6l-4 4v-4h-8z"/>',
  calculator:     '<rect x="10" y="6" width="28" height="36" rx="4"/><rect x="16" y="12" width="16" height="6" rx="1.5"/><circle cx="18" cy="26" r="1.8" fill="#fff"/><circle cx="24" cy="26" r="1.8" fill="#fff"/><circle cx="30" cy="26" r="1.8" fill="#fff"/><circle cx="18" cy="34" r="1.8" fill="#fff"/><circle cx="24" cy="34" r="1.8" fill="#fff"/><circle cx="30" cy="34" r="1.8" fill="#fff"/>',
  clock:          '<circle cx="24" cy="24" r="16"/><path d="M24 14v10l7 4"/>',
  sysmon:         '<path d="M8 32a16 16 0 1 1 32 0"/><path d="M24 32l8-8"/><circle cx="24" cy="32" r="2.5" fill="#fff"/>',
  settings:       '<path d="M8 14h32M8 24h32M8 34h32"/><circle cx="18" cy="14" r="4"/><circle cx="30" cy="24" r="4"/><circle cx="16" cy="34" r="4"/>',
  colorpicker:    '<path d="M30 10l8 8-16 16-8 2 2-8z"/><path d="M14 26l-6 6 4 4"/>',
  unitconvert:    '<path d="M10 18h26l-6-6"/><path d="M38 30H12l6 6"/>',
  passgen:        '<circle cx="17" cy="24" r="7"/><path d="M24 24h14M34 24v6M30 24v4"/>',
  archivemanager: '<rect x="10" y="8" width="28" height="32" rx="3"/><path d="M24 12v4M24 20v4M24 28v4"/><rect x="20" y="34" width="8" height="4" rx="1"/>',
  snake:          '<path d="M12 34c0-10 6-6 12-12s6-10 12-10"/><circle cx="36" cy="12" r="2.5" fill="#fff"/>',
  tetris:         '<rect x="8" y="30" width="10" height="10" rx="2"/><rect x="19" y="30" width="10" height="10" rx="2"/><rect x="30" y="30" width="10" height="10" rx="2"/><rect x="19" y="19" width="10" height="10" rx="2"/>',
  memory:         '<rect x="7" y="12" width="15" height="21" rx="3"/><rect x="26" y="15" width="15" height="21" rx="3"/><circle cx="14.5" cy="22" r="2.5"/>',
  game2048:       '<rect x="8" y="8" width="14" height="14" rx="4"/><rect x="26" y="8" width="14" height="14" rx="4"/><rect x="8" y="26" width="14" height="14" rx="4"/><rect x="26" y="26" width="14" height="14" rx="4"/>',
  minesweeper:    '<circle cx="24" cy="26" r="9"/><path d="M24 9v6M24 37v6M7 26h6M35 26h6M12 14l4 4M32 34l4 4M36 14l-4 4M16 34l-4 4"/>',
  wordle:         '<rect x="8" y="8" width="14" height="14" rx="3" fill="#fff" fill-opacity=".25"/><rect x="26" y="8" width="14" height="14" rx="3"/><rect x="8" y="26" width="14" height="14" rx="3"/><rect x="26" y="26" width="14" height="14" rx="3" fill="#fff" fill-opacity=".25"/>',
  aichat:         '<path d="M24 8c1 8 4 12 14 16-10 4-13 8-14 16-1-8-4-12-14-16 10-4 13-8 14-16z"/>',
  piano:          '<rect x="6" y="10" width="36" height="28" rx="3"/><path d="M16 10v28M26 10v28M36 10v28"/><rect x="12" y="10" width="7" height="16" fill="#fff"/><rect x="22" y="10" width="7" height="16" fill="#fff"/>',
  chess:          '<path d="M14 38h20M17 34c0-6 3-8 4-12-4-2-6-6 0-10 2 0 4 1 4 3 0 0 6 3 6 9v10"/>',
  sudoku:         '<rect x="8" y="8" width="32" height="32" rx="3"/><path d="M8 19h32M8 30h32M19 8v32M30 8v32"/>',
  stocktracker:   '<path d="M8 34l10-10 7 6 15-16"/><path d="M34 14h6v6"/>',
  vmdocker:       '<rect x="7" y="22" width="10" height="10" rx="2"/><rect x="19" y="22" width="10" height="10" rx="2"/><rect x="31" y="22" width="10" height="10" rx="2"/><rect x="19" y="10" width="10" height="10" rx="2"/>',
  vault:          '<rect x="12" y="22" width="24" height="18" rx="4"/><path d="M17 22v-6a7 7 0 0 1 14 0v6"/><circle cx="24" cy="30" r="2.5"/>',
  ebook:          '<path d="M24 14c-4-3-10-4-16-3v24c6-1 12 0 16 3 4-3 10-4 16-3V11c-6-1-12 0-16 3z"/><path d="M24 14v24"/>',
  photoeditor:    '<circle cx="24" cy="24" r="16"/><path d="M24 8c8 0 12 6 8 12M40 24c0 8-6 12-12 8M24 40c-8 0-12-6-8-12M8 24c0-8 6-12 12-8"/>',
  database:       '<ellipse cx="24" cy="12" rx="14" ry="5"/><path d="M10 12v24c0 2.8 6.3 5 14 5s14-2.2 14-5V12"/><path d="M10 24c0 2.8 6.3 5 14 5s14-2.2 14-5"/>',
  jwt:            '<path d="M24 6l14 5v11c0 9-6 16-14 20-8-4-14-11-14-20V11z"/><path d="M18 24l4 4 8-8"/>',
};

function appGlyphSVG(id) {
  const g = APP_GLYPHS[id];
  if (!g) return null;
  return `<svg class="app-glyph" width="48" height="48" viewBox="0 0 48 48" aria-hidden="true" style="display:block;width:100%;height:100%;fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;overflow:visible">${g}</svg>`;
}

// Replace every app's glyph. APP_DEFS comes from core.js, which loads first.
APP_DEFS.forEach(app => {
  const svg = appGlyphSVG(app.id);
  if (svg) app.icon = svg;
});
