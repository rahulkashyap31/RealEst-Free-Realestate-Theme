/**
 * RealEst — Interactive UI, WhatsApp Booking Engine, Carousel & Filters
 * Open-source static theme ready for GitHub Pages.
 */

(function () {
  "use strict";

  const CFG = window.REALEST_CONFIG;
  const DATA = window.REALEST_DATA;

  const state = {
    activeCategory: "all",
    activeCity: "all",
    searchKeyword: "",
    showAllRecent: false,
    featuredIndex: 0,
    heroSlideIndex: 0,
    cardPhotoIndex: {}
  };

  /* --------------------------------------------------------------------------
     WHATSAPP HELPER — Routes all forms & bookings directly to WhatsApp
     -------------------------------------------------------------------------- */
  function buildWhatsAppUrl(lines) {
    const cleanPhone = `${CFG.whatsapp.countryCode}${CFG.whatsapp.number}`.replace(/\D/g, "");
    const message = [CFG.whatsapp.greetingPrefix, "", ...lines].join("\n");
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }

  function sendToWhatsApp(lines, feedbackLabel) {
    const url = buildWhatsAppUrl(lines);
    const win = window.open(url, "_blank", "noopener,noreferrer");
    showToast(
      win
        ? `Opening WhatsApp to send ${feedbackLabel}...`
        : `Ready! Click here if WhatsApp didn't open.`,
      url
    );
  }

  let toastTimer = null;
  function showToast(message, linkUrl) {
    const toast = document.getElementById("toastBanner");
    if (!toast) return;
    toast.innerHTML = "";
    const textSpan = document.createElement("span");
    textSpan.textContent = message;
    toast.appendChild(textSpan);

    if (linkUrl) {
      const a = document.createElement("a");
      a.href = linkUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = " Open WhatsApp ↗";
      a.style.color = "#28A77C";
      a.style.fontWeight = "700";
      a.style.marginLeft = "8px";
      a.style.textDecoration = "underline";
      toast.appendChild(a);
    }

    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 6500);
  }

  /* --------------------------------------------------------------------------
     SHARED SVG ICONS
     -------------------------------------------------------------------------- */
  const ICONS = {
    area: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18L12 4 3 20z"/></svg>`,
    prev: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="15 18 9 12 15 6"/></svg>`,
    next: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="9 18 15 12 9 6"/></svg>`,
    calendar: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    tag: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`
  };

  /* --------------------------------------------------------------------------
     HERO SLIDESHOW
     -------------------------------------------------------------------------- */
  function initHeroSlideshow() {
    const container = document.getElementById("heroSlideshow");
    if (!container) return;

    container.innerHTML = DATA.heroSlides
      .map(
        (src, idx) =>
          `<div class="hero-slide ${idx === 0 ? "active" : ""}" style="background-image: url('${src}')"></div>`
      )
      .join("");

    const slides = container.querySelectorAll(".hero-slide");
    if (slides.length <= 1) return;

    setInterval(() => {
      slides[state.heroSlideIndex].classList.remove("active");
      state.heroSlideIndex = (state.heroSlideIndex + 1) % slides.length;
      slides[state.heroSlideIndex].classList.add("active");
    }, 5200);
  }

  /* --------------------------------------------------------------------------
     PARTNER LOGOS
     -------------------------------------------------------------------------- */
  function renderPartners() {
    const grid = document.getElementById("partnersGrid");
    if (!grid) return;

    const emblems = [
      `<svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 22l12-12 12 12"/><path d="M8 22v6h16v-6"/></svg>`,
      `<svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="6" width="22" height="20" rx="2"/><path d="M11 26V14h10v12"/></svg>`,
      `<svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="16 4 28 26 4 26"/><path d="M16 14v12"/></svg>`,
      `<svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="16" cy="16" r="11"/><path d="M10 18l6-6 6 6"/></svg>`,
      `<svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 15L16 5l11 10v12H5V15z"/><rect x="13" y="18" width="6" height="9"/></svg>`
    ];

    grid.innerHTML = DATA.partners
      .map(
        (p, i) => `
      <div class="partner-item">
        ${emblems[i % emblems.length]}
        <div class="partner-text-group">
          <span class="partner-name">${p.name}</span>
          <span class="partner-sub">${p.sub}</span>
        </div>
      </div>`
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     SEARCH YOUR LAND BY TYPE (5-COLUMN MOSAIC)
     -------------------------------------------------------------------------- */
  function renderMosaic() {
    const grid = document.getElementById("mosaicGrid");
    if (!grid) return;

    const cols = [1, 2, 3, 4, 5];
    grid.innerHTML = cols
      .map((colNum) => {
        const items = DATA.categories.filter((c) => c.col === colNum);
        const isTallCol = items.length === 1 && items[0].tall;
        return `
        <div class="mosaic-col ${isTallCol ? "mosaic-col-tall" : ""}">
          ${items
            .map(
              (item) => `
            <a href="#recent-properties" class="mosaic-card" data-category-jump="${item.filterKey}">
              <img src="${item.image}" alt="${item.title}" loading="lazy" />
              <div class="mosaic-overlay">
                <span class="mosaic-count">${item.count}</span>
                <h3 class="mosaic-title">${item.title}</h3>
              </div>
            </a>`
            )
            .join("")}
        </div>`;
      })
      .join("");

    grid.querySelectorAll("[data-category-jump]").forEach((card) => {
      card.addEventListener("click", (e) => {
        e.preventDefault();
        const filterKey = card.getAttribute("data-category-jump");
        applyFilterState({ category: filterKey, city: "all", keyword: "" });
        document.getElementById("recent-properties").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  /* --------------------------------------------------------------------------
     RECENTLY ADDED PROPERTIES GRID & FILTERING
     -------------------------------------------------------------------------- */
  function getFilteredRecentProperties() {
    return DATA.recentProperties.filter((prop) => {
      const catMatch = state.activeCategory === "all" || prop.category === state.activeCategory;
      const cityMatch = state.activeCity === "all" || prop.city.toLowerCase() === state.activeCity.toLowerCase();
      const kw = state.searchKeyword.trim().toLowerCase();
      const kwMatch =
        !kw ||
        prop.title.toLowerCase().includes(kw) ||
        prop.city.toLowerCase().includes(kw) ||
        prop.categoryLabel.toLowerCase().includes(kw) ||
        prop.description.toLowerCase().includes(kw);
      return catMatch && cityMatch && kwMatch;
    });
  }

  function renderRecentProperties() {
    const grid = document.getElementById("recentPropertiesGrid");
    const loadMoreBtn = document.getElementById("loadMoreBtn");
    const banner = document.getElementById("activeSearchBanner");
    const summaryText = document.getElementById("searchSummaryText");
    if (!grid) return;

    const filtered = getFilteredRecentProperties();
    const hasCustomSearch =
      state.activeCategory !== "all" || state.activeCity !== "all" || state.searchKeyword.trim() !== "";

    if (banner && summaryText) {
      if (hasCustomSearch) {
        const parts = [];
        if (state.searchKeyword.trim()) parts.push(`"${state.searchKeyword.trim()}"`);
        if (state.activeCategory !== "all") parts.push(`Category: ${state.activeCategory.replace("-", " ")}`);
        if (state.activeCity !== "all") parts.push(`City: ${state.activeCity}`);
        summaryText.textContent = `Showing ${filtered.length} matching properties (${parts.join(" · ")})`;
        banner.hidden = false;
      } else {
        banner.hidden = true;
      }
    }

    const visibleItems = state.showAllRecent ? filtered : filtered.slice(0, 4);

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No exact properties matched your filter</h3>
          <p>Tell us your target location, acreage, and budget — we will source off-market parcels for you on WhatsApp.</p>
          <button type="button" class="btn-emerald" id="emptyResetBtn">Show All Properties</button>
        </div>`;
      const resetBtn = document.getElementById("emptyResetBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => applyFilterState({ category: "all", city: "all", keyword: "" }));
      }
      if (loadMoreBtn) loadMoreBtn.style.display = "none";
      return;
    }

    grid.innerHTML = visibleItems.map((prop) => createPropertyCardHtml(prop, "recent")).join("");

    if (loadMoreBtn) {
      if (filtered.length <= 4) {
        loadMoreBtn.style.display = "none";
      } else {
        loadMoreBtn.style.display = "inline-block";
        loadMoreBtn.textContent = state.showAllRecent ? "Show Less" : "Load More";
      }
    }

    attachPropertyCardEvents(grid, visibleItems);
  }

  function createPropertyCardHtml(prop, variant) {
    const imgIdx = state.cardPhotoIndex[prop.id] || 0;
    const currentImg = prop.images[imgIdx % prop.images.length];
    const isFeatured = variant === "featured";

    return `
      <article class="${isFeatured ? "featured-card" : "property-card"}" data-prop-id="${prop.id}">
        <div class="${isFeatured ? "featured-media" : "property-media"}">
          <img src="${currentImg}" alt="${prop.title}" loading="lazy" />
          <div class="card-badges-left">
            ${prop.featured ? `<span class="badge badge-featured">FEATURED</span>` : ""}
          </div>
          <div class="card-badges-right">
            <span class="badge badge-status">${prop.status}</span>
            ${prop.badge ? `<span class="badge badge-new">${prop.badge}</span>` : ""}
          </div>
          ${
            prop.images.length > 1
              ? `
            <button type="button" class="gallery-arrow prev" data-gallery-dir="-1" data-prop-id="${prop.id}" aria-label="Previous image">${ICONS.prev}</button>
            <button type="button" class="gallery-arrow next" data-gallery-dir="1" data-prop-id="${prop.id}" aria-label="Next image">${ICONS.next}</button>
          `
              : ""
          }
        </div>
        <div class="${isFeatured ? "featured-body" : "property-body"}">
          <h3 class="${isFeatured ? "featured-title" : "property-title"}">${prop.title}</h3>
          <div class="${isFeatured ? "featured-price" : "property-price"}">${prop.price}</div>
          <div class="${isFeatured ? "featured-meta" : "property-footer-meta"}">
            <span class="area-metric">${ICONS.area} ${prop.acreage}</span>
            <span class="book-visit-chip">Book Visit &rarr;</span>
          </div>
        </div>
      </article>`;
  }

  function attachPropertyCardEvents(container, list) {
    container.querySelectorAll("[data-gallery-dir]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const propId = btn.getAttribute("data-prop-id");
        const dir = Number(btn.getAttribute("data-gallery-dir"));
        const prop = list.find((p) => p.id === propId);
        if (!prop) return;
        const curr = state.cardPhotoIndex[propId] || 0;
        const next = (curr + dir + prop.images.length) % prop.images.length;
        state.cardPhotoIndex[propId] = next;
        const cardImg = btn.closest("article").querySelector("img");
        if (cardImg) cardImg.src = prop.images[next];
      });
    });

    container.querySelectorAll("article[data-prop-id]").forEach((card) => {
      card.addEventListener("click", () => {
        const propId = card.getAttribute("data-prop-id");
        const prop =
          DATA.recentProperties.find((p) => p.id === propId) ||
          DATA.featuredProperties.find((p) => p.id === propId);
        if (prop) openPropertyModal(prop);
      });
    });
  }

  function applyFilterState({ category, city, keyword }) {
    if (category !== undefined) state.activeCategory = category;
    if (city !== undefined) state.activeCity = city;
    if (keyword !== undefined) state.searchKeyword = keyword;
    state.showAllRecent = false;

    document.querySelectorAll("#filterTabs .filter-tab").forEach((tab) => {
      const isMatch = tab.getAttribute("data-filter") === state.activeCategory;
      tab.classList.toggle("active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
    });

    const typeSelect = document.getElementById("searchType");
    const citySelect = document.getElementById("searchCity");
    const kwInput = document.getElementById("searchKeyword");
    if (typeSelect) typeSelect.value = state.activeCategory;
    if (citySelect) citySelect.value = state.activeCity;
    if (kwInput) kwInput.value = state.searchKeyword;

    renderRecentProperties();
  }

  /* --------------------------------------------------------------------------
     FEATURED PROPERTIES CAROUSEL
     -------------------------------------------------------------------------- */
  function renderFeaturedCarousel() {
    const track = document.getElementById("featuredTrack");
    if (!track) return;

    track.innerHTML = DATA.featuredProperties
      .map((prop) => createPropertyCardHtml(prop, "featured"))
      .join("");

    attachPropertyCardEvents(track, DATA.featuredProperties);
    updateCarouselTransform();
  }

  function getVisibleFeaturedCount() {
    if (window.innerWidth <= 767) return 1;
    if (window.innerWidth <= 1200) return 3;
    return 5;
  }

  function updateCarouselTransform() {
    const track = document.getElementById("featuredTrack");
    if (!track) return;
    const cards = track.querySelectorAll(".featured-card");
    if (!cards.length) return;

    const visibleCount = getVisibleFeaturedCount();
    const maxIndex = Math.max(0, cards.length - visibleCount);
    if (state.featuredIndex > maxIndex) state.featuredIndex = maxIndex;
    if (state.featuredIndex < 0) state.featuredIndex = 0;

    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = 18;
    const offset = state.featuredIndex * (cardWidth + gap);
    track.style.transform = `translateX(-${offset}px)`;
  }

  /* --------------------------------------------------------------------------
     TESTIMONIALS & GUIDES
     -------------------------------------------------------------------------- */
  function renderTestimonials() {
    const grid = document.getElementById("testimonialsGrid");
    if (!grid) return;

    grid.innerHTML = DATA.testimonials
      .map(
        (t) => `
      <article class="testimonial-card">
        <div class="quote-glyph">&ldquo;</div>
        <p class="testimonial-text">${t.quote}</p>
        <div class="testimonial-author">
          <div class="author-avatar" style="background-color: ${t.color}">${t.initials}</div>
          <div>
            <div class="author-name">${t.name}</div>
            <div class="author-role">${t.role}</div>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  function renderGuides() {
    const grid = document.getElementById("guidesGrid");
    if (!grid) return;

    grid.innerHTML = DATA.guides
      .map(
        (g) => `
      <article class="guide-card" data-guide-id="${g.id}">
        <div class="guide-thumb">
          <img src="${g.image}" alt="${g.title}" loading="lazy" />
        </div>
        <div class="guide-content">
          <div class="guide-meta">
            <span class="guide-meta-item">${ICONS.calendar} ${g.date}</span>
            <span class="guide-meta-item guide-category">${ICONS.tag} ${g.category}</span>
          </div>
          <h3 class="guide-title">${g.title}</h3>
          <p class="guide-excerpt">${g.excerpt}</p>
          <button type="button" class="guide-read-more">Continue reading</button>
        </div>
      </article>`
      )
      .join("");

    grid.querySelectorAll(".guide-card").forEach((card) => {
      card.addEventListener("click", () => {
        const id = card.getAttribute("data-guide-id");
        const guide = DATA.guides.find((item) => item.id === id);
        if (guide) openGuideModal(guide);
      });
    });
  }

  /* --------------------------------------------------------------------------
     MODALS MANAGEMENT
     -------------------------------------------------------------------------- */
  function openModal(id) {
    closeAllModals();
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeAllModals() {
    document.querySelectorAll(".modal-backdrop").forEach((m) => {
      m.hidden = true;
    });
    document.body.style.overflow = "";
  }

  function openPropertyModal(prop) {
    document.getElementById("modalPropCategory").textContent = `${prop.categoryLabel} · ${prop.city}`;
    document.getElementById("propertyModalTitle").textContent = prop.title;
    document.getElementById("modalPropPrice").textContent = prop.price;
    document.getElementById("modalPropMeta").textContent = `${prop.acreage} · ID: ${prop.id}`;
    document.getElementById("modalPropDesc").textContent = prop.description;

    document.getElementById("bookingPropId").value = prop.id;
    document.getElementById("bookingPropTitle").value = prop.title;
    document.getElementById("bookingPropPrice").value = prop.price;

    const mainImg = document.getElementById("modalPropImage");
    mainImg.src = prop.images[0];
    mainImg.alt = prop.title;

    const badgesWrap = document.getElementById("modalPropBadges");
    badgesWrap.innerHTML = `
      ${prop.featured ? `<span class="badge badge-featured">FEATURED</span>` : ""}
      <span class="badge badge-status">${prop.status}</span>
      ${prop.badge ? `<span class="badge badge-new">${prop.badge}</span>` : ""}
    `;

    const thumbsWrap = document.getElementById("modalPropThumbs");
    thumbsWrap.innerHTML = prop.images
      .map(
        (src, i) => `
      <button type="button" class="modal-thumb-btn ${i === 0 ? "active" : ""}" data-thumb-src="${src}">
        <img src="${src}" alt="Preview ${i + 1}" />
      </button>`
      )
      .join("");

    thumbsWrap.querySelectorAll(".modal-thumb-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        thumbsWrap.querySelectorAll(".modal-thumb-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        mainImg.src = btn.getAttribute("data-thumb-src");
      });
    });

    openModal("propertyModal");
  }

  function openGuideModal(guide) {
    document.getElementById("guideModalImage").src = guide.image;
    document.getElementById("guideModalMeta").textContent = `${guide.date} · ${guide.category} · ${guide.readTime}`;
    document.getElementById("guideModalTitle").textContent = guide.title;
    document.getElementById("guideModalBody").textContent = guide.content;

    const askBtn = document.getElementById("guideAskBtn");
    askBtn.onclick = () => {
      sendToWhatsApp(
        [
          `*Guide Inquiry:* ${guide.title}`,
          `*Category:* ${guide.category}`,
          `I would like advice from a land specialist regarding this topic.`
        ],
        "guide question"
      );
    };

    openModal("guideModal");
  }

  /* --------------------------------------------------------------------------
     FORM SUBMISSIONS -> WHATSAPP
     -------------------------------------------------------------------------- */
  function bindFormsAndEvents() {
    // Hero Search Bar
    const heroForm = document.getElementById("heroSearchForm");
    if (heroForm) {
      heroForm.addEventListener("submit", (e) => {
        e.preventDefault();
        applyFilterState({
          keyword: document.getElementById("searchKeyword").value,
          category: document.getElementById("searchType").value,
          city: document.getElementById("searchCity").value
        });
        document.getElementById("recent-properties").scrollIntoView({ behavior: "smooth" });
      });
    }

    // Filter Tabs
    document.querySelectorAll("#filterTabs .filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        applyFilterState({ category: tab.getAttribute("data-filter") });
      });
    });

    // Reset search
    const resetBtn = document.getElementById("resetSearchBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        applyFilterState({ category: "all", city: "all", keyword: "" });
      });
    }

    // Load More button
    const loadMoreBtn = document.getElementById("loadMoreBtn");
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", () => {
        state.showAllRecent = !state.showAllRecent;
        renderRecentProperties();
      });
    }

    // Featured Carousel Next/Prev
    const prevBtn = document.getElementById("featuredPrevBtn");
    const nextBtn = document.getElementById("featuredNextBtn");
    if (prevBtn && nextBtn) {
      prevBtn.addEventListener("click", () => {
        state.featuredIndex -= 1;
        updateCarouselTransform();
      });
      nextBtn.addEventListener("click", () => {
        const visible = getVisibleFeaturedCount();
        const maxIdx = Math.max(0, DATA.featuredProperties.length - visible);
        state.featuredIndex = state.featuredIndex >= maxIdx ? 0 : state.featuredIndex + 1;
        updateCarouselTransform();
      });
      window.addEventListener("resize", updateCarouselTransform);
    }

    // Property Site Visit Booking -> WhatsApp
    const propForm = document.getElementById("propertyBookingForm");
    if (propForm) {
      propForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const lines = [
          `*New Property Booking / Inquiry*`,
          `*Property:* ${document.getElementById("bookingPropTitle").value} (${document.getElementById("bookingPropId").value})`,
          `*Listed Price:* ${document.getElementById("bookingPropPrice").value}`,
          `*Inquiry Type:* ${document.getElementById("bookingType").value}`,
          `*Preferred Date:* ${document.getElementById("bookingDate").value || "Flexible"}`,
          `*Client Name:* ${document.getElementById("bookingName").value}`,
          `*Client Phone:* ${document.getElementById("bookingPhone").value}`,
          `*Notes:* ${document.getElementById("bookingNotes").value || "None"}`
        ];
        closeAllModals();
        sendToWhatsApp(lines, "property booking");
        propForm.reset();
      });
    }

    // Create a Listing -> WhatsApp
    const listForm = document.getElementById("createListingForm");
    if (listForm) {
      listForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const lines = [
          `*New Property Listing Submission*`,
          `*Title:* ${document.getElementById("listTitle").value}`,
          `*Category:* ${document.getElementById("listCategory").value}`,
          `*City / Location:* ${document.getElementById("listCity").value}`,
          `*Asking Price:* ${document.getElementById("listPrice").value}`,
          `*Area / Acreage:* ${document.getElementById("listArea").value}`,
          `*Owner / Agent:* ${document.getElementById("listOwnerName").value}`,
          `*Contact Phone:* ${document.getElementById("listOwnerPhone").value}`,
          `*Highlights:* ${document.getElementById("listDesc").value || "Not provided"}`
        ];
        closeAllModals();
        sendToWhatsApp(lines, "property listing");
        listForm.reset();
      });
    }

    // General Consultation -> WhatsApp
    const contactForm = document.getElementById("generalContactForm");
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const lines = [
          `*General Consultation / Tour Request*`,
          `*Interest:* ${document.getElementById("contactInterest").value}`,
          `*Name:* ${document.getElementById("contactName").value}`,
          `*Phone:* ${document.getElementById("contactPhone").value}`,
          `*Budget:* ${document.getElementById("contactBudget").value || "Flexible"}`,
          `*Message:* ${document.getElementById("contactMessage").value}`
        ];
        closeAllModals();
        sendToWhatsApp(lines, "consultation request");
        contactForm.reset();
      });
    }

    // Footer Newsletter / WhatsApp Alerts -> WhatsApp
    const newsForm = document.getElementById("newsletterForm");
    if (newsForm) {
      newsForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = document.getElementById("newsletterInput").value.trim();
        if (!val) return;
        sendToWhatsApp(
          [
            `*Property Alerts Subscription*`,
            `*Subscriber Contact:* ${val}`,
            `Please add me to weekly land & farm property alerts.`
          ],
          "alert subscription"
        );
        newsForm.reset();
      });
    }

    // Developer Contact Popup Form -> WhatsApp
    const devForm = document.getElementById("developerInquiryForm");
    if (devForm) {
      devForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const visitor = document.getElementById("devVisitorName").value.trim();
        const project = document.getElementById("devProjectType").value.trim() || "Custom Website";
        closeAllModals();
        sendToWhatsApp(
          [
            `*Website Development Inquiry*`,
            `*From:* ${visitor}`,
            `*Project Type:* ${project}`,
            `Hi Rahul Kashyap, I saw your open-source RealEst theme and wish to develop a website.`
          ],
          "website inquiry"
        );
        devForm.reset();
      });
    }

    // Nav & Footer filter shortcuts
    document.querySelectorAll("[data-filter-link]").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        applyFilterState({ category: link.getAttribute("data-filter-link"), city: "all", keyword: "" });
        document.getElementById("recent-properties").scrollIntoView({ behavior: "smooth" });
      });
    });

    document.querySelectorAll("[data-city-link]").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        applyFilterState({ city: link.getAttribute("data-city-link"), category: "all", keyword: "" });
        document.getElementById("recent-properties").scrollIntoView({ behavior: "smooth" });
      });
    });

    // Modal triggers & closers
    document.querySelectorAll("[data-open-modal]").forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        e.preventDefault();
        const key = trigger.getAttribute("data-open-modal");
        const map = {
          listing: "listingModal",
          contact: "contactModal",
          developer: "developerModal"
        };
        if (map[key]) openModal(map[key]);
      });
    });

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const backdrop = btn.closest(".modal-backdrop");
        if (backdrop && backdrop.id === "developerModal") {
          sessionStorage.setItem("realest_dev_popup_seen", "1");
        }
        closeAllModals();
      });
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
          if (backdrop.id === "developerModal") {
            sessionStorage.setItem("realest_dev_popup_seen", "1");
          }
          closeAllModals();
        }
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        sessionStorage.setItem("realest_dev_popup_seen", "1");
        closeAllModals();
      }
    });

    // Mobile drawer toggle
    const mobileBtn = document.getElementById("mobileMenuToggle");
    const mobileDrawer = document.getElementById("mobileDrawer");
    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener("click", () => {
        const isOpen = !mobileDrawer.hidden;
        mobileDrawer.hidden = isOpen;
        mobileBtn.setAttribute("aria-expanded", String(!isOpen));
      });
      mobileDrawer.querySelectorAll("a, button").forEach((el) => {
        el.addEventListener("click", () => {
          mobileDrawer.hidden = true;
          mobileBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Back to top visibility
    const topBtn = document.getElementById("backToTopBtn");
    if (topBtn) {
      window.addEventListener("scroll", () => {
        topBtn.classList.toggle("visible", window.scrollY > 360);
      });
    }
  }

  /* --------------------------------------------------------------------------
     AUTO-SHOW DEVELOPER CONTACT POPUP (Once per session, reopenable anytime)
     -------------------------------------------------------------------------- */
  function scheduleDeveloperPopup() {
    if (sessionStorage.getItem("realest_dev_popup_seen")) return;
    setTimeout(() => {
      const anyOpen = Array.from(document.querySelectorAll(".modal-backdrop")).some((m) => !m.hidden);
      if (!anyOpen && !sessionStorage.getItem("realest_dev_popup_seen")) {
        sessionStorage.setItem("realest_dev_popup_seen", "1");
        openModal("developerModal");
      }
    }, CFG.developer.popupDelayMs || 3800);
  }

  /* --------------------------------------------------------------------------
     CONFIG BINDINGS (Allows 1-file customization for open-source users)
     -------------------------------------------------------------------------- */
  function applyConfigBindings() {
    document.querySelectorAll("[data-brand-name]").forEach((el) => {
      el.textContent = CFG.brand.name;
    });
    document.querySelectorAll("[data-config-phone]").forEach((el) => {
      el.textContent = CFG.whatsapp.displayNumber || CFG.contact.phone;
    });
    const devTitle = document.getElementById("developerModalTitle");
    if (devTitle && CFG.developer.popupHeadline) {
      devTitle.textContent = CFG.developer.popupHeadline;
    }
  }

  /* --------------------------------------------------------------------------
     INIT
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    applyConfigBindings();
    initHeroSlideshow();
    renderPartners();
    renderMosaic();
    renderRecentProperties();
    renderFeaturedCarousel();
    renderTestimonials();
    renderGuides();
    bindFormsAndEvents();
    scheduleDeveloperPopup();
  });
})();
