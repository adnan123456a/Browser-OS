

const ARC_ICON_PATHS = {
  trash:    '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 14h10l1-14"/>',
  home:     '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9l3 3-3 3"/><path d="M13 15h4"/>',
  file:     '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M8 13h8M8 17h5"/>',
  folder:   '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  download: '<path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 19h16"/>',
  image:    '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>',
  music:    '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  monitor:  '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  settings: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h10M18 18h2"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="16" cy="18" r="2"/>',
  tool:     '<path d="M14.7 6.3a4 4 0 0 0 5 5l-9.4 9.4a2.1 2.1 0 0 1-3-3z"/>',
  palette:  '<path d="M12 3a9 9 0 1 0 0 18c1 0 1.6-.7 1.6-1.5 0-.5-.3-.9-.3-1.4 0-.8.6-1.1 1.4-1.1H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16.5" cy="11" r="1"/>',
  bell:     '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
  lock:     '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  unlock:   '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.7-1.5"/>',
  wifi:     '<path d="M5 12.5a10 10 0 0 1 14 0"/><path d="M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',
  volume:   '<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/>',
  search:   '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  pin:      '<path d="M12 17v5"/><path d="M5 9l7-6 7 6-2 4v4H7v-4z"/>',
  plus:     '<path d="M12 5v14M5 12h14"/>',
  edit:     '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  x:        '<path d="M6 6l12 12M18 6L6 18"/>',
  check:    '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  alert:    '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h0"/>',
  save:     '<path d="M5 3h11l3 3v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M7 3v5h8V3M7 21v-7h10v7"/>',
  camera:   '<path d="M4 7h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13" r="3.5"/>',
  globe:    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  clock:    '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  sun:      '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  cloud:    '<path d="M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.5 3.5 0 0 0 7 18z"/>',
  rain:     '<path d="M7 15h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.5 3.5 0 0 0 7 15z"/><path d="M8 19l-1 2M12 19l-1 2M16 19l-1 2"/>',
  storm:    '<path d="M7 15h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.5 3.5 0 0 0 7 15z"/><path d="M12 16l-2 4h3l-2 3"/>',
  snow:     '<path d="M7 15h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.5 3.5 0 0 0 7 15z"/><path d="M8 19h0M12 21h0M16 19h0"/>',
  rocket:   '<path d="M5 15c-1 1-2 4-2 4s3-1 4-2"/><path d="M14 4c3 0 5 2 6 6l-4 4c-4-1-6-3-6-6z"/><circle cx="14.5" cy="9.5" r="1.5"/>',
  gamepad:  '<rect x="2" y="7" width="20" height="11" rx="4"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="16" cy="11.5" r=".8"/><circle cx="18" cy="13.5" r=".8"/>',
  chart:    '<path d="M4 20V4M4 20h16"/><path d="M8 16v-5M12 16V8M16 16v-3"/>',
  penguin:  '<circle cx="12" cy="9" r="4"/><path d="M8 13c-2 2-3 5-2 8h12c1-3 0-6-2-8"/>',
  package:  '<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
  layers:   '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  map:      '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  pinMap:   '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  key:      '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',
  user:     '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  mail:     '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  book:     '<path d="M4 4h10a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z"/>',
  zap:      '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  flag:     '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
  link:     '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  play:     '<path d="M7 5v14l12-7z"/>',
  pause:    '<path d="M8 5v14M16 5v14"/>',
  refresh:  '<path d="M20 11a8 8 0 0 0-14.9-3.5L3 10"/><path d="M3 4v6h6"/><path d="M4 13a8 8 0 0 0 14.9 3.5L21 14"/><path d="M21 20v-6h-6"/>',
  grid:     '<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>',
  eye:      '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  dot:      '<circle cx="12" cy="12" r="8"/>',
};

