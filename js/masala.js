// Garam Masala — Live 5-Level Spice & Heat Compass, Interactive Tasting Ledger & Live NY Hours
(() => {
  const HEAT_PROFILES = {
    1: {
      label: 'Level 01 · Mild & Creamy',
      title: 'Shahi Butter Paneer + Garlic Naan',
      desc: 'Velvety makhani tomato-butter sauce with house spices and zero sting — ideal for first-timers or a comforting Liberty St dinner.',
      cool: 'Pair with: Mango Lassi ($7.99) · Cardamom-Emerald Splatter',
      palette: [[0.14, 0.64, 0.48], [0.92, 0.78, 0.36], [0.94, 0.92, 0.84]]
    },
    2: {
      label: 'Level 02 · Balanced Warmth',
      title: 'Butter Chicken + Samosa Chaat',
      desc: 'Rich, aromatic North Indian warmth balanced by chickpeas, chutneys, and fresh seasonal fruit on crisp vegetable samosas.',
      cool: 'Pair with: Fresh Lemonade ($4.99) · Warm Turmeric Splatter',
      palette: [[0.86, 0.72, 0.24], [0.16, 0.54, 0.42], [0.96, 0.84, 0.48]]
    },
    3: {
      label: 'Level 03 · Liberty St Warm',
      title: 'Chicken Tikka Masala + Cheese Naan',
      desc: 'The house sweet spot — clay-oven char, sautéed bell pepper and onion, and toasted whole garam masala that lingers without overpowering.',
      cool: 'Pair with: Mint Mojito ($6.99) · Molten Saffron Splatter',
      palette: [[0.92, 0.64, 0.08], [0.85, 0.34, 0.12], [0.14, 0.46, 0.38]]
    },
    4: {
      label: 'Level 04 · Colombo Heat',
      title: 'Chicken Kottu Rotti + Brinjal Moju',
      desc: 'Chopped Sri Lankan flatbread wok-tossed with egg, chicken, and roasted island spices alongside caramelized eggplant pickle and chili paste.',
      cool: 'Pair with: Mango Lassi ($7.99) · Tandoor Ember Splatter',
      palette: [[0.90, 0.32, 0.10], [0.95, 0.66, 0.10], [0.76, 0.14, 0.20]]
    },
    5: {
      label: 'Level 05 · Tandoor Fire',
      title: 'Tandoori Flame-Grilled Pomfret + Sri Lankan Chili Paste',
      desc: 'Whole pomfret marinated in bold Sri Lankan spices, blistered in the clay tandoor, and served with serious island heat on request.',
      cool: 'Pair with: Double Mango Lassi ($7.99) · Kashmiri Crimson Splatter',
      palette: [[0.92, 0.18, 0.20], [0.96, 0.48, 0.08], [0.98, 0.82, 0.22]]
    }
  };

  const CAT_PALETTES = {
    all:      [[0.92, 0.64, 0.08], [0.86, 0.30, 0.10], [0.12, 0.48, 0.40]],
    lanka:    [[0.90, 0.30, 0.10], [0.96, 0.68, 0.12], [0.78, 0.14, 0.20]],
    tandoor:  [[0.94, 0.42, 0.10], [0.96, 0.72, 0.14], [0.82, 0.16, 0.18]],
    curries:  [[0.92, 0.64, 0.08], [0.82, 0.28, 0.12], [0.16, 0.52, 0.42]],
    veg:      [[0.14, 0.64, 0.46], [0.94, 0.70, 0.14], [0.86, 0.34, 0.14]],
    breads:   [[0.95, 0.78, 0.32], [0.14, 0.56, 0.44], [0.92, 0.52, 0.12]]
  };

  // 1. Interactive 5-Level Spice & Heat Compass
  const heatBtns = Array.from(document.querySelectorAll('.heat-btn'));
  const heatLevelEl = document.getElementById('heat-level');
  const pairTitleEl = document.getElementById('pairing-title');
  const pairDescEl = document.getElementById('pairing-desc');
  const pairCoolEl = document.getElementById('pairing-cool');

  function setHeat(level, withBurst = true) {
    const profile = HEAT_PROFILES[level] || HEAT_PROFILES[3];
    document.body.dataset.heat = String(level);
    heatBtns.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.heat) === Number(level))));
    if (heatLevelEl) heatLevelEl.textContent = profile.label;
    if (pairTitleEl) pairTitleEl.textContent = profile.title;
    if (pairDescEl) pairDescEl.textContent = profile.desc;
    if (pairCoolEl) pairCoolEl.textContent = profile.cool;
    if (withBurst) {
      window.dispatchEvent(new CustomEvent('garam:burst', { detail: { palette: profile.palette } }));
    }
  }

  heatBtns.forEach((btn) => {
    btn.addEventListener('click', () => setHeat(Number(btn.dataset.heat), true));
  });
  setHeat(3, false);

  // 2. Filterable Tasting Ledger + Quick-Jump Origin Triggers
  const catBtns = Array.from(document.querySelectorAll('.cat-btn'));
  const dishRows = Array.from(document.querySelectorAll('.dish-row'));

  function setCategory(cat, withBurst = true) {
    catBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === cat)));
    dishRows.forEach((row) => {
      const cats = (row.dataset.cats || '').split(' ');
      row.hidden = cat !== 'all' && !cats.includes(cat);
    });
    if (withBurst && CAT_PALETTES[cat]) {
      window.dispatchEvent(new CustomEvent('garam:burst', { detail: { palette: CAT_PALETTES[cat] } }));
    }
  }

  catBtns.forEach((btn) => {
    btn.addEventListener('click', () => setCategory(btn.dataset.cat, true));
  });

  document.querySelectorAll('[data-jump-cat]').forEach((link) => {
    link.addEventListener('click', () => {
      setCategory(link.dataset.jumpCat, true);
    });
  });

  // 3. Live Open / Closed Status (America/New_York)
  // Schedule: Mon, Wed–Sat 11:00–21:00; Sun 11:00–22:00; Tue Closed
  const nowParts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23'
  }).formatToParts(new Date());

  const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const weekday = nowParts.find((p) => p.type === 'weekday')?.value || 'Mon';
  const hour = Number(nowParts.find((p) => p.type === 'hour')?.value || 12);
  const minute = Number(nowParts.find((p) => p.type === 'minute')?.value || 0);
  const mins = hour * 60 + minute;
  const dayIdx = dayMap[weekday] ?? 1;

  const schedule = {
    0: [11 * 60, 22 * 60], // Sun 11 AM - 10 PM
    1: [11 * 60, 21 * 60], // Mon 11 AM - 9 PM
    2: null,               // Tue Closed
    3: [11 * 60, 21 * 60], // Wed 11 AM - 9 PM
    4: [11 * 60, 21 * 60], // Thu 11 AM - 9 PM
    5: [11 * 60, 21 * 60], // Fri 11 AM - 9 PM
    6: [11 * 60, 21 * 60]  // Sat 11 AM - 9 PM
  };

  const todayHours = schedule[dayIdx];
  const isOpen = Boolean(todayHours && mins >= todayHours[0] && mins < todayHours[1]);

  const pill = document.getElementById('status-pill');
  const pillText = document.getElementById('status-text');
  if (pill && pillText) {
    pill.dataset.state = isOpen ? 'open' : 'closed';
    pillText.textContent = isOpen ? 'Open now' : (todayHours ? 'Closed now' : 'Closed Tue');
  }

  document.querySelectorAll('.hours-row[data-day]').forEach((row) => {
    if (Number(row.dataset.day) === dayIdx) row.classList.add('is-today');
  });
})();
