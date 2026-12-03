/* ============================================================
   Strivo — shared scripts (all pages)
   Requires: gsap 3.13 + ScrollTrigger (+ SplitText on index/about)
   Everything is guarded so pages without a feature still work.
   ============================================================ */

(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const hasGsap = typeof window.gsap !== "undefined";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = window.matchMedia("(hover: hover)").matches;

  if (hasGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  if (hasGsap && window.SplitText) gsap.registerPlugin(SplitText);

  /* ----------------------------------------------------------
     1. Mobile navigation (hamburger)
     ---------------------------------------------------------- */
  const navToggle = $(".nav-toggle");
  const mobileMenu = $(".mobile-menu");

  function closeMobileMenu() {
    if (!navToggle || !mobileMenu) return;
    mobileMenu.classList.add("hidden");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    if (hasGsap) gsap.set(mobileMenu, { clearProps: "height,opacity" });
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () => {
      const open = mobileMenu.classList.toggle("hidden") === false;
      navToggle.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      if (hasGsap && !reduceMotion && open) {
        gsap.fromTo(
          mobileMenu,
          { height: 0, opacity: 0 },
          {
            height: "auto",
            opacity: 1,
            duration: 0.3,
            ease: "power2.out",
            clearProps: "height,opacity",
          }
        );
      }
    });

    $$("a", mobileMenu).forEach((a) => a.addEventListener("click", closeMobileMenu));

    const desktopMq = window.matchMedia("(min-width: 768px)");
    const handleDesktopMq = (e) => {
      if (e.matches) closeMobileMenu();
    };
    if (desktopMq.addEventListener) desktopMq.addEventListener("change", handleDesktopMq);
    else desktopMq.addListener(handleDesktopMq);
  }

  /* ----------------------------------------------------------
     2. Login modal (animated open/close, Esc + outside click)
     ---------------------------------------------------------- */
  const loginModal = $(".loginModal");
  const modalCard = loginModal ? $(".modal", loginModal) : null;
  let modalOpen = false;

  function openModal() {
    if (!loginModal) return;
    closeMobileMenu();
    modalOpen = true;
    loginModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    if (hasGsap && !reduceMotion) {
      gsap.fromTo(loginModal, { opacity: 0 }, { opacity: 1, duration: 0.22, ease: "power1.out" });
      gsap.fromTo(
        modalCard,
        { y: 24, scale: 0.96, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.35, ease: "power3.out" }
      );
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
      gsap.to(loginModal, { opacity: 0, duration: 0.18, ease: "power1.in", onComplete: hide });
      gsap.to(modalCard, { y: 16, scale: 0.97, duration: 0.18, ease: "power1.in" });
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

  $$(".modal form").forEach((form) =>
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      closeModal();
    })
  );

  /* ----------------------------------------------------------
     3. Hero intro (index) — words+chars SplitText (word-wrap safe)
     ---------------------------------------------------------- */
  const heroHeader = $(".header");
  if (heroHeader && hasGsap && window.SplitText && !reduceMotion) {
    document.fonts.ready.then(() => {
      const split = SplitText.create(heroHeader, { type: "words,chars", mask: "chars" });
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(split.chars, {
          yPercent: 120,
          opacity: 0,
          stagger: 0.02,
          duration: 0.6,
        })
        .from(".header-body", { y: 20, opacity: 0, duration: 0.65 }, "-=0.3")
        .from(".box", { y: 18, scale: 0.97, opacity: 0, duration: 0.45 }, "-=0.45")
        .from(".box2 > *", { y: 12, opacity: 0, duration: 0.35, stagger: 0.1 }, "-=0.25");
    });
  }

  /* ----------------------------------------------------------
     4. Section headings — SplitText lines with autoSplit resize reflow
     ---------------------------------------------------------- */
  if (hasGsap && window.SplitText && !reduceMotion) {
    document.fonts.ready.then(() => {
      $$(".making").forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit(self) {
            return gsap.fromTo(
              self.lines,
              { yPercent: 110 },
              {
                yPercent: 0,
                duration: 0.85,
                stagger: 0.1,
                ease: "expo.out",
                scrollTrigger: {
                  trigger: el,
                  start: "top 85%",
                  toggleActions: "play none none none",
                },
              }
            );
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
    gsap.fromTo(
      dashboard,
      { scale: 0.9, opacity: 0, y: 40 },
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
      }
    );
  }

  /* ----------------------------------------------------------
     6. Pricing cards — scroll in, hover on desktop, tap on touch
     ---------------------------------------------------------- */
  const pricingCards = [$(".card-1"), $(".card-2"), $(".card-3")].filter(Boolean);
  if (pricingCards.length) {
    if (hasGsap && !reduceMotion) {
      gsap.set(pricingCards, { opacity: 0 });
      gsap.to(pricingCards, {
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: pricingCards[0].parentElement,
          start: "top 82%",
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
      if (canHover) {
        card.addEventListener("mouseenter", () => setActiveCard(card));
        card.addEventListener("mouseleave", () => setActiveCard(defaultCard));
      } else {
        card.addEventListener("click", (e) => {
          if (e.target.closest("a, button")) return;
          setActiveCard(card);
        });
      }
    });
  }

  /* ----------------------------------------------------------
     7. Marquees — seamless wide-screen clone, ResizeObserver,
        and offscreen pause via IntersectionObserver
     ---------------------------------------------------------- */
  function initMarquee(container) {
    const track = container.firstElementChild;
    if (!track || track.dataset.marqueeReady) return;
    track.dataset.marqueeReady = "1";

    const baseCards = Array.from(track.children);
    const halfCount = Math.floor(baseCards.length / 2) || baseCards.length;
    const baseItems = baseCards.slice(0, halfCount);

    // Ensure one half is always wider than container + buffer on ultrawide displays
    const ensureCoverage = () => {
      const targetWidth = container.clientWidth + 160;
      let guard = 0;
      while (track.scrollWidth / 2 < targetWidth && guard < 4) {
        baseItems.forEach((item) => {
          const cloneA = item.cloneNode(true);
          cloneA.setAttribute("aria-hidden", "true");
          const cloneB = item.cloneNode(true);
          cloneB.setAttribute("aria-hidden", "true");
          track.insertBefore(cloneA, track.children[track.children.length / 2]);
          track.appendChild(cloneB);
        });
        guard += 1;
      }
    };

    ensureCoverage();

    const speed = parseFloat(container.dataset.marqueeSpeed) || 60;
    const reverse = container.dataset.marqueeReverse !== undefined;
    const getGap = () => parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
    const getDistance = () => -(track.scrollWidth + getGap()) / 2;
    const getDuration = () => Math.max(4, Math.abs(getDistance()) / speed);

    gsap.set(track, { x: reverse ? getDistance() : 0 });
    let tween = gsap.to(track, {
      x: reverse ? 0 : getDistance,
      duration: getDuration(),
      ease: "none",
      repeat: -1,
    });

    const slow = () => gsap.to(tween, { timeScale: 0, duration: 0.35, overwrite: true });
    const resume = () => gsap.to(tween, { timeScale: 1, duration: 0.35, overwrite: true });
    if (canHover) {
      container.addEventListener("mouseenter", slow);
      container.addEventListener("mouseleave", resume);
    }

    let resizeTimer;
    const rebuild = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        ensureCoverage();
        const progress = tween.progress();
        tween.kill();
        gsap.set(track, { x: reverse ? getDistance() : 0 });
        tween = gsap.to(track, {
          x: reverse ? 0 : getDistance,
          duration: getDuration(),
          ease: "none",
          repeat: -1,
        });
        tween.progress(progress);
      }, 150);
    };

    window.addEventListener("load", rebuild);
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(rebuild);
      ro.observe(container);
    } else {
      window.addEventListener("resize", rebuild);
    }

    if (typeof IntersectionObserver !== "undefined") {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) tween.play();
            else tween.pause();
          });
        },
        { rootMargin: "120px 0px" }
      );
      io.observe(container);
    }
  }

  if (hasGsap && !reduceMotion) {
    $$("[data-marquee]").forEach(initMarquee);
  }

  /* ----------------------------------------------------------
     8. Generic scroll reveals — any element with data-reveal
     ---------------------------------------------------------- */
  if (hasGsap && !reduceMotion) {
    $$("[data-reveal]").forEach((el) => {
      gsap.set(el, { y: 32, opacity: 0 });
      gsap.to(el, {
        y: 0,
        opacity: 1,
        duration: 0.8,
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
     9. About page — word-safe SplitText + stat counters + touch flip
     ---------------------------------------------------------- */
  const aboutSplit = $(".split");
  if (aboutSplit && hasGsap && window.SplitText && !reduceMotion) {
    document.fonts.ready.then(() => {
      const split = SplitText.create(aboutSplit, {
        type: "words,chars",
        mask: "chars",
        charsClass: "split-char",
      });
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
          start: "top 82%",
          toggleActions: "play none none none",
        },
      });
    });
  }

  const teamCards = $$(".pic");
  if (teamCards.length) {
    teamCards.forEach((card) => {
      const toggleFlip = () => {
        const willFlip = !card.classList.contains("is-flipped");
        teamCards.forEach((c) => c.classList.remove("is-flipped"));
        if (willFlip) card.classList.add("is-flipped");
      };
      card.addEventListener("click", () => {
        if (!canHover) toggleFlip();
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleFlip();
        }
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
        duration: 1.6,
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
     10. Features page — interactive testimonial switcher
     ---------------------------------------------------------- */
  const testimonialBox = $("[data-testimonial-carousel]");
  if (testimonialBox) {
    const quoteEl = $("[data-testimonial-quote]", testimonialBox);
    const authorEl = $("[data-testimonial-author]", testimonialBox);
    const roleEl = $("[data-testimonial-role]", testimonialBox);
    const prevBtn = $("[data-testimonial-prev]", testimonialBox);
    const nextBtn = $("[data-testimonial-next]", testimonialBox);

    const testimonials = [
      {
        quote:
          "“Strivo has completely transformed how I manage my meetings! The automated scheduling and reminders have saved me so much time. No more back-and-forth emails, just smooth, seamless bookings. Highly recommend for anyone looking to streamline their workflow!”",
        author: "Sarah Thomson",
        role: "Marketing Consultant",
      },
      {
        quote:
          "“Connecting our billing and analytics tools took less than fifteen minutes. Our operations team now catches bottlenecks days before they affect customers.”",
        author: "Marcus Chen",
        role: "Head of Operations",
      },
      {
        quote:
          "“Strivo gave our distributed engineering and finance teams one clean source of truth. Weekly reporting went from two hours to a single click.”",
        author: "Hannah Alvarez",
        role: "VP of Finance",
      },
    ];

    let idx = 0;
    const renderTestimonial = (nextIdx) => {
      idx = (nextIdx + testimonials.length) % testimonials.length;
      const item = testimonials[idx];
      if (!quoteEl || !authorEl || !roleEl) return;
      quoteEl.style.opacity = "0";
      setTimeout(() => {
        quoteEl.textContent = item.quote;
        authorEl.textContent = item.author;
        roleEl.textContent = item.role;
        quoteEl.style.opacity = "1";
      }, 150);
    };

    if (prevBtn) prevBtn.addEventListener("click", () => renderTestimonial(idx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => renderTestimonial(idx + 1));
  }

  /* ----------------------------------------------------------
     11. Contact page — form success popup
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

  /* ----------------------------------------------------------
     12. Checkout page — payment method tabs + email prefill
     ---------------------------------------------------------- */
  const checkoutForm = $("#checkoutForm");
  if (checkoutForm) {
    const emailParam = new URLSearchParams(window.location.search).get("email");
    const emailInput = $("#checkout-email", checkoutForm);
    if (emailParam && emailInput) emailInput.value = emailParam;

    const tabs = $$("[data-pay-tab]");
    const cardFields = $("[data-card-fields]", checkoutForm);
    const paypalNote = $("[data-paypal-note]", checkoutForm);
    const checkoutToast = $("#checkout-toast");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const mode = tab.dataset.payTab;
        tabs.forEach((t) => {
          const active = t === tab;
          t.setAttribute("aria-selected", String(active));
          t.classList.toggle("bg-white", active);
          t.classList.toggle("border", active);
          t.classList.toggle("border-[#2684ff]", active);
          t.classList.toggle("shadow-[2px_1px_21px_0_rgba(0,0,0,0.08)]", active);
          t.classList.toggle("text-black", active);
          t.classList.toggle("text-black/70", !active);
        });
        if (cardFields) cardFields.classList.toggle("hidden", mode !== "card");
        if (paypalNote) paypalNote.classList.toggle("hidden", mode !== "paypal");
      });
    });

    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (checkoutToast) {
        checkoutToast.classList.remove("hidden");
        setTimeout(() => checkoutToast.classList.add("hidden"), 3500);
      }
      checkoutForm.reset();
    });
  }

  /* ----------------------------------------------------------
     13. Instant internal page prefetch on hover / touch
     ---------------------------------------------------------- */
  const prefetched = new Set();
  function prefetchUrl(href) {
    if (!href || prefetched.has(href) || href.startsWith("#")) return;
    if (/^(https?:|mailto:|tel:|javascript:)/.test(href)) return;
    prefetched.add(href);
    const link = document.createElement("link");
    link.rel = "prefetch";
    link.as = "document";
    link.href = href;
    document.head.appendChild(link);
  }

  $$('a[href$=".html"]').forEach((a) => {
    const href = a.getAttribute("href");
    a.addEventListener("pointerenter", () => prefetchUrl(href), { passive: true, once: true });
    a.addEventListener("touchstart", () => prefetchUrl(href), { passive: true, once: true });
  });
})();
