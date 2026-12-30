/**
 * Trail & Rep — Homepage Dynamic Renderer
 * Loads data/articles.json and powers featured reviews, category filtering, and search.
 * Pure Vanilla ES6 · Zero external dependencies · GitHub Pages compatible
 */

(function () {
  "use strict";

  const ICON_SVGS = {
    powerstation: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="14" y="20" width="36" height="28" rx="5"/><path d="M34 26 L28 36h6l-3 8 9-11h-6l3-7z"/></svg>`,
    chair: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12v22M20 34h24l4 16M20 34l-4 16M24 22h20M28 50l8-16"/></svg>`,
    bottle: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M27 10h10v6l4 6v30a4 4 0 0 1-4 4H27a4 4 0 0 1-4-4V22l4-6z"/><path d="M23 34h18"/></svg>`,
    headlamp: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 30a18 14 0 0 1 36 0"/><rect x="25" y="28" width="14" height="12" rx="3"/><path d="M32 46v4M24 44l-2 4M40 44l2 4"/></svg>`,
    cooler: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="12" y="22" width="40" height="28" rx="4"/><path d="M12 32h40M26 22v-4a6 6 0 0 1 12 0v4"/></svg>`,
    dumbbell: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 32h20M16 24v16M22 20v24M42 20v24M48 24v16"/></svg>`,
    massagegun: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 16h26a6 6 0 0 1 6 6v4H30l-3 22a4 4 0 0 1-8-1l3-21h-4z"/><circle cx="52" cy="24" r="4"/></svg>`,
    walkingpad: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 46h44M14 46a6 6 0 0 1 12 0M38 46a6 6 0 0 1 12 0M20 40h24"/></svg>`,
    pullupbar: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 18h44M16 18v10M48 18v10M16 28h32"/></svg>`,
    yogamat: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="24" cy="32" rx="9" ry="16"/><path d="M24 16h24a6 6 0 0 1 0 12H33M48 40v8H24"/></svg>`,
    sleepingpad: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 44h48M10 44v-6a6 6 0 0 1 6-6h32a6 6 0 0 1 6 6v6"/><path d="M18 32v12M28 32v12M38 32v12M48 32v12"/><circle cx="18" cy="24" r="5"/></svg>`,
    campshower: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M32 10v10M22 28a10 8 0 0 1 20 0z"/><path d="M24 36l-2 5M32 37v6M40 36l2 5M26 48l-1 4M38 48l1 4"/></svg>`,
    foamroller: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="20" cy="32" rx="8" ry="16"/><path d="M20 16h24a8 16 0 0 1 0 32H20M28 24h14M28 40h14"/></svg>`,
    bands: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 14c10 10 18 26 28 36M46 14C36 24 28 40 18 50"/><path d="M14 10h8M42 10h8M14 54h8M42 54h8"/></svg>`,
    trekkingpoles: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 8v40M42 8v40M16 8h12M36 8h12M22 48l-4 8M42 48l4 8"/><circle cx="22" cy="30" r="3"/><circle cx="42" cy="30" r="3"/></svg>`,
    mosquito: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="32" cy="36" r="10"/><path d="M32 26V14M24 20l-8-8M40 20l8-8M22 36H10M54 36H42M25 44l-7 10M39 44l7 10"/><circle cx="28" cy="34" r="1.5"/><circle cx="36" cy="34" r="1.5"/></svg>`,
    heatingpad: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="12" y="18" width="40" height="30" rx="6"/><path d="M24 40c-3-4 3-6 0-10M34 40c-3-4 3-6 0-10M44 40c-3-4 3-6 0-10M52 33h6"/></svg>`,
    default: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 48 L26 18 L36 32 L42 24 L56 48 Z"/></svg>`,
  };

  const ARROW_SVG = `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>`;

  const state = {
    articles: [],
    activeCategory: "All",
    searchQuery: ""
  };

  const els = {
    featuredGrid: document.getElementById("featured-grid"),
    articlesGrid: document.getElementById("articles-grid"),
    resultsMeta: document.getElementById("results-meta"),
    searchInput: document.getElementById("article-search"),
    filterButtons: document.querySelectorAll("[data-filter]"),
    navFilterLinks: document.querySelectorAll("[data-nav-filter]"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    siteNav: document.getElementById("site-nav"),
    yearSpan: document.getElementById("current-year")
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(isoDate) {
    if (!isoDate) return "";
    const parsed = new Date(isoDate + "T00:00:00");
    if (Number.isNaN(parsed.getTime())) return isoDate;
    return parsed.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  function getCategoryClass(category) {
    return category === "Home Gym & Recovery" ? "pet" : "tech";
  }

  function getIconSvg(iconKey) {
    return ICON_SVGS[iconKey] || ICON_SVGS.default;
  }

  function getCardImage(item) {
    const slug = (item.url || "").split("/").pop().replace(/\.html$/, "");
    if (!/^[a-z0-9-]+$/.test(slug)) return "";
    return `<img class="card-art-img" src="images/pins/${slug}.svg" alt="${escapeHtml(item.title)}" loading="lazy" onerror="this.remove()">`;
  }

  function renderFeatured() {
    if (!els.featuredGrid) return;
    const featured = state.articles.filter((item) => item.featured).slice(0, 3);
    if (!featured.length) {
      els.featuredGrid.innerHTML = "";
      return;
    }

    const [lead, ...secondary] = featured;
    const leadCat = getCategoryClass(lead.category);

    const leadHtml = `
      <a class="featured-card featured-lead" href="${escapeHtml(lead.url)}">
        <div class="card-art card-art--${leadCat}">
          <span class="card-art-label">Editor's Pick</span>
          ${getCardImage(lead)}
          ${getIconSvg(lead.icon)}
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span class="cat-tag cat-tag--${leadCat}">${escapeHtml(lead.category)}</span>
            <span>${escapeHtml(formatDate(lead.date))}${lead.readTime ? " · " + escapeHtml(lead.readTime) : ""}</span>
          </div>
          <h3>${escapeHtml(lead.title)}</h3>
          <p class="card-summary">${escapeHtml(lead.summary)}</p>
          <span class="card-footer-link">Read full buying guide ${ARROW_SVG}</span>
        </div>
      </a>
    `;

    const secondaryHtml = secondary
      .map((item) => {
        const catClass = getCategoryClass(item.category);
        return `
          <a class="featured-card featured-sub" href="${escapeHtml(item.url)}">
            <div class="card-art card-art--${catClass}">
              <span class="card-art-label">Featured</span>
              ${getCardImage(item)}
              ${getIconSvg(item.icon)}
            </div>
            <div class="card-body">
              <div class="card-meta">
                <span class="cat-tag cat-tag--${catClass}">${escapeHtml(item.category)}</span>
                <span>${escapeHtml(formatDate(item.date))}</span>
              </div>
              <h3>${escapeHtml(item.title)}</h3>
              <p class="card-summary">${escapeHtml(item.summary)}</p>
              <span class="card-footer-link">Read review ${ARROW_SVG}</span>
            </div>
          </a>
        `;
      })
      .join("");

    els.featuredGrid.innerHTML = `
      ${leadHtml}
      <div class="featured-secondary-stack">${secondaryHtml}</div>
    `;
  }

  function getFilteredArticles() {
    const query = state.searchQuery.trim().toLowerCase();
    return state.articles.filter((article) => {
      const matchesCat =
        state.activeCategory === "All" || article.category === state.activeCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      const haystack = `${article.title} ${article.summary} ${article.category}`.toLowerCase();
      return haystack.includes(query);
    });
  }

  function renderGrid() {
    if (!els.articlesGrid) return;
    const filtered = getFilteredArticles();

    if (els.resultsMeta) {
      const catLabel =
        state.activeCategory === "All" ? "all categories" : state.activeCategory;
      const queryPart = state.searchQuery.trim()
        ? ` matching "${state.searchQuery.trim()}"`
        : "";
      els.resultsMeta.textContent = `Showing ${filtered.length} ${
        filtered.length === 1 ? "review" : "reviews"
      } in ${catLabel}${queryPart}.`;
    }

    if (!filtered.length) {
      els.articlesGrid.innerHTML = `
        <div class="empty-state">
          <h3>No matching reviews found</h3>
          <p>Try clearing your search keyword or switching to <strong>All Reviews</strong>.</p>
          <button type="button" class="btn-secondary" id="reset-filters-btn">Show all reviews</button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.activeCategory = "All";
          state.searchQuery = "";
          if (els.searchInput) els.searchInput.value = "";
          syncActiveButtons();
          renderGrid();
        });
      }
      return;
    }

    els.articlesGrid.innerHTML = filtered
      .map((item) => {
        const catClass = getCategoryClass(item.category);
        return `
          <a class="article-card" href="${escapeHtml(item.url)}">
            <div class="card-art card-art--${catClass}">
              <span class="card-art-label">${escapeHtml(item.category)}</span>
              ${getCardImage(item)}
              ${getIconSvg(item.icon)}
            </div>
            <div class="card-body">
              <div class="card-meta">
                <span class="cat-tag cat-tag--${catClass}">${escapeHtml(item.category)}</span>
                <span>${escapeHtml(formatDate(item.date))}</span>
              </div>
              <h3>${escapeHtml(item.title)}</h3>
              <p class="card-summary">${escapeHtml(item.summary)}</p>
              <span class="card-footer-link">Read full review ${ARROW_SVG}</span>
            </div>
          </a>
        `;
      })
      .join("");
  }

  function syncActiveButtons() {
    els.filterButtons.forEach((btn) => {
      const active = btn.getAttribute("data-filter") === state.activeCategory;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    els.navFilterLinks.forEach((link) => {
      const active = link.getAttribute("data-nav-filter") === state.activeCategory;
      link.classList.toggle("active", active);
    });
  }

  function setCategory(category, shouldScroll) {
    state.activeCategory = category;
    syncActiveButtons();
    renderGrid();
    if (shouldScroll) {
      const catalog = document.getElementById("reviews-catalog");
      if (catalog) catalog.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function bindEvents() {
    els.filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setCategory(btn.getAttribute("data-filter") || "All", false);
      });
    });

    els.navFilterLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        const targetCat = link.getAttribute("data-nav-filter");
        if (targetCat && els.articlesGrid) {
          event.preventDefault();
          setCategory(targetCat, true);
          if (els.siteNav) els.siteNav.classList.remove("open");
          if (els.mobileMenuBtn) els.mobileMenuBtn.setAttribute("aria-expanded", "false");
        }
      });
    });

    if (els.searchInput) {
      els.searchInput.addEventListener("input", (event) => {
        state.searchQuery = event.target.value;
        renderGrid();
      });
    }

    if (els.mobileMenuBtn && els.siteNav) {
      els.mobileMenuBtn.addEventListener("click", () => {
        const isOpen = els.siteNav.classList.toggle("open");
        els.mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }
  }

  function applyUrlCategoryParam() {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (cat === "Tech & Gadgets" || cat === "Pet Gear") {
      state.activeCategory = cat;
      syncActiveButtons();
      return true;
    }
    return false;
  }

  async function init() {
    if (els.yearSpan) {
      els.yearSpan.textContent = String(new Date().getFullYear());
    }
    bindEvents();
    const hasParam = applyUrlCategoryParam();

    try {
      const response = await fetch("data/articles.json", { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error("articles.json must contain a JSON array");
      }
      state.articles = data.slice().sort((a, b) => (b.date || "").localeCompare(a.date || ""));
      renderFeatured();
      renderGrid();
      if (hasParam) {
        const catalog = document.getElementById("reviews-catalog");
        if (catalog) catalog.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } catch (error) {
      if (els.articlesGrid) {
        els.articlesGrid.innerHTML = `
          <div class="empty-state">
            <h3>Unable to load reviews</h3>
            <p>Please serve this site over HTTP (for example via GitHub Pages or <code>python3 -m http.server</code>) so <code>data/articles.json</code> can load properly.</p>
          </div>
        `;
      }
      console.error("Failed to load data/articles.json:", error);
    }
  }

  init();
})();
