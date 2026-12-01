
    // 1. Countdown Timer to 2027/01/23 09:00:00 (Taiwan Time)
    const targetDate = new Date("2027-01-23T09:00:00+08:00").getTime();

    function updateCountdown() {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        document.getElementById("countdown").innerHTML = "<div style='font-weight:700;'>🎉 旅程已經出發囉！祝旅途愉快！</div>";
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);

      document.getElementById("cd-days").textContent = String(days).padStart(2, "0");
      document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
      document.getElementById("cd-mins").textContent = String(mins).padStart(2, "0");
      document.getElementById("cd-secs").textContent = String(secs).padStart(2, "0");
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);

    // 2. Day Filter Tabs
    function filterDay(day, btn) {
      document.querySelectorAll(".tab-btn").forEach(b => {
        const selected = b === btn;
        b.classList.toggle("active", selected);
        b.setAttribute("aria-pressed", String(selected));
      });

      document.querySelectorAll(".day-section").forEach(sec => {
        if (day === "all" || sec.dataset.day === day) {
          sec.classList.remove("hidden");
        } else {
          sec.classList.add("hidden");
        }
      });
    }

    // 3. Lightbox
    function openLightbox(src, caption) {
      document.getElementById("lightbox-img").src = src;
      document.getElementById("lightbox-caption").textContent = caption;
      document.getElementById("lightbox").classList.add("open");
    }

    function closeLightbox(e) {
      if (e.target.id === "lightbox" || e.target.classList.contains("lightbox-close")) {
        document.getElementById("lightbox").classList.remove("open");
      }
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.getElementById("lightbox").classList.remove("open");
      }
    });

    // 4. Packing Checklist with localStorage
    const listEl = document.getElementById("packing-list");
    const checkboxes = listEl.querySelectorAll("input[type='checkbox']");
    let savedState = {};
    try { savedState = JSON.parse(localStorage.getItem("pingtung_pack_2027") || "{}"); } catch (_) { savedState = {}; }

    function updatePackProgress() {
      let count = 0;
      checkboxes.forEach(cb => {
        const li = cb.closest("li");
        if (cb.checked) {
          count++;
          li.classList.add("checked");
        } else {
          li.classList.remove("checked");
        }
      });
      const pct = Math.round((count / checkboxes.length) * 100);
      document.getElementById("pack-progress").style.width = pct + "%";
      document.getElementById("pack-text").textContent = `已完成 ${count} / ${checkboxes.length} 項 (${pct}%)`;
    }

    checkboxes.forEach(cb => {
      const id = cb.dataset.id;
      if (savedState[id]) cb.checked = true;

      cb.closest("li").addEventListener("click", (e) => {
        if (e.target !== cb) {
          cb.checked = !cb.checked;
        }
        savedState[id] = cb.checked;
        try { localStorage.setItem("pingtung_pack_2027", JSON.stringify(savedState)); } catch (_) { /* storage unavailable */ }
        updatePackProgress();
      });
    });

    updatePackProgress();
  
;


    // Small usability enhancements: safe storage, keyboard photo access, and back-to-top.
    (() => {
      const topButton = document.createElement('button');
      topButton.className = 'back-top';
      topButton.type = 'button';
      topButton.setAttribute('aria-label', '回到頁面頂端');
      topButton.textContent = '↑';
      document.body.appendChild(topButton);
      const syncTop = () => topButton.classList.toggle('visible', window.scrollY > 520);
      window.addEventListener('scroll', syncTop, {passive:true});
      syncTop();
      topButton.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));

      document.querySelectorAll('.photo-thumb, .stay-visual-photo, .food-img-wrap').forEach(el => {
        el.setAttribute('role','button');
        el.setAttribute('tabindex','0');
        el.addEventListener('keydown', ev => {
          if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); el.click(); }
        });
      });

      // If browser storage is blocked, the checklist remains usable for this visit.
      const list = document.getElementById('packing-list');
      if (list) {
        const boxes = [...list.querySelectorAll('input[type="checkbox"]')];
        boxes.forEach(box => {
          box.addEventListener('change', () => {
            try {
              const state = Object.fromEntries(boxes.map(b => [b.dataset.id, b.checked]));
              localStorage.setItem('pingtung_pack_2027', JSON.stringify(state));
            } catch (_) { /* storage unavailable: keep the in-page state */ }
          });
        });
      }

      const modal = document.getElementById('lightbox');
      if (modal) {
        modal.setAttribute('role','dialog');
        modal.setAttribute('aria-modal','true');
        modal.setAttribute('aria-label','照片放大檢視');
      }
    })();

  
;

document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('primary-navigation');
  if (!toggle || !menu) return;
  toggle.addEventListener('click', function () {
    const isOpen = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? '關閉導覽選單' : '開啟導覽選單');
    toggle.textContent = isOpen ? '×' : '☰';
  });
  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', '開啟導覽選單');
      toggle.textContent = '☰';
    });
  });
});

;

(function () {
  function initScrollReveal() {
    const groups = [
      { selector: '.section-header', alternate: false },
      { selector: '.day-banner', alternate: true },
      { selector: '.tl-item', alternate: true },
      { selector: '.stay-card', alternate: true },
      { selector: '.food-card', alternate: true },
      { selector: '#prep .container > *:not(.section-header)', alternate: true }
    ];

    groups.forEach(function (group) {
      const nodes = Array.from(document.querySelectorAll(group.selector));
      nodes.forEach(function (node, index) {
        if (node.classList.contains('scroll-reveal')) return;
        node.classList.add('scroll-reveal');
        // Fade only: do not assign left/right entrance classes.
        if (group.selector === '.tl-item' || group.selector === '.food-card') {
          node.style.setProperty('--reveal-delay', (index % 3) * 75 + 'ms');
        }
      });
    });

    const targets = document.querySelectorAll('.scroll-reveal');
    if (!('IntersectionObserver' in window)) {
      targets.forEach(function (node) { node.classList.add('is-visible'); });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        // Fade in while entering the viewport; fade out again when leaving.
        // Keep observing so the effect works in both scroll directions.
        entry.target.classList.toggle('is-visible', entry.isIntersecting);
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -45px 0px'
    });

    targets.forEach(function (node) { observer.observe(node); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollReveal, { once: true });
  } else {
    initScrollReveal();
  }
})();
