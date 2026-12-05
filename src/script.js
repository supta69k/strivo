/* =========================================================
   Strivo — Editorial Taste motion + interaction (all pages)
   Progressive: without JS or with reduced motion, everything is
   visible in its final state.
   ========================================================= */
(() => {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const nav = $('#nav');

  /* ---------- 1. Smooth scroll (Lenis, if loaded) ---------- */
  let lenis = null;
  const startLenis = () => {
    if (lenis || reduced || typeof window.Lenis !== 'function') return;
    lenis = new window.Lenis({ autoRaf: true, lerp: 0.09, smoothWheel: true });
  };
  startLenis();
  window.addEventListener('load', startLenis);

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href*="#"]');
    if (!link) return;
    const url = new URL(link.href, location.href);
    if (url.pathname !== location.pathname || !url.hash || url.hash.length < 2) return;
    let target = null;
    try { target = document.querySelector(url.hash); } catch { return; }
    if (!target) return;
    e.preventDefault();
    closeDrawer();
    const offset = -(nav ? nav.offsetHeight : 0);
    if (lenis) lenis.scrollTo(target, { offset, duration: 1.4, easing: easeOutExpo, force: true });
    else scrollTo({ top: target.getBoundingClientRect().top + scrollY + offset, behavior: reduced ? 'auto' : 'smooth' });
    history.pushState(null, '', url.hash);
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });

  /* ---------- 2. Drawer ---------- */
  const drawer = $('#drawer');
  const menuBtn = $('#menuBtn');
  function setDrawer(open) {
    if (!drawer || !menuBtn) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuBtn.innerHTML = `<svg aria-hidden="true" focusable="false"><use href="#${open ? 'i-close' : 'i-menu'}"></use></svg>`;
    document.body.style.overflow = open ? 'hidden' : '';
    if (lenis) (open ? lenis.stop() : lenis.start());
  }
  function closeDrawer() { if (drawer && drawer.classList.contains('is-open')) setDrawer(false); }
  if (menuBtn) menuBtn.addEventListener('click', () => setDrawer(!drawer.classList.contains('is-open')));
  if (drawer) $$('a', drawer).forEach((a) => a.addEventListener('click', closeDrawer));
  matchMedia('(min-width: 1025px)').addEventListener('change', (e) => { if (e.matches) closeDrawer(); });

  /* ---------- 3. Login dialog ---------- */
  const modal = $('#loginModal');
  let lastFocus = null;
  function openModal() {
    if (!modal) return;
    closeDrawer();
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();
    const first = $('input', modal);
    if (first) setTimeout(() => first.focus(), 60);
  }
  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lenis) lenis.start();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$('.openModalBtn').forEach((b) => b.addEventListener('click', openModal));
  $$('.closeModalBtn').forEach((b) => b.addEventListener('click', closeModal));
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeModal();
    closeDrawer();
  });

  /* ---------- 4. Word splitting (screen readers keep the original text) ---------- */
  function splitWords(el, makeWord) {
    if (el.dataset.split) return [];
    el.dataset.split = 'true';
    const label = el.textContent.replace(/\s+/g, ' ').trim();
    const visual = document.createElement('span');
    visual.setAttribute('aria-hidden', 'true');
    const words = [];
    const walk = (from, into) => {
      from.childNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          node.textContent.split(/([ \t\n\r]+)/).forEach((part) => {
            if (!part) return;
            if (/^[ \t\n\r]+$/.test(part)) { into.appendChild(document.createTextNode(' ')); return; }
            const w = makeWord(part);
            words.push(w.inner);
            into.appendChild(w.outer);
          });
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          const shell = node.cloneNode(false);
          into.appendChild(shell);
          walk(node, shell);
        }
      });
    };
    walk(el, visual);
    const sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = label;
    el.replaceChildren(sr, visual);
    return words;
  }
  const maskedWord = (text) => {
    const outer = document.createElement('span'); outer.className = 'tw';
    const inner = document.createElement('span'); inner.className = 'tw__i'; inner.textContent = text;
    outer.appendChild(inner);
    return { outer, inner };
  };
  const plainWord = (text) => {
    const s = document.createElement('span'); s.className = 'w'; s.textContent = text;
    return { outer: s, inner: s };
  };
  const ms = (el) => {
    const v = getComputedStyle(el).getPropertyValue('--d').trim();
    return v.endsWith('ms') ? parseFloat(v) : v.endsWith('s') ? parseFloat(v) * 1000 : 0;
  };

  /* ---------- 5. Count-up ---------- */
  function countUp(el) {
    const final = el.textContent;
    const m = final.match(/-?\d+(?:\.\d+)?/);
    if (!m) return;
    const value = parseFloat(m[0]);
    const decimals = (m[0].split('.')[1] || '').length;
    const pre = final.slice(0, m.index);
    const post = final.slice(m.index + m[0].length);
    el.style.minWidth = `${el.getBoundingClientRect().width}px`;
    const start = performance.now() + ms(el);
    const tick = (now) => {
      const p = Math.max(0, Math.min((now - start) / 1600, 1));
      el.textContent = pre + (value * easeOutExpo(p)).toFixed(decimals) + post;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = final;
    };
    requestAnimationFrame(tick);
  }

  /* ---------- 6. Statement words ---------- */
  $$('[data-words]').forEach((el) => {
    const words = splitWords(el, plainWord);
    if (reduced) { words.forEach((w) => w.classList.add('is-on')); return; }
    const wio = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle('is-on', e.boundingClientRect.top < innerHeight * 0.62));
    }, { rootMargin: '0px 0px -38% 0px' });
    words.forEach((w) => wio.observe(w));
  });

  /* ---------- 7. Nav hides on scroll down, returns on scroll up ---------- */
  if (nav && !reduced) {
    let last = scrollY;
    let ticking = false;
    const update = () => {
      const y = scrollY;
      if (Math.abs(y - last) > 6) {
        const locked = (drawer && drawer.classList.contains('is-open')) || (modal && !modal.hidden);
        nav.classList.toggle('is-hidden', y > last && y > innerHeight * 0.6 && !locked && !nav.matches(':focus-within'));
        last = y;
      }
      ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  }

  /* ---------- 8. Button label roll (fine pointers only) ---------- */
  if (finePointer && !reduced) {
    $$('.btn:not(.btn--tertiary):not(.icon-btn), .nav__link').forEach((btn) => {
      const text = [...btn.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
      if (!text) return;
      const label = text.textContent.trim();
      const roll = document.createElement('span');
      roll.className = 'roll';
      const a = document.createElement('span'); a.textContent = label;
      const b = document.createElement('span'); b.textContent = label; b.setAttribute('aria-hidden', 'true');
      roll.append(a, b);
      btn.replaceChild(roll, text);
    });
  }

  /* ---------- 9. Reveals ---------- */
  function initReveals() {
    $$('[data-stagger]').forEach((group) => {
      const step = parseFloat(group.dataset.stagger) || 80;
      [...group.children].forEach((child, i) => {
        child.style.setProperty('--d', `${ms(child) + Math.min(i * step, 400)}ms`);
      });
    });
    $$('[data-reveal="text"]').forEach((el) => {
      const base = ms(el);
      splitWords(el, maskedWord).forEach((w, i) => w.style.setProperty('--d', `${base + Math.min(i * 40, 600)}ms`));
    });

    const targets = $$('.reveal, [data-reveal], [data-count]');
    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach((t) => t.classList.add('is-in'));
      return;
    }
    const pending = new Set(targets);
    const reveal = (t) => {
      if (!pending.delete(t)) return;
      t.classList.add('is-in');
      if (t.hasAttribute('data-count')) countUp(t);
    };
    const watched = (t) => (t.matches('[data-reveal="image"]') ? t.parentElement : t);
    const owners = new Map();
    targets.forEach((t) => { const w = watched(t); owners.set(w, [...(owners.get(w) || []), t]); });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        (owners.get(e.target) || []).forEach(reveal);
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    owners.forEach((_, w) => io.observe(w));

    const sweep = () => pending.forEach((t) => {
      if (watched(t).getBoundingClientRect().top < innerHeight * 0.88) reveal(t);
    });
    let timer;
    addEventListener('scroll', () => { clearTimeout(timer); timer = setTimeout(sweep, 120); }, { passive: true });
    sweep();
  }
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  Promise.race([fontsReady, new Promise((r) => setTimeout(r, 1200))]).then(() => {
    initReveals();
    requestAnimationFrame(() => root.classList.add('is-loaded'));
  });

  /* ---------- 10. Case cards ---------- */
  $$('[data-case-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.card-case');
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      card.classList.toggle('is-expanded', open);
    });
  });

  /* ---------- 11. Quote switcher ---------- */
  const quote = $('[data-quote]');
  const quoteJson = $('#quote-data');
  if (quote && quoteJson) {
    const data = JSON.parse(quoteJson.textContent);
    const text = $('[data-quote-text]', quote);
    const name = $('[data-quote-name]', quote);
    const role = $('[data-quote-role]', quote);
    const count = $('[data-quote-count]', quote);
    let i = 0;
    const show = (n) => {
      i = (n + data.length) % data.length;
      const swap = () => {
        text.textContent = data[i][0];
        name.textContent = data[i][1];
        role.textContent = data[i][2];
        count.textContent = String(i + 1).padStart(2, '0');
        text.style.opacity = '1';
      };
      if (reduced) { swap(); return; }
      text.style.opacity = '0';
      setTimeout(swap, 200);
    };
    text.style.transition = 'opacity .2s var(--ease)';
    $('[data-quote-prev]', quote).addEventListener('click', () => show(i - 1));
    $('[data-quote-next]', quote).addEventListener('click', () => show(i + 1));
  }

  /* ---------- 12. Forms: validation with inline, specific messages ---------- */
  const digits = (s) => s.replace(/\D/g, '');
  const rules = {
    'card-number': (v) => digits(v).length === 16,
    'card-exp': (v) => /^(0[1-9]|1[0-2])\s?\/\s?\d{2}$/.test(v.trim()),
    'card-cvc': (v) => /^\d{3,4}$/.test(v.trim()),
  };
  function validateField(input) {
    if (!input.willValidate || input.closest('[hidden]')) return true;
    const wrap = input.closest('.field');
    const custom = rules[input.id];
    let ok = input.checkValidity() && (!custom || custom(input.value));
    if (!input.required && !input.value) ok = true;
    if (wrap) {
      wrap.classList.toggle('has-error', !ok);
      input.setAttribute('aria-invalid', String(!ok));
    }
    return ok;
  }
  $$('form[data-validate]').forEach((form) => {
    $$('.field__input, .field__select, .field__textarea', form).forEach((input) => {
      input.addEventListener('blur', () => { if (input.value) validateField(input); });
      input.addEventListener('input', () => { if (input.closest('.field.has-error')) validateField(input); });
    });
    form.addEventListener('submit', (e) => {
      const inputs = $$('.field__input, .field__select, .field__textarea', form);
      const bad = inputs.filter((i) => !validateField(i));
      if (bad.length) {
        e.preventDefault();
        bad[0].focus();
        return;
      }
      if (form.hasAttribute('data-trial')) return; // native GET to the checkout page
      e.preventDefault();
      const status = $('[data-form-status]', form);
      if (status) status.hidden = false;
      if (form.id === 'contactForm' || form.id === 'checkoutForm') {
        const keep = form.id === 'checkoutForm' ? $('#checkout-email', form).value : '';
        form.reset();
        if (keep) $('#checkout-email', form).value = keep;
        const c = $('[data-count-for]', form);
        if (c) c.textContent = '0 / 20';
        if (form.id === 'checkoutForm') setPlan(currentPlan);
      }
    });
  });

  const subject = $('#subject');
  const subjectCount = $('[data-count-for="subject"]');
  if (subject && subjectCount) subject.addEventListener('input', () => { subjectCount.textContent = `${subject.value.length} / 20`; });

  const cardNumber = $('#card-number');
  if (cardNumber) cardNumber.addEventListener('input', () => { cardNumber.value = digits(cardNumber.value).slice(0, 16).replace(/(.{4})/g, '$1 ').trim(); });
  const cardExp = $('#card-exp');
  if (cardExp) cardExp.addEventListener('input', () => {
    const d = digits(cardExp.value).slice(0, 4);
    cardExp.value = d.length > 2 ? `${d.slice(0, 2)} / ${d.slice(2)}` : d;
  });

  /* ---------- 13. Checkout: plan, payment tabs, summary ---------- */
  const checkout = $('#checkoutForm');
  let currentPlan = 'standard';
  const planBtns = $$('[data-plan-btn]');
  function setPlan(key) {
    const btn = planBtns.find((b) => b.dataset.plan === key) || planBtns.find((b) => b.dataset.plan === 'standard');
    if (!btn) return;
    currentPlan = btn.dataset.plan;
    planBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    const price = Number(btn.dataset.price).toFixed(2);
    $('[data-sum-plan]').textContent = `${btn.dataset.name} plan`;
    $('[data-sum-price]').textContent = `$${price}`;
    $('[data-sum-renew]').textContent = `$${price}`;
    const struck = $('.summary-lines .summary-line:nth-child(2) span:last-child');
    if (struck) struck.innerHTML = `&minus;$${price}`;
  }
  if (checkout) {
    const params = new URLSearchParams(location.search);
    setPlan(params.get('plan') || 'standard');
    const email = params.get('email');
    if (email) $('#checkout-email', checkout).value = email;
    planBtns.forEach((b) => b.addEventListener('click', () => setPlan(b.dataset.plan)));

    const tabs = $$('[data-pay-tab]', checkout);
    const card = $('[data-card-fields]', checkout);
    const note = $('[data-paypal-note]', checkout);
    tabs.forEach((tab) => tab.addEventListener('click', () => {
      const mode = tab.dataset.payTab;
      tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
      card.hidden = mode !== 'card';
      note.hidden = mode !== 'paypal';
    }));
  }

  /* ---------- 14. Prefetch internal pages on intent ---------- */
  const prefetched = new Set();
  $$('a[href$=".html"]').forEach((a) => {
    const go = () => {
      const href = a.getAttribute('href');
      if (prefetched.has(href)) return;
      prefetched.add(href);
      const l = document.createElement('link');
      l.rel = 'prefetch';
      l.href = href;
      document.head.appendChild(l);
    };
    a.addEventListener('pointerenter', go, { once: true });
    a.addEventListener('touchstart', go, { once: true, passive: true });
  });
})();
