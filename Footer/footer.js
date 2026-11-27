// ==========================================================
// KIZORA — theme toggle (light / dark mode)
// ==========================================================

const root = document.documentElement;
const toggleBtn = document.getElementById('themeToggle');
const copyrightYear = document.getElementById('copyrightYear');

if (copyrightYear) {
  copyrightYear.textContent = new Date().getFullYear();
}

// On load: use saved preference, otherwise default to dark (matches design)
const saved = localStorageSafeGet('kizora-theme');
if (saved === 'light' || saved === 'dark') {
  root.setAttribute('data-theme', saved);
}

toggleBtn.addEventListener('click', () => {
  const current = root.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorageSafeSet('kizora-theme', next);
});

// Wrapped so the script never throws in environments where
// localStorage is unavailable (e.g. some sandboxed previews).
function localStorageSafeGet(key) {
  try { return window.localStorage.getItem(key); } catch (e) { return null; }
}
function localStorageSafeSet(key, value) {
  try { window.localStorage.setItem(key, value); } catch (e) { /* no-op */ }
}
