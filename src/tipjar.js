// Tip jar in the corner. The Ko-fi panel is an iframe that is only created on the first click,
// so a visit that never opens the jar makes no request to Ko-fi.
const KOFI_URL = 'https://ko-fi.com/shrinknotes/?hidefeed=true&widget=true&embed=true&preview=true';

export function initTipJar() {
  const btn = document.getElementById('tip-btn');
  const panel = document.getElementById('tip-panel');
  const close = document.getElementById('tip-close');
  const slot = document.getElementById('tip-slot');
  if (!btn || !panel) return;

  const isOpen = () => !panel.hidden;

  function open() {
    if (!slot.firstChild) {
      const frame = document.createElement('iframe');
      frame.className = 'tip-frame';
      frame.src = KOFI_URL;
      frame.title = slot.dataset.title || 'Ko-fi';
      frame.loading = 'eager';
      slot.appendChild(frame);
    }
    panel.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    close.focus();
  }

  function shut(returnFocus) {
    if (!isOpen()) return;
    panel.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    if (returnFocus) btn.focus();
  }

  btn.addEventListener('click', () => (isOpen() ? shut(false) : open()));
  close.addEventListener('click', () => shut(true));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen()) shut(true); });
  // a click anywhere outside the jar and its panel closes it (clicks inside the iframe never reach this page)
  document.addEventListener('pointerdown', (e) => { if (isOpen() && !e.target.closest('.tip')) shut(false); });
}
