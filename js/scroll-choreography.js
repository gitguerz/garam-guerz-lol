// Garam Masala — Editorial Scroll Choreography, Active Nav, Mobile Drawer & Motion Controls
(() => {
  const docEl = document.documentElement;
  const body = document.body;
  const reducedMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reducedMQ.matches;

  const railFill = document.querySelector('.scroll-rail__fill');
  const motionBtns = Array.from(document.querySelectorAll('[data-motion-toggle]'));

  function syncMotionUI() {
    body.classList.toggle('motion-paused', paused);
    motionBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(paused));
      btn.textContent = paused ? 'Resume motion' : 'Pause motion';
    });
    if (paused) {
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
    }
    window.dispatchEvent(new CustomEvent('garam:motion', { detail: { paused } }));
  }

  motionBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      paused = !paused;
      syncMotionUI();
    });
  });

  window.garamMotion = { isPaused: () => paused };

  // Mobile Menu Disclosure Drawer
  const menuBtn = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    const closeDrawer = () => {
      drawer.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
    };
    menuBtn.addEventListener('click', () => {
      const open = !drawer.hidden;
      drawer.hidden = open;
      menuBtn.setAttribute('aria-expanded', String(!open));
    });
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeDrawer));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) {
        closeDrawer();
        menuBtn.focus();
      }
    });
  }

  // Stagger indices
  document.querySelectorAll('[data-stagger-group]').forEach((group) => {
    group.querySelectorAll('[data-reveal]').forEach((el, i) => {
      el.style.setProperty('--stagger', `${Math.min(i, 6) * 65}ms`);
    });
  });

  docEl.classList.add('js-choreo');
  syncMotionUI();

  // Masked Editorial Reveals + Fast-Flick Safety Sweep
  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
  if ('IntersectionObserver' in window && !paused) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Scene Observer for 3D Splatter Palette Shifts + Active Nav
  const scenes = Array.from(document.querySelectorAll('[data-scene]'));
  const navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
  if ('IntersectionObserver' in window && scenes.length) {
    const sio = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const name = entry.target.dataset.scene;
          window.dispatchEvent(new CustomEvent('garam:scene', { detail: { scene: name } }));
          const id = entry.target.id;
          if (id) {
            navLinks.forEach((a) => {
              a.setAttribute('aria-current', a.getAttribute('href') === `#${id}` ? 'true' : 'false');
            });
          }
        }
      });
    }, { threshold: 0.28 });
    scenes.forEach((s) => sio.observe(s));
  }

  // GPU Scroll Progress Hairline + Safety Sweep
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const max = Math.max(1, docEl.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / max));
      if (railFill) railFill.style.transform = `scaleX(${p})`;
      const vh = window.innerHeight;
      revealEls.forEach((el) => {
        if (!el.classList.contains('is-visible')) {
          const r = el.getBoundingClientRect();
          if (r.top < vh * 0.96) el.classList.add('is-visible');
        }
      });
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
