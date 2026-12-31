(() => {
  "use strict";

  const BOOK_URL = "https://www.glowshrewsbury.co.uk/appointments";

  /* ---------- PyCharm Built-in Preview (:63342) & file:// Compatibility ---------- */
  if (window.location.protocol === "file:" || window.location.port === "63342") {
    document.querySelectorAll('a[href]').forEach((a) => {
      const href = a.getAttribute("href");
      if (!href || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("#")) return;
      const [pathPart, hashPart] = href.split("#");
      if (pathPart.endsWith("/")) {
        a.setAttribute("href", pathPart + "index.html" + (hashPart ? "#" + hashPart : ""));
      }
    });
  }

  /* ---------- Toast Helper ---------- */
  let toastEl = null;
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2400);
  }

  /* ---------- Copy Address Button ---------- */
  document.querySelectorAll("[data-copy-text]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copyText;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        showToast("Studio address copied to clipboard!");
      } catch {
        showToast("Glow Salon, Suite 2, Canon Court East, Shrewsbury, SY2 5DE");
      }
    });
  });

  /* ---------- Back to Top Button ---------- */
  const topBtn = document.createElement("button");
  topBtn.type = "button";
  topBtn.className = "back-to-top";
  topBtn.setAttribute("aria-label", "Back to top");
  topBtn.innerHTML = "↑";
  document.body.appendChild(topBtn);

  window.addEventListener(
    "scroll",
    () => {
      topBtn.classList.toggle("is-visible", window.scrollY > 460);
    },
    { passive: true }
  );
  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Mobile Drawer ---------- */
  const menuBtn = document.querySelector("[data-menu-open]");
  const drawer = document.querySelector("[data-mobile-drawer]");
  const closeBtn = document.querySelector("[data-menu-close]");

  function setDrawerOpen(open) {
    if (!drawer || !menuBtn) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    menuBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open && closeBtn) {
      closeBtn.focus();
    } else if (!open) {
      menuBtn.focus();
    }
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => setDrawerOpen(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawerOpen(false));
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) setDrawerOpen(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setDrawerOpen(false);
      }
    });
  }

  /* ---------- Scroll Reveal ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Interactive "Find Your Treatment" Helper (Home) ---------- */
  const finderChoices = document.querySelectorAll("[data-finder-choice]");
  if (finderChoices.length) {
    const DATA = {
      "fine-line": {
        title: "Fine Line Tattoos",
        desc: "Ideal for delicate botanicals, micro symbols, finger sets, or custom illustrations. No 48h patch test needed—just bring valid 18+ photo ID (or DM @inked.byaimee first for custom design quotes).",
        chips: ["18+ Photo ID Required", "Single-Needle Precision", "Custom Ideas Welcome via DM"],
        portfolioHref: "portfolio/fine-line-tattoos/",
        portfolioLabel: "See Fine Line Work →"
      },
      brows: {
        title: "Bespoke PMU Brows",
        desc: "Choose between crisp hair-stroke Microblading, Soft Powder Shading, or Combination Brows—mapped custom to your face. New PMU clients require a quick patch test at least 48h before.",
        chips: ["48h Patch Test Required", "Custom Brow Mapping", "6–8 Week Top-Up"],
        portfolioHref: "portfolio/brows/",
        portfolioLabel: "See Brows Guide →"
      },
      "lip-blush": {
        title: "Velvet Lip Blush",
        desc: "Restores soft youthful warmth and subtle lip symmetry, healing 40–50% softer into a bare-lip tint. Requires a 48h patch test (plus cold-sore prevention if prone).",
        chips: ["48h Patch Test Required", "Heals 40–50% Softer", "18–36 Month Longevity"],
        portfolioHref: "portfolio/lip-blush/",
        portfolioLabel: "See Lip Blush Guide →"
      }
    };

    const titleEl = document.querySelector("[data-finder-title]");
    const descEl = document.querySelector("[data-finder-desc]");
    const chipsEl = document.querySelector("[data-finder-chips]");
    const linkEl = document.querySelector("[data-finder-link]");

    function selectFinder(key) {
      const info = DATA[key];
      if (!info) return;
      finderChoices.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.finderChoice === key)));
      if (titleEl) titleEl.textContent = info.title;
      if (descEl) descEl.textContent = info.desc;
      if (chipsEl) {
        chipsEl.innerHTML = info.chips.map((c) => `<span class="finder-chip">✦ ${c}</span>`).join("");
      }
      if (linkEl) {
        const useIndex =
          (window.location.protocol === "file:" || window.location.port === "63342") &&
          info.portfolioHref.endsWith("/");
        linkEl.setAttribute("href", useIndex ? info.portfolioHref + "index.html" : info.portfolioHref);
        linkEl.textContent = info.portfolioLabel;
      }
    }

    finderChoices.forEach((btn) => {
      btn.addEventListener("click", () => selectFinder(btn.dataset.finderChoice));
    });
  }

  /* ---------- Aftercare Tabs & Print Button ---------- */
  const tabButtons = document.querySelectorAll("[data-tab-target]");
  const tabPanels = document.querySelectorAll("[data-tab-panel]");

  function activateTab(targetId) {
    if (!tabButtons.length) return;
    tabButtons.forEach((btn) => {
      const selected = btn.dataset.tabTarget === targetId;
      btn.setAttribute("aria-selected", String(selected));
    });
    tabPanels.forEach((panel) => {
      panel.hidden = panel.dataset.tabPanel !== targetId;
    });
  }

  if (tabButtons.length) {
    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tabTarget;
        activateTab(target);
        if (history.replaceState) {
          history.replaceState(null, "", "#" + target);
        }
      });
    });

    const initialHash = window.location.hash.replace("#", "");
    if (initialHash && document.querySelector(`[data-tab-panel="${initialHash}"]`)) {
      activateTab(initialHash);
    }
  }

  document.querySelectorAll("[data-print-guide]").forEach((btn) => {
    btn.addEventListener("click", () => window.print());
  });

  /* ---------- FAQ Topic Filter & Expand/Collapse All ---------- */
  const faqFilters = document.querySelectorAll("[data-faq-filter]");
  const faqItems = document.querySelectorAll(".faq-item[data-faq-topic]");
  const faqToggleAll = document.querySelector("[data-faq-toggle-all]");

  if (faqFilters.length && faqItems.length) {
    faqFilters.forEach((btn) => {
      btn.addEventListener("click", () => {
        const topic = btn.dataset.faqFilter;
        faqFilters.forEach((b) => b.classList.toggle("is-active", b === btn));
        faqItems.forEach((item) => {
          const topics = (item.dataset.faqTopic || "").split(" ");
          item.hidden = topic !== "all" && !topics.includes(topic);
        });
      });
    });
  }

  if (faqToggleAll && faqItems.length) {
    let allOpen = false;
    faqToggleAll.addEventListener("click", () => {
      allOpen = !allOpen;
      faqItems.forEach((item) => {
        if (!item.hidden) item.open = allOpen;
      });
      faqToggleAll.textContent = allOpen ? "Collapse All" : "Expand All";
    });
  }

  /* ---------- Portfolio Gallery & Touch-Swipe Lightbox ---------- */
  const galleryHost = document.querySelector("[data-portfolio-category]");
  if (galleryHost && window.INKED_PORTFOLIO) {
    const category = galleryHost.dataset.portfolioCategory;
    const rootPrefix = galleryHost.dataset.rootPrefix || "../../";
    const items = (window.INKED_PORTFOLIO[category] || []).filter((item) => item.image);
    const filterButtons = document.querySelectorAll("[data-filter]");
    let currentFilter = "all";
    let filteredItems = items.slice();
    let activeIndex = 0;

    function getPlaceholderSvg(kind) {
      if (kind === "brows") {
        return `<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="M12 48 C24 30, 48 28, 68 38" stroke-linecap="round"/>
          <path d="M18 46 C28 34, 46 33, 62 40" stroke-linecap="round" opacity="0.6"/>
          <path d="M22 39 L26 32 M30 35 L33 28 M39 33 L41 26 M48 33 L50 27" stroke-linecap="round" opacity="0.5"/>
          <circle cx="40" cy="54" r="3" fill="currentColor" opacity="0.35"/>
        </svg>`;
      }
      if (kind === "lips") {
        return `<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="M12 42 C22 30, 34 30, 40 36 C46 30, 58 30, 68 42 C56 54, 24 54, 12 42 Z" stroke-linejoin="round"/>
          <path d="M14 42 C28 45, 52 45, 66 42" stroke-linecap="round" opacity="0.6"/>
          <path d="M35 22 L40 16 L45 22" stroke-linecap="round" opacity="0.45"/>
        </svg>`;
      }
      return `<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
        <path d="M40 14 C40 36, 40 50, 40 66" stroke-linecap="round"/>
        <path d="M40 28 C52 24, 58 18, 56 14 C48 16, 42 22, 40 28 Z"/>
        <path d="M40 40 C28 36, 22 30, 24 26 C32 28, 38 34, 40 40 Z"/>
        <path d="M40 50 C52 46, 58 40, 56 36 C48 38, 42 44, 40 50 Z"/>
      </svg>`;
    }

    function renderGallery() {
      filteredItems =
        currentFilter === "all"
          ? items.slice()
          : items.filter((item) => item.style === currentFilter);

      galleryHost.innerHTML = filteredItems.length ? filteredItems
        .map((item, idx) => {
          const mediaHtml = item.image
            ? `<img src="${rootPrefix}${item.image}" alt="${item.alt}" loading="lazy" decoding="async">`
            : `<div class="placeholder-art">
                 ${getPlaceholderSvg(item.placeholderIcon)}
                 <strong>${item.title}</strong>
                 <span>Portfolio image</span>
               </div>`;

          return `
            <figure class="gallery-card">
              <button type="button" class="gallery-trigger" data-lightbox-index="${idx}" aria-label="Open full view: ${item.title}">
                <div class="gallery-trigger-inner">
                  ${mediaHtml}
                </div>
                <span class="gallery-zoom-badge">Tap to View ↗</span>
              </button>
              <figcaption class="gallery-caption">
                <div class="gallery-caption-top">
                  <span class="gallery-pill">${item.styleLabel}</span>
                  <span class="gallery-placement">${item.placement}</span>
                </div>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
              </figcaption>
            </figure>`;
        })
        .join("") : '<p class="gallery-empty">There are no photos to show here yet. Explore the treatments above or get in touch with Aimee on Instagram.</p>';

      const countEl = document.querySelector("[data-gallery-count]");
      if (countEl) {
        countEl.textContent = `Showing ${filteredItems.length} ${filteredItems.length === 1 ? "piece" : "pieces"}`;
      }
    }

    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-hidden", "true");
    lightbox.innerHTML = `
      <div class="lightbox-dialog">
        <button type="button" class="lightbox-close" data-lb-close aria-label="Close preview">&times;</button>
        <div class="lightbox-media" data-lb-media-wrap>
          <span class="lightbox-counter" data-lb-counter></span>
          <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;" data-lb-media></div>
        </div>
        <div class="lightbox-info">
          <div>
            <p class="eyebrow" data-lb-style></p>
            <h2 data-lb-title style="font-size: clamp(1.5rem, 2.8vw, 2.2rem); margin-bottom: 0.35rem;"></h2>
            <p style="font-size: 0.84rem; font-weight: 700; color: var(--brand-crimson); margin: 0 0 0.75rem;" data-lb-placement></p>
            <p style="color: var(--ink-muted); font-size: 0.94rem; margin: 0;" data-lb-desc></p>
          </div>
          <div>
            <div style="display: flex; flex-wrap: wrap; gap: 0.55rem;">
              <a href="${BOOK_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="flex:1;">Book at Glow ↗</a>
              <a href="https://www.instagram.com/inked.byaimee/" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" style="flex:1;">DM @inked.byaimee</a>
            </div>
            <div class="lightbox-nav">
              <button type="button" class="btn btn-ghost btn-sm" data-lb-prev aria-label="Previous piece">← Prev</button>
              <span style="font-size: 0.76rem; color: var(--ink-muted); font-weight: 600;">Swipe or use ← →</span>
              <button type="button" class="btn btn-ghost btn-sm" data-lb-next aria-label="Next piece">Next →</button>
            </div>
          </div>
        </div>
      </div>`;
    document.body.appendChild(lightbox);

    const lbMedia = lightbox.querySelector("[data-lb-media]");
    const lbMediaWrap = lightbox.querySelector("[data-lb-media-wrap]");
    const lbCounter = lightbox.querySelector("[data-lb-counter]");
    const lbStyle = lightbox.querySelector("[data-lb-style]");
    const lbTitle = lightbox.querySelector("[data-lb-title]");
    const lbPlacement = lightbox.querySelector("[data-lb-placement]");
    const lbDesc = lightbox.querySelector("[data-lb-desc]");
    const lbClose = lightbox.querySelector("[data-lb-close]");

    function renderLightboxItem(index) {
      if (!filteredItems.length) return;
      activeIndex = (index + filteredItems.length) % filteredItems.length;
      const item = filteredItems[activeIndex];
      lbCounter.textContent = `${activeIndex + 1} / ${filteredItems.length}`;
      lbStyle.textContent = item.styleLabel;
      lbTitle.textContent = item.title;
      lbPlacement.textContent = item.placement;
      lbDesc.textContent = item.description;
      lbMedia.innerHTML = item.image
        ? `<img src="${rootPrefix}${item.image}" alt="${item.alt}">`
        : `<div class="placeholder-art" style="min-height: 16rem; width: 100%;">
             ${getPlaceholderSvg(item.placeholderIcon)}
             <strong>${item.title}</strong>
             <span>Portfolio image</span>
           </div>`;
    }

    let lastFocused = null;
    function openLightbox(index, triggerEl) {
      lastFocused = triggerEl || document.activeElement;
      renderLightboxItem(index);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      lbClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    galleryHost.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lightbox-index]");
      if (!btn) return;
      openLightbox(Number(btn.dataset.lightboxIndex), btn);
    });

    lbClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    lightbox.querySelector("[data-lb-prev]").addEventListener("click", () => renderLightboxItem(activeIndex - 1));
    lightbox.querySelector("[data-lb-next]").addEventListener("click", () => renderLightboxItem(activeIndex + 1));

    // Touch swipe left / right support for mobile users
    let touchStartX = 0;
    let touchStartY = 0;
    lbMediaWrap.addEventListener(
      "touchstart",
      (e) => {
        if (!e.touches.length) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );
    lbMediaWrap.addEventListener(
      "touchend",
      (e) => {
        if (!e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
          renderLightboxItem(dx < 0 ? activeIndex + 1 : activeIndex - 1);
        }
      },
      { passive: true }
    );

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") renderLightboxItem(activeIndex - 1);
      if (e.key === "ArrowRight") renderLightboxItem(activeIndex + 1);
    });

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderGallery();
      });
    });

    renderGallery();
  }
})();
