(() => {
  "use strict";

  const BOOK_URL = "https://www.glowshrewsbury.co.uk/appointments";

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
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Aftercare Tabs ---------- */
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

  /* ---------- Portfolio Gallery & Lightbox ---------- */
  const galleryHost = document.querySelector("[data-portfolio-category]");
  if (galleryHost && window.INKED_PORTFOLIO) {
    const category = galleryHost.dataset.portfolioCategory;
    const rootPrefix = galleryHost.dataset.rootPrefix || "../../";
    const items = window.INKED_PORTFOLIO[category] || [];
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

      galleryHost.innerHTML = filteredItems
        .map((item, idx) => {
          const mediaHtml = item.image
            ? `<img src="${rootPrefix}${item.image}" alt="${item.alt}" loading="lazy" decoding="async">`
            : `<div class="placeholder-art">
                 ${getPlaceholderSvg(item.placeholderIcon)}
                 <strong>${item.title}</strong>
                 <span>Photo Slot · Add to Portfolio</span>
               </div>`;

          return `
            <figure class="gallery-card">
              <button type="button" class="gallery-trigger" data-lightbox-index="${idx}" aria-label="View ${item.title}">
                ${mediaHtml}
                <span class="gallery-zoom-badge">View ↗</span>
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
        .join("");

      const countEl = document.querySelector("[data-gallery-count]");
      if (countEl) {
        countEl.textContent = `${filteredItems.length} ${filteredItems.length === 1 ? "piece" : "pieces"}`;
      }
    }

    // Lightbox DOM
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-hidden", "true");
    lightbox.innerHTML = `
      <div class="lightbox-dialog">
        <button type="button" class="lightbox-close" data-lb-close aria-label="Close preview">&times;</button>
        <div class="lightbox-media" data-lb-media></div>
        <div class="lightbox-info">
          <div>
            <p class="eyebrow" data-lb-style></p>
            <h2 data-lb-title style="font-size: clamp(1.7rem, 3vw, 2.35rem); margin-bottom: 0.45rem;"></h2>
            <p style="font-size: 0.85rem; font-weight: 600; color: var(--brand-crimson); margin: 0 0 0.85rem;" data-lb-placement></p>
            <p style="color: var(--ink-muted); margin: 0;" data-lb-desc></p>
          </div>
          <div>
            <div style="display: flex; flex-wrap: wrap; gap: 0.65rem;">
              <a href="${BOOK_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Book at Glow ↗</a>
              <a href="https://www.instagram.com/inked.byaimee/" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">DM @inked.byaimee</a>
            </div>
            <div class="lightbox-nav">
              <button type="button" class="btn btn-ghost btn-sm" data-lb-prev>← Prev</button>
              <button type="button" class="btn btn-ghost btn-sm" data-lb-next>Next →</button>
            </div>
          </div>
        </div>
      </div>`;
    document.body.appendChild(lightbox);

    const lbMedia = lightbox.querySelector("[data-lb-media]");
    const lbStyle = lightbox.querySelector("[data-lb-style]");
    const lbTitle = lightbox.querySelector("[data-lb-title]");
    const lbPlacement = lightbox.querySelector("[data-lb-placement]");
    const lbDesc = lightbox.querySelector("[data-lb-desc]");
    const lbClose = lightbox.querySelector("[data-lb-close]");

    function renderLightboxItem(index) {
      if (!filteredItems.length) return;
      activeIndex = (index + filteredItems.length) % filteredItems.length;
      const item = filteredItems[activeIndex];
      lbStyle.textContent = item.styleLabel;
      lbTitle.textContent = item.title;
      lbPlacement.textContent = item.placement;
      lbDesc.textContent = item.description;
      lbMedia.innerHTML = item.image
        ? `<img src="${rootPrefix}${item.image}" alt="${item.alt}">`
        : `<div class="placeholder-art" style="min-height: 20rem;">
             ${getPlaceholderSvg(item.placeholderIcon)}
             <strong>${item.title}</strong>
             <span>Drop real photo in assets/img/portfolio/${category}/</span>
           </div>`;
    }

    function openLightbox(index) {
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
    }

    galleryHost.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lightbox-index]");
      if (!btn) return;
      openLightbox(Number(btn.dataset.lightboxIndex));
    });

    lbClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    lightbox.querySelector("[data-lb-prev]").addEventListener("click", () => renderLightboxItem(activeIndex - 1));
    lightbox.querySelector("[data-lb-next]").addEventListener("click", () => renderLightboxItem(activeIndex + 1));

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
