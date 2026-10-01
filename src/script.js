/* ============================================================
   Strivo — shared scripts (all pages)
   Requires: gsap 3.13 + ScrollTrigger + SplitText (CDN, free)
   Everything is guarded so pages without a feature still work.
   ============================================================ */

(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const hasGsap = typeof window.gsap !== "undefined";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (hasGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  if (hasGsap && window.SplitText) gsap.registerPlugin(SplitText);

  /* ----------------------------------------------------------
     1. Mobile navigation (hamburger)
     ---------------------------------------------------------- */
  const navToggle = $(".nav-toggle");
  const mobileMenu = $(".mobile-menu");
  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () => {
      const open = mobileMenu.classList.toggle("hidden") === false;
      navToggle.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      if (hasGsap && !reduceMotion) {
        if (open) {
          gsap.fromTo(mobileMenu,
            { height: 0, opacity: 0 },
            { height: "auto", opacity: 1, duration: 0.35, ease: "power2.out" });
        }
      }
    });
    // Close the menu after tapping a link
    $$("a", mobileMenu).forEach((a) =>
      a.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* ----------------------------------------------------------
     2. Login modal (animated open/close, Esc + outside click)
     ---------------------------------------------------------- */
  const loginModal = $(".loginModal");
  const modalCard = loginModal ? $(".modal", loginModal) : null;
  let modalOpen = false;

  function openModal() {
    if (!loginModal) return;
    modalOpen = true;
    loginModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    if (hasGsap && !reduceMotion) {
      gsap.fromTo(loginModal, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power1.out" });
      gsap.fromTo(modalCard,
        { y: 24, scale: 0.96, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.4, ease: "power3.out" });
    }
    const firstInput = $("input", loginModal);
    if (firstInput) setTimeout(() => firstInput.focus(), 120);
  }

  function closeModal() {
    if (!loginModal || !modalOpen) return;
    const hide = () => {
      loginModal.classList.add("hidden");
      document.body.style.overflow = "";
      modalOpen = false;
    };
    if (hasGsap && !reduceMotion) {
      gsap.to(loginModal, {
        opacity: 0, duration: 0.2, ease: "power1.in", onComplete: hide,
      });
      gsap.to(modalCard, { y: 16, scale: 0.97, duration: 0.2, ease: "power1.in" });
    } else {
      hide();
    }
  }

  $$(".openModalBtn").forEach((btn) => btn.addEventListener("click", openModal));
  $$(".closeModalBtn").forEach((btn) => btn.addEventListener("click", closeModal));
  if (loginModal) {
    loginModal.addEventListener("click", (e) => {
      if (e.target === loginModal) closeModal();
    });
  }
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOpen) closeModal();
  });

  // Prevent the demo login form from navigating anywhere
  $$(".modal form").forEach((form) =>
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      closeModal();
    })
  );

  /* ----------------------------------------------------------
     3. Hero intro (index) — SplitText chars with 3.13 masking
     ---------------------------------------------------------- */
  const heroHeader = $(".header");
  if (heroHeader && hasGsap && window.SplitText && !reduceMotion) {
    document.fonts.ready.then(() => {
      const split = new SplitText(heroHeader, { type: "chars", mask: "chars" });
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(split.chars, {
          yPercent: 120,
          opacity: 0,
          stagger: 0.03,
          duration: 0.7,
        })
        .from(".header-body", { y: 24, opacity: 0, duration: 0.8 }, "-=0.3")
        .from(".box", { y: 20, scale: 0.96, opacity: 0, duration: 0.5 }, "-=0.5")
        .from(".box2 > *", { y: 14, opacity: 0, duration: 0.4, stagger: 0.12 }, "-=0.25");
    });
  }

  /* ----------------------------------------------------------
     4. Section headings — SplitText lines rising into a mask
        (elements tagged with the .making class)
     ---------------------------------------------------------- */
  if (hasGsap && window.SplitText && !reduceMotion) {
    $$(".making").forEach((el) => {
      document.fonts.ready.then(() => {
        const split = new SplitText(el, { type: "lines", mask: "lines", linesClass: "split-line" });
        gsap.set(split.lines, { yPercent: 110 });
        gsap.to(split.lines, {
          yPercent: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "expo.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
      });
    });
  }

  /* ----------------------------------------------------------
     5. Dashboard image — scrubbed scale + parallax
     ---------------------------------------------------------- */
  const dashboard = $(".dashboard");
  if (dashboard && hasGsap && !reduceMotion) {
    gsap.fromTo(dashboard,
      { scale: 0.85, opacity: 0, y: 60 },
      {
        scale: 1,
        opacity: 1,
        y: 0,
        ease: "none",
        scrollTrigger: {
          trigger: dashboard,
          start: "top 95%",
          end: "top 45%",
          scrub: 1,
        },
      });
  }

  /* ----------------------------------------------------------
     6. Pricing cards — scroll in, then hover-to-activate
     ---------------------------------------------------------- */
  const pricingCards = [$(".card-1"), $(".card-2"), $(".card-3")].filter(Boolean);
  if (pricingCards.length) {
    if (hasGsap && !reduceMotion) {
      // Opacity-only fade-in: the cards' hover effect owns `transform`
      // via CSS, so a transform-based reveal would fight it.
      gsap.set(pricingCards, { opacity: 0 });
      gsap.to(pricingCards, {
        opacity: 1,
        duration: 0.9,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: pricingCards[0].parentElement,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }

    const defaultCard = $(".card-2") || pricingCards[0];
    const setActiveCard = (card) => {
      pricingCards.forEach((c) => c.classList.remove("active"));
      if (card) card.classList.add("active");
    };
    setActiveCard(defaultCard);
    pricingCards.forEach((card) => {
      card.addEventListener("mouseenter", () => setActiveCard(card));
      card.addEventListener("mouseleave", () => setActiveCard(defaultCard));
    });
  }

  /* ----------------------------------------------------------
     7. Marquees — GSAP-driven seamless loops, pause on hover
        (testimonial rows + Features brand logos)
     ---------------------------------------------------------- */
  function initMarquee(container) {
    const track = container.firstElementChild;
    if (!track || track.dataset.marqueeReady) return;
    track.dataset.marqueeReady = "1";

    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
    const speed = parseFloat(container.dataset.marqueeSpeed) || 60; // px per second
    const reverse = container.dataset.marqueeReverse !== undefined;
    // Content must be two identical halves: shift by (width + gap) / 2
    const distance = () => -(track.scrollWidth + gap) / 2;
    const duration = () => Math.abs(distance()) / speed;

    gsap.set(track, { x: reverse ? distance() : 0 });
    const tween = gsap.to(track, {
      x: reverse ? 0 : distance,
      duration: duration(),
      ease: "none",
      repeat: -1,
    });

    const slow = () => gsap.to(tween, { timeScale: 0, duration: 0.4, overwrite: true });
    const resume = () => gsap.to(tween, { timeScale: 1, duration: 0.4, overwrite: true });
    container.addEventListener("mouseenter", slow);
    container.addEventListener("mouseleave", resume);
    // Keep the loop correct if layout changes (resize, fonts, images)
    window.addEventListener("load", () => {
      gsap.set(track, { x: reverse ? distance() : 0 });
      tween.duration(duration());
    });
  }

  if (hasGsap && !reduceMotion) {
    $$("[data-marquee]").forEach(initMarquee);
  }

  /* ----------------------------------------------------------
     8. Generic scroll reveals — any element with data-reveal
     ---------------------------------------------------------- */
  if (hasGsap && !reduceMotion) {
    $$("[data-reveal]").forEach((el) => {
      gsap.set(el, { y: 40, opacity: 0 });
      gsap.to(el, {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      });
    });
  }

  /* ----------------------------------------------------------
     9. About page — scattered-letters heading + stat counters
     ---------------------------------------------------------- */
  const aboutSplit = $(".split");
  if (aboutSplit && hasGsap && window.SplitText && !reduceMotion) {
    document.fonts.ready.then(() => {
      const split = SplitText.create(aboutSplit, {
        type: "chars",
        mask: "chars",
        charsClass: "split-char",
      });
      // heading chars fly in from random directions into their masks
      gsap.set(split.chars, {
        yPercent: "random([-120, 120])",
        xPercent: "random([-60, 60])",
      });
      gsap.to(split.chars, {
        yPercent: 0,
        xPercent: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger: { from: "random", amount: 0.6 },
        scrollTrigger: {
          trigger: aboutSplit,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    });
  }

  const statNums = $$(".stat-num");
  if (statNums.length && hasGsap && !reduceMotion) {
    statNums.forEach((el) => {
      const raw = el.dataset.value || el.textContent.trim();
      const match = raw.match(/^([^\d]*)([\d.,]+)(.*)$/);
      if (!match) return;
      const [, prefix, num, suffix] = match;
      const target = parseFloat(num.replace(/,/g, ""));
      const counter = { value: 0 };
      el.textContent = prefix + "0" + suffix;
      gsap.to(counter, {
        value: target,
        duration: 1.8,
        ease: "power2.out",
        snap: { value: 1 },
        onUpdate: () => {
          el.textContent = prefix + Math.round(counter.value) + suffix;
        },
        scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" },
      });
    });
  }

  /* ----------------------------------------------------------
     10. Contact page — form success popup (no GSAP needed)
     ---------------------------------------------------------- */
  const contactForm = $("#contactForm");
  const successPopup = $("#success-popup");
  if (contactForm && successPopup) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      successPopup.classList.remove("hidden");
      contactForm.reset();
      setTimeout(() => successPopup.classList.add("hidden"), 3000);
    });
  }
})();
