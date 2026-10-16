

const WP_PRESET_LABELS = {
  default:   'Nebula',
  aurora:    'Aurora',
  synthwave: 'Synthwave',
  cyberpunk: 'Cyberpunk',
  ocean:     'Deep Ocean',
  midnight:  'Midnight',
  forest:    'Forest',
  sunset:    'Sunset',
};

const LS_WP_PRESET = 'arcos_wallpaper';
const LS_WP_PHOTO  = 'arcos_wallpaper_photo';

// Gradient preset tiles for the Settings → Wallpaper panel
function wallpaperPresetGridHTML() {
  const tiles = Object.keys(WP_PRESET_LABELS).map(key => `
    <button class="wp-tile" data-wp="${key}" onclick="pickWallpaperPreset('${key}')"
      style="background:${WALLPAPERS[key]}" title="${WP_PRESET_LABELS[key]}">
      <span class="wp-tile-label">${WP_PRESET_LABELS[key]}</span>
      <span class="wp-tile-check">${ico('check')}</span>
    </button>`).join('');
  return `
    <div class="wp-group-label">Gradients</div>
    <div class="wp-grid">${tiles}</div>`;
}

function markWallpaperSelection() {
  const photo = localStorage.getItem(LS_WP_PHOTO);
  const preset = localStorage.getItem(LS_WP_PRESET) || 'default';
  document.querySelectorAll('.wp-tile').forEach(t => {
    const on = !photo && t.dataset.wp === preset;
    t.classList.toggle('selected', on);
  });
  document.querySelectorAll('[id^="wpcheck-"]').forEach(el => {
    const key = el.id.replace('wpcheck-', '');
    const on = photo && JSON.parse(photo).key === key;
    el.style.display = on ? 'flex' : 'none';
  });
}

function pickWallpaperPreset(key) {
  if (!WALLPAPERS[key]) return;
  applyWallpaperStyle(key);          // also clears any saved photo
  markWallpaperSelection();
  showNotif('🖼️', 'Wallpaper', `${WP_PRESET_LABELS[key]} applied`);
}

// Boot: restore whatever the user last chose. A saved photo wins over a gradient.
function restoreWallpaper() {
  let photo = null;
  try { photo = JSON.parse(localStorage.getItem(LS_WP_PHOTO) || 'null'); } catch {}
  if (photo && photo.url) {
    applyPhotoWallpaper(photo.url, photo.key);
  } else {
    const preset = localStorage.getItem(LS_WP_PRESET) || 'default';
    applyWallpaperStyle(preset);
  }
  // Settings may not be open yet; re-mark once it is
  setTimeout(markWallpaperSelection, 300);
}

// Photo wallpapers in Settings: apply, then mark only after the image really loaded
function settingsApplyWallpaper(url, key) {
  document.querySelectorAll('.wp-tile').forEach(t => t.classList.remove('selected'));
  document.querySelectorAll('[id^="wpthumb-"]').forEach(el => el.style.borderColor = 'var(--border)');
  applyPhotoWallpaper(url, key);
  showNotif('🖼️', 'Wallpaper', 'Loading photo…');
  const probe = new Image();
  probe.onload = () => {
    const thumb = document.getElementById('wpthumb-' + key);
    if (thumb) thumb.style.borderColor = 'var(--accent)';
    markWallpaperSelection();
    showNotif('🖼️', 'Wallpaper', 'Photo applied');
  };
  probe.src = url;
}

// Gradient picker shortcut from the context menu and Spotlight
function showWallpaperPicker() {
  openApp('settings');
  setTimeout(() => {
    const nav = document.querySelector('.settings-nav');
    switchSettings('wallpaper', nav);
    markWallpaperSelection();
  }, 120);
}

window.pickWallpaperPreset = pickWallpaperPreset;
window.restoreWallpaper = restoreWallpaper;