// Emoji (without U+FE0F variation selectors) → icon name
const ARC_EMOJI_MAP = {
  '🗑':'trash', '🏠':'home', '⌨':'terminal', '📄':'file', '📝':'file', '📋':'file', '📰':'file',
  '📁':'folder', '📂':'folder', '🗂':'folder', '⬇':'download', '🖼':'image', '🎵':'music', '🎶':'music',
  '🖥':'monitor', '⚙':'settings', '🔧':'tool', '🎨':'palette', '🖌':'palette', '🔔':'bell',
  '🔒':'lock', '🔐':'lock', '🔓':'unlock', '📶':'wifi', '📡':'wifi', '🔊':'volume', '🔈':'volume',
  '🔍':'search', '📌':'pin', '＋':'plus', '✏':'edit', '✕':'x', '✗':'x', '❌':'x',
  '✓':'check', '✔':'check', '✅':'check', '⚠':'alert', '💾':'save', '📸':'camera', '📷':'camera', '🎥':'camera',
  '🌐':'globe', '📅':'calendar', '🕐':'clock', '🕒':'clock', '☀':'sun', '🌤':'sun', '⛅':'cloud', '☁':'cloud',
  '🌧':'rain', '⛈':'storm', '🌨':'snow', '🚀':'rocket', '🎮':'gamepad', '📊':'chart', '📈':'chart',
  '🐧':'penguin', '📦':'package', '🪟':'layers', '🗺':'map', '📍':'pinMap', '🔑':'key',
  '👤':'user', '🧑':'user', '📧':'mail', '📘':'book', '📖':'book', '⚡':'zap', '🚩':'flag', '🔗':'link',
  '💻':'monitor', '🗄':'package', '📤':'download', '📚':'book', '📜':'file', '💡':'zap', '🔁':'refresh', '🔄':'refresh', '🔀':'refresh', '👁':'eye', '🟢':'dot', '🟡':'dot', '🔴':'dot',
};

// Elements whose text is user content or output, never rewritten
const ARC_ICON_SKIP = 'script,style,textarea,input,select,option,pre,code,[data-raw],#term-output,#markdown-preview,#jsonformat-output,#hexed-body,.sheet-table,#proc-table';

function arcIconSVG(name) {
  const p = ARC_ICON_PATHS[name] || ARC_ICON_PATHS.dot;
  return `<span class="ai" data-icon="${name}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg></span>`;
}

// Public helper: returns SVG markup for a named icon
function ico(name) { return arcIconSVG(name); }

function arcHydrateNode(root) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const targets = [];
  let n;
  while ((n = walker.nextNode())) {
    const t = n.nodeValue;
    if (!t || !/[\u2000-\u2BFF\uD800-\uDFFF\uFE0F\uFF0B]/.test(t)) continue;
    const parent = n.parentElement;
    if (!parent || parent.closest(ARC_ICON_SKIP)) continue;
    targets.push(n);
  }
  targets.forEach(node => {
    const frag = document.createDocumentFragment();
    let buf = '';
    const chars = Array.from(node.nodeValue.replace(/\uFE0F/g, ''));
    chars.forEach(ch => {
      const name = ARC_EMOJI_MAP[ch];
      if (!name) { buf += ch; return; }
      if (buf) { frag.appendChild(document.createTextNode(buf)); buf = ''; }
      const tpl = document.createElement('template');
      tpl.innerHTML = arcIconSVG(name);
      frag.appendChild(tpl.content.firstChild);
    });
    if (buf) frag.appendChild(document.createTextNode(buf));
    node.parentNode.replaceChild(frag, node);
  });
}

let _arcPending = false;
const _arcQueue = new Set();
function arcScheduleHydrate(node) {
  _arcQueue.add(node);
  if (_arcPending) return;
  _arcPending = true;
  requestAnimationFrame(() => {
    _arcPending = false;
    _arcQueue.forEach(n => { if (n.isConnected) arcHydrateNode(n); });
    _arcQueue.clear();
  });
}

function arcStartIconSystem() {
  arcHydrateNode(document.body);
  const mo = new MutationObserver(muts => {
    muts.forEach(m => {
      if (m.type === 'characterData') {
        if (m.target.parentElement) arcScheduleHydrate(m.target.parentElement);
      } else {
        m.addedNodes.forEach(n => {
          if (n.nodeType === 1) arcScheduleHydrate(n);
          else if (n.nodeType === 3 && n.parentElement) arcScheduleHydrate(n.parentElement);
        });
      }
    });
  });
  mo.observe(document.body, { childList: true, subtree: true, characterData: true });
}

document.addEventListener('DOMContentLoaded', arcStartIconSystem);
