(function () {
  'use strict';

  function toast(message) {
    const box = document.getElementById('toast-message');
    if (!box) return;
    box.textContent = message;
    box.classList.add('visible');
    window.clearTimeout(toast.timer);
    toast.timer = window.setTimeout(() => box.classList.remove('visible'), 2600);
  }

  document.getElementById('share-trip')?.addEventListener('click', async () => {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: document.title, text: '2027 屏東深度三日遊行程', url }); }
      catch (error) { if (error.name !== 'AbortError') toast('分享未完成'); }
    } else if (navigator.clipboard?.writeText) {
      try { await navigator.clipboard.writeText(url); toast('行程連結已複製'); }
      catch (_) { window.prompt('複製行程連結', url); }
    } else {
      window.prompt('複製行程連結', url);
    }
  });

  document.getElementById('print-trip')?.addEventListener('click', () => window.print());

  const scales = { standard: '1', large: '1.15', xlarge: '1.3' };
  document.querySelectorAll('[data-text-scale]').forEach(button => {
    button.addEventListener('click', () => {
      document.documentElement.style.setProperty('--reader-scale', scales[button.dataset.textScale]);
      document.querySelectorAll('[data-text-scale]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      try { localStorage.setItem('eagle_reader_scale', button.dataset.textScale); } catch (_) { /* preference stays active for this visit */ }
    });
  });
  try {
    const preferred = localStorage.getItem('eagle_reader_scale');
    if (Object.hasOwn(scales, preferred)) document.querySelector(`[data-text-scale="${preferred}"]`)?.click();
  } catch (_) { /* use the standard size */ }

  const heroVisual = document.querySelector('.hero-photo-main');
  if (heroVisual && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let framePending = false;
    window.addEventListener('scroll', () => {
      if (framePending) return;
      framePending = true;
      window.requestAnimationFrame(() => {
        heroVisual.style.transform = `translate3d(0, ${Math.min(window.scrollY * 0.08, 28)}px, 0)`;
        framePending = false;
      });
    }, { passive: true });
  }
})();
