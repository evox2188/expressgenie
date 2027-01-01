/**
 * Express Genie Logistics (USA) — Interactive UI Controller
 */
(function () {
  const DATA = window.EG_DATA;
  if (!DATA) return;

  // DOM references
  const alertBar = document.getElementById('sitewideAlert');
  const closeAlertBtn = document.getElementById('closeAlertBtn');
  const siteHeader = document.getElementById('siteHeader');
  const navTriggers = document.querySelectorAll('.nav-trigger');
  const megaMenuPanel = document.getElementById('megaMenuPanel');
  const megaMenuGrid = document.getElementById('megaMenuGrid');
  const searchToggleBtn = document.getElementById('searchToggleBtn');
  const headerSearchPanel = document.getElementById('headerSearchPanel');
  const siteSearchInput = document.getElementById('siteSearchInput');
  const searchCloseBtn = document.getElementById('searchCloseBtn');
  const searchResults = document.getElementById('searchResults');
  const langToggle = document.getElementById('langToggle');

  // Mobile drawer
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileDrawerBackdrop = document.getElementById('mobileDrawerBackdrop');
  const mobileDrawerClose = document.getElementById('mobileDrawerClose');

  // Hero slideshow
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroDots = document.querySelectorAll('.hero-dot');
  const heroCaption = document.getElementById('heroCaption');
  const heroPauseBtn = document.getElementById('heroPauseBtn');

  // Tracking & scroll
  const trackForm = document.getElementById('trackForm');
  const trackingInput = document.getElementById('trackingInput');
  const scrollDownBtn = document.getElementById('scrollDownBtn');

  // Vault Services page elements (present on vault-services.html)
  const vaultTrackForm = document.getElementById('vaultTrackForm');
  const vaultTrackingInput = document.getElementById('vaultTrackingInput');
  const vaultResultSection = document.getElementById('vaultResultSection');
  const vaultResultContainer = document.getElementById('vaultResultContainer');

  // Expandable sections
  const seeMoreNewsBtn = document.getElementById('seeMoreNewsBtn');
  const extraNewsGrid = document.getElementById('extraNewsGrid');
  const seeMoreResourcesBtn = document.getElementById('seeMoreResourcesBtn');
  const extraResourcesGrid = document.getElementById('extraResourcesGrid');

  // Modal
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalBody = document.getElementById('modalBody');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  // Chat
  const chatFab = document.getElementById('chatFab');
  const chatDrawer = document.getElementById('chatDrawer');
  const chatCloseBtn = document.getElementById('chatCloseBtn');
  const chatMessages = document.getElementById('chatMessages');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');

  // Toast
  const toastBanner = document.getElementById('toastBanner');
  let toastTimer = null;

  /* --------------------------------------------------------------------------
     Utility: Toast Notification
     -------------------------------------------------------------------------- */
  function showToast(message) {
    toastBanner.textContent = message;
    toastBanner.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastBanner.hidden = true;
    }, 3400);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* --------------------------------------------------------------------------
     1. Sitewide Alert Bar & Sticky Condensed Header
     -------------------------------------------------------------------------- */
  closeAlertBtn.addEventListener('click', () => {
    alertBar.classList.add('is-dismissed');
    document.body.classList.add('alert-dismissed');
  });

  function updateStickyHeader() {
    if (window.scrollY > 90) {
      siteHeader.classList.add('is-sticky');
    } else {
      siteHeader.classList.remove('is-sticky');
    }
  }
  window.addEventListener('scroll', updateStickyHeader, { passive: true });
  updateStickyHeader();

  /* --------------------------------------------------------------------------
     2. Mega-Menus & Inline Search
     -------------------------------------------------------------------------- */
  let activeMenuKey = null;

  function closeHeaderPanels() {
    activeMenuKey = null;
    megaMenuPanel.hidden = true;
    navTriggers.forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
    headerSearchPanel.hidden = true;
    searchToggleBtn.setAttribute('aria-expanded', 'false');
  }

  function openMegaMenu(key) {
    const columns = DATA.megaMenus[key];
    if (!columns) return;

    if (activeMenuKey === key && !megaMenuPanel.hidden) {
      closeHeaderPanels();
      return;
    }

    closeHeaderPanels();
    activeMenuKey = key;

    megaMenuGrid.innerHTML = columns
      .map(
        (col) => `
      <div class="mega-col">
        <h4>${escapeHtml(col.heading)}</h4>
        <ul>
          ${col.links
            .map(
              (link) =>
                `<li><button type="button" data-action="${escapeHtml(link.action)}">${escapeHtml(link.label)}</button></li>`
            )
            .join('')}
        </ul>
      </div>`
      )
      .join('');

    megaMenuPanel.hidden = false;
    navTriggers.forEach((btn) => {
      btn.setAttribute('aria-expanded', btn.dataset.menu === key ? 'true' : 'false');
    });
  }

  navTriggers.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openMegaMenu(btn.dataset.menu);
    });
  });

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const matches = q
      ? DATA.searchIndex.filter(
          (item) =>
            item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)
        )
      : DATA.searchIndex.slice(0, 6);

    if (!matches.length) {
      searchResults.innerHTML = `<p style="grid-column:1/-1;margin:6px 0;color:#6e787c;font-size:0.9rem;">No results found for &ldquo;${escapeHtml(query)}&rdquo;. Try &ldquo;tracking&rdquo;, &ldquo;rates&rdquo;, &ldquo;freight&rdquo;, or &ldquo;locations&rdquo;.</p>`;
      return;
    }

    searchResults.innerHTML = matches
      .slice(0, 6)
      .map(
        (item) => `
      <button type="button" class="search-result-item" data-action="${escapeHtml(item.action)}">
        <span class="search-result-title">${escapeHtml(item.title)}</span>
        <span class="search-result-sub">${escapeHtml(item.subtitle)}</span>
      </button>`
      )
      .join('');
  }

  searchToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = !headerSearchPanel.hidden;
    closeHeaderPanels();
    if (!isOpen) {
      headerSearchPanel.hidden = false;
      searchToggleBtn.setAttribute('aria-expanded', 'true');
      renderSearchResults(siteSearchInput.value);
      setTimeout(() => siteSearchInput.focus(), 40);
    }
  });

  searchCloseBtn.addEventListener('click', closeHeaderPanels);
  siteSearchInput.addEventListener('input', () => renderSearchResults(siteSearchInput.value));

  document.addEventListener('click', (e) => {
    if (!siteHeader.contains(e.target)) {
      closeHeaderPanels();
    }
  });

  langToggle.addEventListener('click', () => {
    const isEs = langToggle.textContent.trim() === 'ES';
    langToggle.textContent = isEs ? 'EN' : 'ES';
    showToast(
      isEs
        ? 'Express Genie USA — Soporte en Español disponible 24/7: 765-271-4273 | info@express-genie.com.'
        : 'Switched back to English (United States).'
    );
  });

  // Mobile Drawer
  function toggleMobileDrawer(open) {
    mobileDrawer.hidden = !open;
    mobileMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  mobileMenuBtn.addEventListener('click', () => toggleMobileDrawer(true));
  mobileDrawerBackdrop.addEventListener('click', () => toggleMobileDrawer(false));
  mobileDrawerClose.addEventListener('click', () => toggleMobileDrawer(false));

  /* --------------------------------------------------------------------------
     3. Hero Slideshow (Homepage)
     -------------------------------------------------------------------------- */
  if (heroSlides.length) {
    let currentSlide = 0;
    let heroPaused = false;
    let heroInterval = null;

    function goToSlide(index) {
      currentSlide = (index + heroSlides.length) % heroSlides.length;
      heroSlides.forEach((slide, i) => slide.classList.toggle('is-active', i === currentSlide));
      heroDots.forEach((dot, i) => dot.classList.toggle('is-active', i === currentSlide));
      if (heroCaption && DATA.heroSlides[currentSlide]) {
        heroCaption.textContent = DATA.heroSlides[currentSlide].caption;
      }
    }

    function startHeroTimer() {
      clearInterval(heroInterval);
      heroInterval = setInterval(() => {
        if (!heroPaused) goToSlide(currentSlide + 1);
      }, 6500);
    }

    heroDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        goToSlide(Number(dot.dataset.slide));
        startHeroTimer();
      });
    });

    if (heroPauseBtn) {
      heroPauseBtn.addEventListener('click', () => {
        heroPaused = !heroPaused;
        heroPauseBtn.setAttribute('aria-label', heroPaused ? 'Resume hero slideshow' : 'Pause hero slideshow');
        heroPauseBtn.innerHTML = heroPaused
          ? '<svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor"><path d="M2.5 1.5L10.5 6L2.5 10.5V1.5Z"/></svg>'
          : '<svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor"><rect x="2" y="1.5" width="3" height="9" rx="0.5"/><rect x="7" y="1.5" width="3" height="9" rx="0.5"/></svg>';
      });
    }

    startHeroTimer();
  }

  if (scrollDownBtn) {
    scrollDownBtn.addEventListener('click', () => {
      const promo = document.getElementById('promoSection');
      if (promo) promo.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* --------------------------------------------------------------------------
     4. Expandable News & Resources (Homepage)
     -------------------------------------------------------------------------- */
  if (seeMoreNewsBtn && extraNewsGrid) {
    let newsExpanded = false;
    seeMoreNewsBtn.addEventListener('click', () => {
      newsExpanded = !newsExpanded;
      if (newsExpanded && !extraNewsGrid.innerHTML.trim()) {
        extraNewsGrid.innerHTML = DATA.extraNews
          .map(
            (item) => `
          <article class="news-horizontal-card" data-action="article:${escapeHtml(item.id)}" tabindex="0" role="button">
            <div class="news-thumb-wrap">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />
              <span class="pill-white pill-overlay">${escapeHtml(item.category)}</span>
            </div>
            <div class="news-card-body">
              <h3>${escapeHtml(item.title)}</h3>
              <p class="news-date">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" stroke-width="2"/><path d="M8 3V7M16 3V7M3 10H21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
                <span>${escapeHtml(item.date)}</span>
              </p>
            </div>
          </article>`
          )
          .join('');
      }
      extraNewsGrid.hidden = !newsExpanded;
      seeMoreNewsBtn.textContent = newsExpanded ? 'Show fewer stories' : 'See more';
    });
  }

  if (seeMoreResourcesBtn && extraResourcesGrid) {
    let resourcesExpanded = false;
    seeMoreResourcesBtn.addEventListener('click', () => {
      resourcesExpanded = !resourcesExpanded;
      if (resourcesExpanded && !extraResourcesGrid.innerHTML.trim()) {
        extraResourcesGrid.innerHTML = DATA.extraResources
          .map(
            (item) => `
          <article class="resource-card">
            <div class="resource-img-wrap">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />
            </div>
            <div class="resource-card-body">
              <h3>${escapeHtml(item.title)}</h3>
              <button type="button" class="btn-yellow" data-action="article:${escapeHtml(item.id)}">Read article</button>
            </div>
          </article>`
          )
          .join('');
      }
      extraResourcesGrid.hidden = !resourcesExpanded;
      seeMoreResourcesBtn.textContent = resourcesExpanded ? 'Show fewer resources' : 'See more resources';
    });
  }

  /* --------------------------------------------------------------------------
     5. Modal Engine
     -------------------------------------------------------------------------- */
  function openModal(html) {
    closeHeaderPanels();
    toggleMobileDrawer(false);
    modalBody.innerHTML = html;
    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  modalCloseBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  /* --- Modal: Ship Now (3-Column Blueprint Layout) --- */
  function renderShipNowModal() {
    openModal(`
      <h2 class="modal-heading" id="modalTitle" style="position:absolute;left:-9999px;">Ship Now Options</h2>
      <div class="ship-now-grid">
        <div class="ship-option-col">
          <button type="button" class="ship-option-title" data-action="modal:login"><span>&rsaquo;</span> Login</button>
          <div class="ship-option-icon">
            <svg width="78" height="62" viewBox="0 0 86 68" fill="none">
              <rect x="12" y="10" width="52" height="36" rx="3" stroke="#001996" stroke-width="2.6"/>
              <path d="M5 48H71L76 56H2L5 48Z" stroke="#001996" stroke-width="2.6" stroke-linejoin="round"/>
              <circle cx="32" cy="24" r="5" stroke="#001996" stroke-width="2.2"/>
              <path d="M23 37C24.5 32.5 27.8 30.5 32 30.5C36.2 30.5 39.5 32.5 41 37" stroke="#001996" stroke-width="2.2" stroke-linecap="round"/>
              <path d="M56 12L69 17V27C69 34 63.5 38.5 56 41C48.5 38.5 43 34 43 27V17L56 12Z" fill="#ffffff" stroke="#001996" stroke-width="2.5"/>
              <rect x="52.5" y="24.5" width="7" height="6.5" rx="1" fill="#001996"/>
              <path d="M54 24.5V22.5C54 21.4 54.9 20.5 56 20.5C57.1 20.5 58 21.4 58 22.5V24.5" stroke="#001996" stroke-width="2"/>
            </svg>
          </div>
          <p class="ship-option-desc">Sign in to ship online across the U.S. &mdash; create labels, schedule pickups, get volume rates, and more.</p>
        </div>

        <div class="or-divider">OR</div>

        <div class="ship-option-col">
          <button type="button" class="ship-option-title" data-action="modal:register"><span>&rsaquo;</span> Register now</button>
          <div class="ship-option-icon">
            <svg width="78" height="62" viewBox="0 0 86 68" fill="none">
              <rect x="12" y="14" width="56" height="34" rx="3" stroke="#001996" stroke-width="2.6"/>
              <path d="M5 50H75L80 58H2L5 50Z" stroke="#001996" stroke-width="2.6" stroke-linejoin="round"/>
              <path d="M46 6L64 13V28L46 35L28 28V13L46 6Z" fill="#ffffff" stroke="#001996" stroke-width="2.4" stroke-linejoin="round"/>
              <path d="M28 13L46 20L64 13M46 20V35" stroke="#001996" stroke-width="2.2"/>
              <path d="M18 39L32 25M32 25H24M32 25V33" stroke="#00a9ce" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <p class="ship-option-desc">Enjoy faster online shipping. Save U.S. address books, automate commercial labels, and unlock business savings.</p>
        </div>

        <div class="or-divider">OR</div>

        <div class="ship-option-col">
          <button type="button" class="ship-option-title" id="openGuestShipBtn"><span>&rsaquo;</span> Ship as a guest</button>
          <div class="ship-option-icon">
            <svg width="78" height="62" viewBox="0 0 86 68" fill="none">
              <rect x="11" y="12" width="64" height="44" rx="5" fill="#001996"/>
              <rect x="11" y="21" width="64" height="8" fill="#ffffff"/>
              <rect x="18" y="38" width="20" height="5" rx="2" fill="#ffffff"/>
              <rect x="44" y="38" width="12" height="5" rx="2" fill="#fbdd40"/>
            </svg>
          </div>
          <p class="ship-option-desc">Skip account setup and print a U.S. parcel label immediately. Enter your package details and we handle the rest.</p>
        </div>
      </div>
    `);

    const guestBtn = document.getElementById('openGuestShipBtn');
    if (guestBtn) {
      guestBtn.addEventListener('click', renderGuestLabelModal);
    }
  }

  function renderGuestLabelModal() {
    openModal(`
      <h2 class="modal-heading" id="modalTitle">Ship as a Guest (U.S. Label)</h2>
      <p class="modal-sub">Generate a prepaid Express Genie Logistics label with QR drop-off at 3,200+ U.S. locations.</p>
      <form class="modal-form" id="guestShipForm">
        <div class="eg-field-grid-2">
          <div class="form-group">
            <label for="gsFromZip">Origin U.S. ZIP Code <span class="req">*</span></label>
            <input id="gsFromZip" class="form-control" type="text" required placeholder="e.g. 75247 (Dallas, TX)" value="75247" />
          </div>
          <div class="form-group">
            <label for="gsToZip">Destination U.S. ZIP Code <span class="req">*</span></label>
            <input id="gsToZip" class="form-control" type="text" required placeholder="e.g. 60607 (Chicago, IL)" value="60607" />
          </div>
        </div>
        <div class="eg-field-grid-2">
          <div class="form-group">
            <label for="gsService">Service Speed</label>
            <select id="gsService" class="form-control">
              <option value="Express Genie Ground ($14.80)">Express Genie Ground — 2–4 Days ($14.80)</option>
              <option value="Express Genie 2-Day Priority ($28.50)">Express Genie 2-Day Priority ($28.50)</option>
              <option value="Express Genie Next-Day Air ($49.90)">Express Genie Next-Day Air — By 10:30 AM ($49.90)</option>
            </select>
          </div>
          <div class="form-group">
            <label for="gsWeight">Package Weight (lbs)</label>
            <input id="gsWeight" class="form-control" type="number" min="1" max="150" value="5" required />
          </div>
        </div>
        <div class="form-group">
          <label for="gsEmail">Receipt &amp; QR Label Email <span class="req">*</span></label>
          <input id="gsEmail" class="form-control" type="email" required placeholder="info@express-genie.com" />
        </div>
        <div style="text-align:center;margin-top:8px;">
          <button type="submit" class="btn-primary-blue">Create Express Genie Label</button>
        </div>
      </form>
    `);

    document.getElementById('guestShipForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
      let suffix = '';
      for (let i = 0; i < 11; i++) suffix += chars[Math.floor(Math.random() * chars.length)];
      const trackingCode = '883A' + suffix;
      closeModal();
      showToast(`Label ${trackingCode} created! Sent QR drop-off pass to your email.`);
      trackingInput.value = trackingCode;
    });
  }

  /* --- Modal: Get an Estimate (3 Blue-Bordered Fieldsets Blueprint) --- */
  function renderEstimateModal() {
    openModal(`
      <h2 class="modal-heading" id="modalTitle">Get an estimate</h2>
      <p class="modal-sub">Calculate and compare Express Genie Logistics shipping rates across the United States and worldwide.</p>

      <form id="estimateForm">
        <div class="estimate-row-top">
          <fieldset class="eg-fieldset">
            <h3 class="eg-fieldset-title">Shipping from (Sender)</h3>
            <div class="eg-field">
              <label for="estFromZip">U.S. ZIP Code <span class="req">*</span></label>
              <input id="estFromZip" class="eg-line-input" type="text" required placeholder="e.g. 38118" value="38118" maxlength="10" />
            </div>
          </fieldset>

          <fieldset class="eg-fieldset">
            <h3 class="eg-fieldset-title">Shipping to (Recipient)</h3>
            <div class="eg-field-grid-2">
              <div class="eg-field">
                <label for="estCountry">Country <span class="req">*</span></label>
                <select id="estCountry" class="eg-pill-select">
                  <option value="US" selected>United States</option>
                  <option value="MX">Mexico</option>
                  <option value="GB">United Kingdom</option>
                  <option value="DE">Germany</option>
                  <option value="JP">Japan</option>
                </select>
              </div>
              <div class="eg-field">
                <label for="estToZip">ZIP / Postal Code <span class="req">*</span></label>
                <input id="estToZip" class="eg-line-input" type="text" required placeholder="e.g. 78701" value="78701" maxlength="12" />
              </div>
            </div>
          </fieldset>
        </div>

        <fieldset class="eg-fieldset">
          <h3 class="eg-fieldset-title">What are you shipping?</h3>
          <div class="eg-field-grid-4">
            <div class="eg-field">
              <label for="estPkgType">Package Type</label>
              <select id="estPkgType" class="eg-pill-select">
                <option value="customer">Customer Packaging</option>
                <option value="envelope">Express Genie Envelope</option>
                <option value="pak">Express Genie Padded Pak</option>
                <option value="pallet">LTL Freight Pallet</option>
              </select>
            </div>
            <div class="eg-field">
              <label for="estPieces">Total Pieces <span class="req">*</span></label>
              <input id="estPieces" class="eg-line-input" type="number" min="1" max="50" value="1" required />
            </div>
            <div class="eg-field">
              <label for="estWeight">Total Weight <span class="req">*</span></label>
              <input id="estWeight" class="eg-line-input" type="number" min="1" max="5000" value="8" required />
            </div>
            <div class="eg-field">
              <label for="estUnit">Units</label>
              <select id="estUnit" class="eg-pill-select">
                <option value="lb" selected>Lb</option>
                <option value="kg">Kg</option>
              </select>
            </div>
          </div>
        </fieldset>

        <div class="estimate-actions">
          <button type="submit" class="btn-primary-blue">Get estimate</button>
        </div>
      </form>

      <div class="quote-results-box" id="quoteResultsBox" hidden></div>
    `);

    const form = document.getElementById('estimateForm');
    const resultsBox = document.getElementById('quoteResultsBox');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fromZip = document.getElementById('estFromZip').value.trim();
      const toZip = document.getElementById('estToZip').value.trim();
      const country = document.getElementById('estCountry').value;
      const pkgType = document.getElementById('estPkgType').value;
      const pieces = Math.max(1, Number(document.getElementById('estPieces').value) || 1);
      const rawWeight = Math.max(1, Number(document.getElementById('estWeight').value) || 1);
      const unit = document.getElementById('estUnit').value;
      const weightLb = unit === 'kg' ? rawWeight * 2.2046 : rawWeight;

      // Deterministic zone spread from ZIP first digits
      const z1 = parseInt(fromZip[0], 10) || 3;
      const z2 = parseInt(toZip[0], 10) || 7;
      const zoneFactor = country === 'US' ? 1 + Math.abs(z1 - z2) * 0.08 : 2.35;
      const typeMultiplier = pkgType === 'pallet' ? 3.2 : pkgType === 'envelope' ? 0.78 : 1;

      const ground = ((11.5 + weightLb * 0.92 + (pieces - 1) * 4.5) * zoneFactor * typeMultiplier).toFixed(2);
      const twoDay = ((21.0 + weightLb * 1.48 + (pieces - 1) * 6.5) * zoneFactor * typeMultiplier).toFixed(2);
      const nextDay = ((36.5 + weightLb * 2.35 + (pieces - 1) * 9.0) * zoneFactor * typeMultiplier).toFixed(2);

      const routeLabel = country === 'US' ? `ZIP ${escapeHtml(fromZip)} &rarr; ZIP ${escapeHtml(toZip)} (USA)` : `ZIP ${escapeHtml(fromZip)} (USA) &rarr; ${escapeHtml(country)} ${escapeHtml(toZip)}`;

      resultsBox.hidden = false;
      resultsBox.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <strong style="color:#001996;">Estimated Express Genie Rates &mdash; ${routeLabel}</strong>
          <span style="font-size:0.8rem;color:#6e787c;">${pieces} pc(s), ${rawWeight} ${unit}</span>
        </div>
        <div class="quote-cards">
          <div class="quote-tier-card is-express">
            <div class="quote-tier-name">Next-Day Air Priority</div>
            <div class="quote-tier-eta">${country === 'US' ? 'Guaranteed Tomorrow by 10:30 AM' : '2 Business Days Express Air'}</div>
            <div class="quote-tier-price">$${nextDay}</div>
            <button type="button" class="btn-yellow" style="margin-top:12px;width:100%;" data-action="modal:shipNow">Select &amp; Ship</button>
          </div>
          <div class="quote-tier-card">
            <div class="quote-tier-name">2-Day U.S. Priority</div>
            <div class="quote-tier-eta">${country === 'US' ? 'Guaranteed in 2 Business Days' : '3–4 Business Days Priority'}</div>
            <div class="quote-tier-price">$${twoDay}</div>
            <button type="button" class="btn-yellow" style="margin-top:12px;width:100%;" data-action="modal:shipNow">Select &amp; Ship</button>
          </div>
          <div class="quote-tier-card">
            <div class="quote-tier-name">Nationwide Ground</div>
            <div class="quote-tier-eta">${country === 'US' ? '3–5 Business Days Day-Definite' : '5–7 Business Days Economy'}</div>
            <div class="quote-tier-price">$${ground}</div>
            <button type="button" class="btn-yellow" style="margin-top:12px;width:100%;" data-action="modal:shipNow">Select &amp; Ship</button>
          </div>
        </div>
      `;
    });
  }

  /* --- Live Shipment Tracking API Integration --- */
  function formatDisplayDate(isoDate) {
    if (!isoDate) return 'N/A';
    const parts = String(isoDate).split('-');
    if (parts.length !== 3) return isoDate;
    const dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (Number.isNaN(dt.getTime())) return isoDate;
    return dt.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  function formatDisplayTime(timeStr) {
    if (!timeStr) return '';
    const parts = String(timeStr).split(':');
    if (parts.length < 2) return timeStr;
    const h = Number(parts[0]);
    const m = parts[1];
    if (Number.isNaN(h)) return timeStr;
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}:${m} ${ampm}`;
  }

  function computeStatusProgress(statusStr) {
    const s = String(statusStr || '').toLowerCase();
    if (s.includes('deliver')) return 100;
    if (s.includes('out for')) return 85;
    if (s.includes('transit') || s.includes('customs') || s.includes('depart')) return 65;
    if (s.includes('hold') || s.includes('exception')) return 50;
    if (s.includes('pick')) return 40;
    if (s.includes('process') || s.includes('created') || s.includes('label')) return 25;
    return 55;
  }

  function normalizeRouteGroups(shipmentRoutes) {
    if (!Array.isArray(shipmentRoutes)) return [];
    const groups = [];
    shipmentRoutes.forEach((entry) => {
      if (!entry || typeof entry !== 'object') return;
      // Blueprint format: { "2026-03-03": [ { id, status, location, comment, updated_at, updated_at_time } ] }
      if ('status' in entry || 'location' in entry) {
        const key = entry.updated_at || 'Updates';
        let existing = groups.find((g) => g.date === key);
        if (!existing) {
          existing = { date: key, items: [] };
          groups.push(existing);
        }
        existing.items.push(entry);
      } else {
        Object.keys(entry).forEach((dateKey) => {
          const list = entry[dateKey];
          if (Array.isArray(list)) {
            groups.push({ date: dateKey, items: list });
          }
        });
      }
    });
    return groups;
  }

  async function fetchTrackingShipment(rawCode) {
    const code = (rawCode || '').trim().toUpperCase();
    if (!code || !/^[A-Z0-9-]{6,32}$/.test(code)) {
      return {
        ok: false,
        code,
        reason: 'invalid_format',
        message: 'Please enter a valid tracking number (6–32 letters or digits).',
      };
    }

    const directUrl = `${DATA.trackingApiBase}/${encodeURIComponent(code)}`;
    const localProxyUrl = `/api/shipments/tracking/${encodeURIComponent(code)}`;

    async function requestJson(url) {
      const response = await fetch(url, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });
      let json = null;
      try {
        json = await response.json();
      } catch (_) {
        json = null;
      }
      return { status: response.status, ok: response.ok, json };
    }

    let result = null;
    let networkFailed = false;

    try {
      result = await requestJson(directUrl);
    } catch (_) {
      // Fallback to local Node proxy if CORS or direct browser request fails on localhost
      if (window.location.protocol.startsWith('http')) {
        try {
          result = await requestJson(localProxyUrl);
        } catch (__) {
          networkFailed = true;
        }
      } else {
        networkFailed = true;
      }
    }

    if (networkFailed || (result && (result.status === 502 || result.status === 504))) {
      return {
        ok: false,
        code,
        reason: 'network',
        message: 'Unable to reach the tracking server right now. Please try again shortly or call 765-271-4273.',
      };
    }

    const dataBlock = result && result.json ? result.json.data || result.json : null;
    const isSuccess =
      result &&
      result.ok &&
      dataBlock &&
      dataBlock.success === true &&
      dataBlock.shipment_details &&
      dataBlock.shipment_details.tracking_number;

    if (!isSuccess) {
      const serverMsg =
        (dataBlock && (dataBlock.message || dataBlock.error)) ||
        (result && result.json && result.json.message) ||
        `No shipment was found for tracking number "${code}".`;
      return {
        ok: false,
        code,
        reason: 'invalid',
        message: serverMsg,
      };
    }

    return {
      ok: true,
      code,
      payload: dataBlock,
      source: 'live-api',
    };
  }

  function renderInvalidTrackingModal(code, message) {
    openModal(`
      <div class="track-invalid-box">
        <div class="track-invalid-icon" aria-hidden="true">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="#e00000" stroke-width="2"/>
            <path d="M12 7.5V13" stroke="#e00000" stroke-width="2.2" stroke-linecap="round"/>
            <circle cx="12" cy="16.5" r="1.2" fill="#e00000"/>
          </svg>
        </div>
        <h2 class="modal-heading" id="modalTitle" style="color:#e00000;margin-bottom:6px;">Invalid Tracking Number</h2>
        <p class="track-invalid-code">Entered: <code>${escapeHtml(code || '(empty)')}</code></p>
        <p class="track-invalid-msg">${escapeHtml(message || 'We could not find a shipment matching this tracking number. Please verify the characters and try again.')}</p>

        <form class="track-retry-form" id="modalRetryTrackForm">
          <input
            type="text"
            id="modalRetryTrackInput"
            class="track-input"
            value="${escapeHtml(code || '')}"
            placeholder="Enter your tracking number"
            aria-label="Retry tracking number"
          />
          <button type="submit" class="btn-primary-blue">Track Again</button>
        </form>

        <div class="track-modal-footer">
          <span>Need help? Call <a href="tel:7652714273"><strong>765-271-4273</strong></a> or email <a href="mailto:info@express-genie.com"><strong>info@express-genie.com</strong></a></span>
          <button type="button" class="btn-outline-blue" data-action="modal:contact">Contact Support</button>
        </div>
      </div>
    `);

    const retryForm = document.getElementById('modalRetryTrackForm');
    if (retryForm) {
      retryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = document.getElementById('modalRetryTrackInput').value;
        trackingInput.value = val;
        openTrackingModal(val);
      });
    }
  }

  async function openTrackingModal(rawCode) {
    const code = (rawCode || '').trim().toUpperCase();
    if (!code) {
      showToast('Please enter an Express Genie tracking number.');
      trackingInput.focus();
      return;
    }

    trackingInput.value = code;

    openModal(`
      <div class="track-loading-state">
        <div class="eg-spinner" aria-hidden="true"></div>
        <h2 class="modal-heading" id="modalTitle" style="margin-bottom:6px;">Tracking Shipment ${escapeHtml(code)}</h2>
        <p class="modal-sub" style="margin-bottom:0;">Querying live Express Genie Logistics shipment telemetry&hellip;</p>
      </div>
    `);

    const res = await fetchTrackingShipment(code);
    if (!res.ok) {
      renderInvalidTrackingModal(code, res.message);
      return;
    }

    const data = res.payload;
    const d = data.shipment_details;
    const currentStatus = data.status || 'In Transit';
    const progress = computeStatusProgress(currentStatus);
    const routeGroups = normalizeRouteGroups(data.shipment_routes);

    const destinationCityLine = [d.city, d.state, d.zip_code].filter(Boolean).join(', ').replace(/, (\d)/, ' $1');
    const pickupFormatted = d.pickup_date
      ? `${formatDisplayDate(d.pickup_date)}${d.pickup_time ? ' at ' + formatDisplayTime(d.pickup_time) : ''}`
      : 'N/A';

    const routesHtml = routeGroups.length
      ? routeGroups
          .map(
            (group) => `
          <div class="track-route-group">
            <div class="track-route-date-header">${escapeHtml(formatDisplayDate(group.date))}</div>
            <ul class="track-timeline">
              ${group.items
                .map(
                  (ev) => `
                <li>
                  <div class="track-event-head">
                    <span class="track-route-status-pill">${escapeHtml(ev.status || 'Update')}</span>
                    <span class="track-event-meta">${escapeHtml(formatDisplayTime(ev.updated_at_time))} &bull; <strong>${escapeHtml(ev.location || 'Transit Hub')}</strong></span>
                  </div>
                  ${
                    ev.comment
                      ? `<div class="track-event-comment">${escapeHtml(ev.comment)}</div>`
                      : ''
                  }
                </li>`
                )
                .join('')}
            </ul>
          </div>`
          )
          .join('')
      : `<p style="color:#6e787c;font-size:0.9rem;">Shipment registered. Waiting for first hub scan event.</p>`;

    openModal(`
      <h2 class="modal-heading" id="modalTitle">Shipment Tracking: ${escapeHtml(d.tracking_number)}</h2>
      <p class="modal-sub">
        ${escapeHtml(data.website_name || 'Express Genie Logistics')}
        ${d.courier ? ` &bull; Carrier: <strong>${escapeHtml(d.courier)}</strong>` : ''}
        ${d.is_active ? ' &bull; <span class="active-dot">Active Shipment</span>' : ''}
      </p>

      <div class="track-status-banner">
        <div>
          <strong style="font-size:1.18rem;color:#001996;">${escapeHtml(currentStatus)}</strong>
          <div style="font-size:0.86rem;color:#495057;">
            Estimated Delivery: <strong>${escapeHtml(formatDisplayDate(d.delivery_date))}</strong>
          </div>
        </div>
        <span class="pill-yellow">${escapeHtml(currentStatus)}</span>
      </div>

      <div class="track-progress-bar">
        <div class="track-progress-fill" style="width:${progress}%"></div>
      </div>

      <div class="track-parties-grid">
        <div class="track-party-card">
          <small>Sender (Origin)</small>
          <strong>${escapeHtml(d.sender || 'N/A')}</strong>
          <div>${escapeHtml(d.originating_country || 'United States')}</div>
        </div>
        <div class="track-party-card track-party-dest">
          <small>Receiver (Destination)</small>
          <strong>${escapeHtml(d.receiver || 'N/A')}</strong>
          <div>${escapeHtml(d.address || '')}</div>
          <div>${escapeHtml(destinationCityLine)}</div>
          <div>${escapeHtml(d.destination_country || 'United States')}</div>
        </div>
      </div>

      <div class="track-meta-grid">
        <div class="track-meta-box"><small>Item / Contents</small><strong>${escapeHtml(d.item || 'Parcel')}</strong></div>
        <div class="track-meta-box"><small>Weight</small><strong>${escapeHtml(d.weight || 'N/A')}</strong></div>
        <div class="track-meta-box"><small>Pickup Scheduled</small><strong>${escapeHtml(pickupFormatted)}</strong></div>
        <div class="track-meta-box"><small>Expected Delivery</small><strong>${escapeHtml(formatDisplayDate(d.delivery_date))}</strong></div>
        <div class="track-meta-box"><small>Payment Method</small><strong>${escapeHtml(d.payment_method || 'N/A')}</strong></div>
        <div class="track-meta-box"><small>Customer Support</small><strong>765-271-4273</strong></div>
      </div>

      <h3 style="margin:0 0 12px;font-size:1rem;color:#001996;">Shipment Route &amp; Scan History</h3>
      ${routesHtml}

      <div class="track-modal-footer">
        <span>Support: <a href="tel:7652714273"><strong>765-271-4273</strong></a> &bull; <a href="mailto:info@express-genie.com"><strong>info@express-genie.com</strong></a></span>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-outline-blue" data-action="modal:contact">Contact Support</button>
          <button type="button" class="btn-outline-blue" data-action="modal:locations">U.S. Hubs</button>
        </div>
      </div>
    `);
  }

  if (trackForm) {
    trackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      openTrackingModal(trackingInput.value);
    });
  }

  /* --- Live Vault Verification API Integration --- */
  function formatUsdAmount(rawVal) {
    if (rawVal === undefined || rawVal === null || rawVal === '') return 'N/A';
    const str = String(rawVal).trim();
    if (str.startsWith('$')) return str;
    const numeric = Number(str.replace(/,/g, ''));
    if (!Number.isNaN(numeric)) {
      return '$' + numeric.toLocaleString('en-US');
    }
    return '$' + str;
  }

  function isVaultAlertStatus(statusStr) {
    const s = String(statusStr || '').toLowerCase();
    return s.includes('debt') || s.includes('hold') || s.includes('overdue') || s.includes('due') || s.includes('pending');
  }

  async function fetchVaultVerification(rawRef) {
    const ref = (rawRef || '').trim().toUpperCase();
    if (!ref || !/^[A-Z0-9-]{4,32}$/.test(ref)) {
      return {
        ok: false,
        ref,
        reason: 'invalid_format',
        message: 'Please enter a valid vault reference number (4–32 letters or digits).',
      };
    }

    const directUrl = `${DATA.vaultApiBase}/${encodeURIComponent(ref)}`;
    const localProxyUrl = `/api/vaults/verify/${encodeURIComponent(ref)}`;

    async function requestJson(url) {
      const response = await fetch(url, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });
      let json = null;
      try {
        json = await response.json();
      } catch (_) {
        json = null;
      }
      return { status: response.status, ok: response.ok, json };
    }

    let result = null;
    let networkFailed = false;

    try {
      result = await requestJson(directUrl);
    } catch (_) {
      if (window.location.protocol.startsWith('http')) {
        try {
          result = await requestJson(localProxyUrl);
        } catch (__) {
          networkFailed = true;
        }
      } else {
        networkFailed = true;
      }
    }

    if (networkFailed || (result && (result.status === 502 || result.status === 504))) {
      return {
        ok: false,
        ref,
        reason: 'network',
        message: 'Unable to reach the vault verification server right now. Please try again shortly or call 765-271-4273.',
      };
    }

    const root = result && result.json ? result.json : null;
    const dataBlock = root && root.data ? root.data : null;
    const isSuccess =
      result &&
      result.ok &&
      root &&
      (root.success === true || (dataBlock && dataBlock.success === true)) &&
      dataBlock &&
      dataBlock.vault;

    if (!isSuccess) {
      const serverMsg =
        (dataBlock && (dataBlock.message || dataBlock.error)) ||
        (root && (root.message || root.error)) ||
        `No vault deposit was found for reference number "${ref}".`;
      return {
        ok: false,
        ref,
        reason: 'invalid',
        message: serverMsg,
      };
    }

    return {
      ok: true,
      ref,
      payload: {
        profile: dataBlock.profile || { website_name: 'Express Genie' },
        vault: dataBlock.vault,
        address: dataBlock.address || {},
      },
    };
  }

  function buildVaultDossierHtml(payload, isInline) {
    const profile = payload.profile || {};
    const v = payload.vault || {};
    const addr = payload.address || {};
    const alertStatus = isVaultAlertStatus(v.status);
    const cityStateZip = [addr.city, addr.state, addr.zip_code].filter(Boolean).join(', ').replace(/, (\d)/, ' $1');

    return `
      <div class="vault-dossier">
        <div class="vault-dossier-header">
          <div>
            <span class="vault-dossier-kicker">${escapeHtml(profile.website_name || 'Express Genie')} &bull; Verified Vault Custody Record</span>
            <h2 class="modal-heading vault-dossier-title" ${isInline ? '' : 'id="modalTitle"'}>Vault Reference: ${escapeHtml(v.reference || 'N/A')}</h2>
            <p class="vault-dossier-sub">Assay Certificate #: <strong>${escapeHtml(v.assay_certificate_number || 'N/A')}</strong> &bull; Country of Deposit: <strong>${escapeHtml(v.country_of_deposit || 'USA')}</strong></p>
          </div>
          <span class="vault-status-badge ${alertStatus ? 'is-alert' : 'is-clear'}">${escapeHtml(v.status || 'VERIFIED')}</span>
        </div>

        <div class="vault-financial-strip">
          <div class="vault-fin-box">
            <small>Assessed Current Value</small>
            <strong>${escapeHtml(formatUsdAmount(v.current_value))}</strong>
            <span>Valued ${escapeHtml(formatDisplayDate(v.valuation_date))}</span>
          </div>
          <div class="vault-fin-box ${alertStatus ? 'is-debt' : ''}">
            <small>Outstanding Balance / Debt Owed</small>
            <strong>${escapeHtml(formatUsdAmount(v.debt_owned))}</strong>
            <span>Status: ${escapeHtml(v.status || 'Active')}</span>
          </div>
          <div class="vault-fin-box">
            <small>Monthly Custody Fee</small>
            <strong>${escapeHtml(formatUsdAmount(v.fee_per_month))} / mo</strong>
            <span>Next Due: ${escapeHtml(formatDisplayDate(v.next_fee_due_date))}</span>
          </div>
        </div>

        <div class="track-parties-grid">
          <div class="track-party-card">
            <small>Depositor &amp; Beneficiary</small>
            <strong>${escapeHtml(v.depositor || 'N/A')}</strong>
            <div>Nationality: ${escapeHtml(v.nationality || addr.nationality || 'N/A')}</div>
            <div>Next of Kin: <strong>${escapeHtml(v.next_of_kin || 'N/A')}</strong></div>
            <div>Purpose of Deposit: <strong>${escapeHtml(v.purpose_of_deposit || 'N/A')}</strong></div>
          </div>
          <div class="track-party-card track-party-dest">
            <small>Registered Depositor Address</small>
            <strong>${escapeHtml(addr.street || 'N/A')}</strong>
            <div>${escapeHtml(cityStateZip || '')}</div>
            <div>${escapeHtml(addr.country || v.country_of_deposit || 'USA')}</div>
            <div>Nationality on File: ${escapeHtml(addr.nationality || v.nationality || 'N/A')}</div>
          </div>
        </div>

        <h3 class="vault-section-label">Deposited Asset &amp; Assay Specifications</h3>
        <div class="track-meta-grid">
          <div class="track-meta-box"><small>Item</small><strong>${escapeHtml(v.item || 'N/A')}</strong></div>
          <div class="track-meta-box"><small>Description</small><strong>${escapeHtml(v.description || 'N/A')}</strong></div>
          <div class="track-meta-box"><small>Weight</small><strong>${escapeHtml(v.weight || 'N/A')}</strong></div>
          <div class="track-meta-box"><small>Quantity</small><strong>${escapeHtml(v.quantity || 'N/A')}</strong></div>
          <div class="track-meta-box"><small>Purity / Fineness</small><strong>${escapeHtml(v.purity_fineness || 'N/A')}</strong></div>
          <div class="track-meta-box"><small>Assay Certificate #</small><strong>${escapeHtml(v.assay_certificate_number || 'N/A')}</strong></div>
        </div>

        <h3 class="vault-section-label">Custody Dates &amp; Fee Schedule</h3>
        <div class="track-meta-grid vault-dates-grid">
          <div class="track-meta-box"><small>Date of Deposit</small><strong>${escapeHtml(formatDisplayDate(v.date_of_deposit))}</strong></div>
          <div class="track-meta-box"><small>Valuation Date</small><strong>${escapeHtml(formatDisplayDate(v.valuation_date))}</strong></div>
          <div class="track-meta-box"><small>Last Payment Date</small><strong>${escapeHtml(formatDisplayDate(v.last_payment_date))}</strong></div>
          <div class="track-meta-box"><small>Next Fee Due Date</small><strong>${escapeHtml(formatDisplayDate(v.next_fee_due_date))}</strong></div>
          <div class="track-meta-box"><small>Date of Maturity</small><strong>${escapeHtml(formatDisplayDate(v.date_of_maturity))}</strong></div>
          <div class="track-meta-box"><small>Custody Desk Phone</small><strong>765-271-4273</strong></div>
        </div>

        <div class="track-modal-footer">
          <span>Vault Custody Desk: <a href="tel:7652714273"><strong>765-271-4273</strong></a> &bull; <a href="mailto:info@express-genie.com"><strong>info@express-genie.com</strong></a></span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-primary-blue" data-action="modal:contact">Contact Vault Desk</button>
            <button type="button" class="btn-outline-blue" onclick="window.print()">Print Dossier</button>
          </div>
        </div>
      </div>
    `;
  }

  function buildInvalidVaultHtml(ref, message, formId) {
    return `
      <div class="track-invalid-box">
        <div class="track-invalid-icon" aria-hidden="true">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="#e00000" stroke-width="2"/>
            <path d="M12 7.5V13" stroke="#e00000" stroke-width="2.2" stroke-linecap="round"/>
            <circle cx="12" cy="16.5" r="1.2" fill="#e00000"/>
          </svg>
        </div>
        <h2 class="modal-heading" style="color:#e00000;margin-bottom:6px;">Invalid Vault Reference Number</h2>
        <p class="track-invalid-code">Entered: <code>${escapeHtml(ref || '(empty)')}</code></p>
        <p class="track-invalid-msg">${escapeHtml(message || 'We could not verify a vault custody record matching this reference number. Please check the digits and try again.')}</p>

        <form class="track-retry-form" id="${escapeHtml(formId)}">
          <input
            type="text"
            class="track-input vault-retry-input"
            value="${escapeHtml(ref || '')}"
            placeholder="Enter your vault reference number"
            aria-label="Retry vault reference number"
          />
          <button type="submit" class="btn-primary-blue">Verify Again</button>
        </form>

        <div class="track-modal-footer">
          <span>Vault Custody Desk: <a href="tel:7652714273"><strong>765-271-4273</strong></a> &bull; <a href="mailto:info@express-genie.com"><strong>info@express-genie.com</strong></a></span>
          <button type="button" class="btn-outline-blue" data-action="modal:contact">Contact Vault Desk</button>
        </div>
      </div>
    `;
  }

  async function verifyVaultOnPage(rawRef) {
    const ref = (rawRef || '').trim().toUpperCase();
    if (!ref) {
      showToast('Please enter your Express Genie vault reference number.');
      if (vaultTrackingInput) vaultTrackingInput.focus();
      return;
    }

    if (vaultTrackingInput) vaultTrackingInput.value = ref;
    if (!vaultResultSection || !vaultResultContainer) {
      openVaultModal(ref);
      return;
    }

    vaultResultSection.hidden = false;
    vaultResultContainer.innerHTML = `
      <div class="track-loading-state">
        <div class="eg-spinner" aria-hidden="true"></div>
        <h2 class="modal-heading" style="margin-bottom:6px;">Verifying Vault Reference ${escapeHtml(ref)}</h2>
        <p class="modal-sub" style="margin-bottom:0;">Querying live Express Genie Vault Custody registry&hellip;</p>
      </div>
    `;
    vaultResultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

    const res = await fetchVaultVerification(ref);
    if (!res.ok) {
      vaultResultContainer.innerHTML = buildInvalidVaultHtml(ref, res.message, 'pageVaultRetryForm');
      const retryForm = document.getElementById('pageVaultRetryForm');
      if (retryForm) {
        retryForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const val = retryForm.querySelector('.vault-retry-input').value;
          verifyVaultOnPage(val);
        });
      }
      return;
    }

    vaultResultContainer.innerHTML = buildVaultDossierHtml(res.payload, true);
  }

  async function openVaultModal(rawRef) {
    const ref = (rawRef || '').trim().toUpperCase();
    if (!ref) {
      showToast('Please enter an Express Genie vault reference number.');
      return;
    }

    openModal(`
      <div class="track-loading-state">
        <div class="eg-spinner" aria-hidden="true"></div>
        <h2 class="modal-heading" id="modalTitle" style="margin-bottom:6px;">Verifying Vault ${escapeHtml(ref)}</h2>
        <p class="modal-sub" style="margin-bottom:0;">Querying live Express Genie Vault Custody registry&hellip;</p>
      </div>
    `);

    const res = await fetchVaultVerification(ref);
    if (!res.ok) {
      openModal(buildInvalidVaultHtml(ref, res.message, 'modalVaultRetryForm'));
      const retryForm = document.getElementById('modalVaultRetryForm');
      if (retryForm) {
        retryForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const val = retryForm.querySelector('.vault-retry-input').value;
          openVaultModal(val);
        });
      }
      return;
    }

    openModal(buildVaultDossierHtml(res.payload, false));
  }

  if (vaultTrackForm) {
    vaultTrackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      verifyVaultOnPage(vaultTrackingInput.value);
    });
  }

  /* --- Modal: U.S. Locations Finder --- */
  function renderLocationsModal() {
    openModal(`
      <h2 class="modal-heading" id="modalTitle">Express Genie U.S. Hubs &amp; Drop-Off Locations</h2>
      <p class="modal-sub">Search major regional hubs, LTL freight docks, and 24/7 smart parcel lockers across the United States.</p>
      <div class="form-group" style="max-width:460px;margin:0 auto;">
        <input type="search" id="locSearchInput" class="form-control" placeholder="Filter by city, state (e.g. TX, IL, CA), or ZIP code..." />
      </div>
      <div class="locations-grid" id="locationsGrid"></div>
    `);

    const input = document.getElementById('locSearchInput');
    const grid = document.getElementById('locationsGrid');

    function drawLocations(filter) {
      const q = (filter || '').trim().toLowerCase();
      const list = DATA.usLocations.filter(
        (loc) =>
          !q ||
          loc.name.toLowerCase().includes(q) ||
          loc.address.toLowerCase().includes(q) ||
          loc.state.toLowerCase().includes(q) ||
          loc.zip.includes(q)
      );

      if (!list.length) {
        grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#6e787c;">No U.S. hub matched &ldquo;${escapeHtml(filter)}&rdquo;. Try Memphis, Dallas, Chicago, Newark, Los Angeles, or Atlanta.</p>`;
        return;
      }

      grid.innerHTML = list
        .map(
          (loc) => `
        <div class="location-card">
          <h4>${escapeHtml(loc.name)}</h4>
          <p>${escapeHtml(loc.address)}</p>
          <p style="font-size:0.8rem;color:#6e787c;">${escapeHtml(loc.hours)}</p>
          <div class="location-tags">
            ${loc.services.map((s) => `<span class="location-tag">${escapeHtml(s)}</span>`).join('')}
          </div>
        </div>`
        )
        .join('');
    }

    drawLocations('');
    input.addEventListener('input', () => drawLocations(input.value));
  }

  /* --- Modal: Pay a Bill --- */
  function renderPayBillModal() {
    openModal(`
      <h2 class="modal-heading" id="modalTitle">Pay an Express Genie Invoice</h2>
      <p class="modal-sub">Settle commercial parcel or LTL freight invoices securely in USD via ACH or corporate card.</p>
      <form class="modal-form" id="payBillForm">
        <div class="form-group">
          <label for="pbAccount">Express Genie Account Number <span class="req">*</span></label>
          <input id="pbAccount" class="form-control" type="text" required placeholder="e.g. EG-US-884102" />
        </div>
        <div class="eg-field-grid-2">
          <div class="form-group">
            <label for="pbInvoice">Invoice Number <span class="req">*</span></label>
            <input id="pbInvoice" class="form-control" type="text" required placeholder="e.g. INV-2027-4910" />
          </div>
          <div class="form-group">
            <label for="pbAmount">Amount (USD) <span class="req">*</span></label>
            <input id="pbAmount" class="form-control" type="number" step="0.01" min="1" required placeholder="245.00" />
          </div>
        </div>
        <div style="text-align:center;margin-top:8px;">
          <button type="submit" class="btn-primary-blue">Submit Payment</button>
        </div>
      </form>
    `);

    document.getElementById('payBillForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const inv = document.getElementById('pbInvoice').value.trim();
      closeModal();
      showToast(`Payment confirmation generated for Express Genie invoice ${inv}.`);
    });
  }

  /* --- Modal: Business Account / Login / Register / Newsletter --- */
  function renderBusinessAccountModal() {
    openModal(`
      <h2 class="modal-heading" id="modalTitle">Open an Express Genie Business Account</h2>
      <p class="modal-sub">Save up to 35% on U.S. parcel &amp; LTL freight shipping with dedicated account onboarding.</p>
      <form class="modal-form" id="bizForm">
        <div class="eg-field-grid-2">
          <div class="form-group">
            <label for="bizName">Company Name <span class="req">*</span></label>
            <input id="bizName" class="form-control" type="text" required placeholder="Acme Commerce LLC" />
          </div>
          <div class="form-group">
            <label for="bizZip">Primary U.S. Warehouse ZIP <span class="req">*</span></label>
            <input id="bizZip" class="form-control" type="text" required placeholder="e.g. 75247" />
          </div>
        </div>
        <div class="eg-field-grid-2">
          <div class="form-group">
            <label for="bizEmail">Business Email <span class="req">*</span></label>
            <input id="bizEmail" class="form-control" type="email" required placeholder="info@express-genie.com" />
          </div>
          <div class="form-group">
            <label for="bizVolume">Monthly Shipment Volume</label>
            <select id="bizVolume" class="form-control">
              <option>1 – 100 shipments / month</option>
              <option>101 – 1,000 shipments / month</option>
              <option>1,000+ shipments &amp; LTL Freight</option>
            </select>
          </div>
        </div>
        <div style="text-align:center;margin-top:8px;">
          <button type="submit" class="btn-yellow">Request Business Account</button>
        </div>
      </form>
    `);

    document.getElementById('bizForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const company = document.getElementById('bizName').value.trim();
      closeModal();
      showToast(`Thank you, ${company}! An Express Genie U.S. account specialist will reach out shortly.`);
    });
  }

  function renderAuthModal(mode) {
    const isRegister = mode === 'register';
    openModal(`
      <h2 class="modal-heading" id="modalTitle">${isRegister ? 'Register for Express Genie Online' : 'Login to Express Genie Logistics'}</h2>
      <p class="modal-sub">${isRegister ? 'Create your free U.S. shipping profile in seconds.' : 'Access your saved U.S. addresses, tracking dashboard, and commercial invoices.'}</p>
      <form class="modal-form" id="authForm">
        ${
          isRegister
            ? `<div class="form-group"><label for="authName">Full Name <span class="req">*</span></label><input id="authName" class="form-control" type="text" required placeholder="Jordan Taylor" /></div>`
            : ''
        }
        <div class="form-group">
          <label for="authEmail">Email Address <span class="req">*</span></label>
          <input id="authEmail" class="form-control" type="email" required placeholder="info@express-genie.com" />
        </div>
        <div class="form-group">
          <label for="authPass">Password <span class="req">*</span></label>
          <input id="authPass" class="form-control" type="password" required placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;" />
        </div>
        <div style="text-align:center;margin-top:8px;">
          <button type="submit" class="btn-primary-blue">${isRegister ? 'Create Account' : 'Sign In'}</button>
        </div>
      </form>
    `);

    document.getElementById('authForm').addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal();
      showToast(isRegister ? 'Welcome to Express Genie Logistics! Your U.S. profile is ready.' : 'Signed in to Express Genie Logistics.');
    });
  }

  function renderNewsletterModal() {
    openModal(`
      <h2 class="modal-heading" id="modalTitle">Subscribe to the Express Genie Dispatch</h2>
      <p class="modal-sub">Get monthly U.S. freight insights, peak shipping checklists, and supply chain innovation briefs.</p>
      <form class="modal-form" id="newsletterForm">
        <div class="form-group">
          <label for="nlEmail">Work or Personal Email <span class="req">*</span></label>
          <input id="nlEmail" class="form-control" type="email" required placeholder="info@express-genie.com" />
        </div>
        <div class="form-group">
          <label for="nlTopic">Primary Logistics Focus</label>
          <select id="nlTopic" class="form-control">
            <option>U.S. E-Commerce &amp; Parcel Shipping</option>
            <option>LTL / FTL Freight &amp; Intermodal</option>
            <option>3PL Warehousing &amp; Returns</option>
            <option>International Export &amp; Customs</option>
          </select>
        </div>
        <div style="text-align:center;margin-top:8px;">
          <button type="submit" class="btn-yellow">Subscribe now</button>
        </div>
      </form>
    `);

    document.getElementById('newsletterForm').addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal();
      showToast('Subscribed! Watch your inbox for the next Express Genie Logistics briefing.');
    });
  }

  /* --- Modal: Contact Us --- */
  function renderContactModal() {
    openModal(`
      <h2 class="modal-heading" id="modalTitle">Contact Express Genie Logistics</h2>
      <p class="modal-sub">Reach our U.S. customer support and freight dispatch team directly.</p>

      <div class="contact-modal-grid">
        <div class="contact-info-card">
          <div class="contact-info-item">
            <div class="contact-icon-wrap" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 21C12 21 18.5 15.1 18.5 9.8C18.5 6.04 15.59 3 12 3C8.41 3 5.5 6.04 5.5 9.8C5.5 15.1 12 21 12 21Z" stroke="#001996" stroke-width="2"/>
                <circle cx="12" cy="9.5" r="2.4" stroke="#001996" stroke-width="2"/>
              </svg>
            </div>
            <div>
              <h4>Headquarters Address</h4>
              <p>
                <strong>Express Genie Logistics Ltd.</strong><br />
                1425 Logistics Boulevard,<br />
                Atlanta Georgia 30303,<br />
                United States
              </p>
            </div>
          </div>

          <div class="contact-info-item">
            <div class="contact-icon-wrap" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" stroke="#001996" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div>
              <h4>Phone &amp; Dispatch</h4>
              <p><a href="tel:7652714273" class="contact-highlight-link">765-271-4273</a></p>
              <p class="contact-muted">Mon&ndash;Fri: 7:00 AM &ndash; 9:00 PM EST<br />Sat: 8:00 AM &ndash; 5:00 PM EST</p>
            </div>
          </div>

          <div class="contact-info-item">
            <div class="contact-icon-wrap" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="5" width="18" height="14" rx="2" stroke="#001996" stroke-width="2"/>
                <path d="M3 7L12 13L21 7" stroke="#001996" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div>
              <h4>Email Support</h4>
              <p><a href="mailto:info@express-genie.com" class="contact-highlight-link">info@express-genie.com</a></p>
              <p class="contact-muted">Typical response within 2 business hours</p>
            </div>
          </div>
        </div>

        <form class="contact-modal-form" id="contactUsForm">
          <h4>Send Us a Message</h4>
          <div class="form-group">
            <label for="cuName">Your Name <span class="req">*</span></label>
            <input id="cuName" class="form-control" type="text" required placeholder="Full name" />
          </div>
          <div class="form-group">
            <label for="cuEmail">Email Address <span class="req">*</span></label>
            <input id="cuEmail" class="form-control" type="email" required placeholder="info@express-genie.com" />
          </div>
          <div class="form-group">
            <label for="cuTopic">Topic</label>
            <select id="cuTopic" class="form-control">
              <option>Shipment Tracking &amp; Delivery</option>
              <option>U.S. Freight &amp; Rate Quote</option>
              <option>Business Account Inquiry</option>
              <option>Billing &amp; Invoices</option>
            </select>
          </div>
          <div class="form-group">
            <label for="cuMsg">Message <span class="req">*</span></label>
            <textarea id="cuMsg" class="form-control" rows="3" required placeholder="Include your tracking number or shipping details..."></textarea>
          </div>
          <button type="submit" class="btn-primary-blue" style="width:100%;">Send Message</button>
        </form>
      </div>
    `);

    document.getElementById('contactUsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal();
      showToast('Thank you! Your message has been sent to Express Genie Logistics (info@express-genie.com).');
    });
  }

  /* --- Modal: Article / Service Detail Reader --- */
  function renderArticleModal(articleId) {
    const article = DATA.articles[articleId] || DATA.articles['featured-news'];
    openModal(`
      <div style="margin-bottom:10px;">
        <span class="pill-yellow">${escapeHtml(article.category)}</span>
        <span style="margin-left:10px;font-size:0.84rem;color:#6e787c;">${escapeHtml(article.date)}</span>
      </div>
      <h2 class="modal-heading" id="modalTitle" style="text-align:left;font-size:1.58rem;margin-bottom:16px;">${escapeHtml(article.title)}</h2>
      <img class="article-hero-img" src="${escapeHtml(article.image)}" alt="${escapeHtml(article.title)}" />
      <div class="article-body">
        ${article.body.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
      </div>
      <div style="margin-top:20px;display:flex;gap:12px;flex-wrap:wrap;border-top:1px solid #e5e7eb;padding-top:16px;">
        <button type="button" class="btn-primary-blue" data-action="modal:estimate">Get a U.S. Rate Quote</button>
        <button type="button" class="btn-yellow" data-action="modal:businessAccount">Open Business Account</button>
      </div>
    `);
  }

  /* --------------------------------------------------------------------------
     6. Live Support Chat Drawer (API-Powered Shipment + Vault Tracking)
     -------------------------------------------------------------------------- */
  let chatAwaitingMode = null; // null | 'shipment' | 'vault'

  function toggleChat(open) {
    chatDrawer.hidden = !open;
    if (open) setTimeout(() => chatInput.focus(), 50);
  }

  chatFab.addEventListener('click', () => toggleChat(chatDrawer.hidden));
  chatCloseBtn.addEventListener('click', () => toggleChat(false));

  function appendChat(text, sender) {
    const div = document.createElement('div');
    div.className = `chat-bubble ${sender === 'user' ? 'chat-user' : 'chat-bot'}`;
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return div;
  }

  function appendChatHtml(html, extraClass) {
    const div = document.createElement('div');
    div.className = `chat-bubble chat-bot ${extraClass || ''}`.trim();
    div.innerHTML = html;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return div;
  }

  function extractChatLookupIntent(msg) {
    const trimmed = msg.trim();
    const isVaultPage = document.body.classList.contains('page-vault');

    // 1. Full Vault API URL: .../vaults/verify/{ref}
    const vaultUrlMatch = trimmed.match(/\/vaults\/verify\/([A-Za-z0-9_-]+)/i);
    if (vaultUrlMatch) return { kind: 'vault', code: vaultUrlMatch[1].toUpperCase() };

    // 2. Full Shipment Tracking API URL: .../tracking/{code}
    const trackUrlMatch = trimmed.match(/\/tracking\/([A-Za-z0-9_-]+)/i);
    if (trackUrlMatch) return { kind: 'shipment', code: trackUrlMatch[1].toUpperCase() };

    // 3. Explicit Vault command: "vault 8584854489", "verify vault 8584854489", "verify 8584854489"
    const vaultCmdMatch = trimmed.match(/^(?:verify\s+vault|check\s+vault|track\s+vault|vault|verify)\s+#?([A-Za-z0-9_-]{4,32})$/i);
    if (vaultCmdMatch) return { kind: 'vault', code: vaultCmdMatch[1].toUpperCase() };

    // 4. Explicit Shipment command: "track <code...>", "status <code...>"
    const shipCmdMatch = trimmed.match(/^(?:track|tracking|check|status|lookup|find)\s+#?([A-Za-z0-9_-]{4,32})$/i);
    if (shipCmdMatch) {
      const code = shipCmdMatch[1].toUpperCase();
      return { kind: isVaultPage && /^\d{6,16}$/.test(code) ? 'vault' : 'shipment', code };
    }

    // 5. Guided mode follow-up
    if (chatAwaitingMode && /^[A-Za-z0-9_-]{4,32}$/.test(trimmed)) {
      return { kind: chatAwaitingMode, code: trimmed.toUpperCase() };
    }

    // 6. Token with digits inside a sentence
    const tokenMatch = trimmed.match(/\b([A-Za-z0-9-]{6,32})\b/);
    if (tokenMatch && /\d/.test(tokenMatch[1])) {
      const code = tokenMatch[1].toUpperCase();
      if (/vault|deposit|assay|custody/i.test(trimmed)) {
        return { kind: 'vault', code };
      }
      if (/^\d{7,16}$/.test(code)) {
        return { kind: 'auto-vault-first', code };
      }
      return { kind: isVaultPage ? 'auto-vault-first' : 'shipment', code };
    }

    return null;
  }

  function buildChatShipmentCardHtml(payload) {
    const d = payload.shipment_details;
    const status = payload.status || 'In Transit';
    const destLine = [d.city, d.state, d.zip_code].filter(Boolean).join(', ').replace(/, (\d)/, ' $1');
    const routeGroups = normalizeRouteGroups(payload.shipment_routes);
    const flatEvents = [];
    routeGroups.forEach((g) => {
      g.items.forEach((item) => {
        flatEvents.push({
          date: item.updated_at || g.date,
          time: item.updated_at_time || '',
          status: item.status || 'Update',
          location: item.location || '',
          comment: item.comment || '',
        });
      });
    });

    const latestEventsHtml = flatEvents
      .slice(0, 3)
      .map(
        (ev) => `
        <div class="chat-route-row">
          <span class="chat-route-dot"></span>
          <div>
            <strong>${escapeHtml(ev.status)}</strong> &mdash; ${escapeHtml(ev.location)}
            <div class="chat-route-sub">${escapeHtml(formatDisplayDate(ev.date))}${ev.time ? ' &bull; ' + escapeHtml(formatDisplayTime(ev.time)) : ''}${ev.comment ? ' &bull; ' + escapeHtml(ev.comment) : ''}</div>
          </div>
        </div>`
      )
      .join('');

    return `
      <div class="chat-track-card">
        <div class="chat-track-head">
          <div>
            <small>Shipment Tracking #</small>
            <strong>${escapeHtml(d.tracking_number)}</strong>
          </div>
          <span class="pill-yellow">${escapeHtml(status)}</span>
        </div>
        <div class="chat-track-meta">
          <div><span>From:</span> <strong>${escapeHtml(d.sender || 'N/A')}</strong> (${escapeHtml(d.originating_country || 'USA')})</div>
          <div><span>To:</span> <strong>${escapeHtml(d.receiver || 'N/A')}</strong> &mdash; ${escapeHtml(destLine || d.destination_country || 'USA')}</div>
          <div><span>Cargo:</span> ${escapeHtml(d.item || 'Parcel')} &bull; ${escapeHtml(d.weight || 'N/A')}${d.courier ? ' &bull; ' + escapeHtml(d.courier) : ''}</div>
          <div><span>Est. Delivery:</span> <strong>${escapeHtml(formatDisplayDate(d.delivery_date))}</strong></div>
        </div>
        ${
          latestEventsHtml
            ? `<div class="chat-route-list"><div class="chat-route-title">Latest Route Updates</div>${latestEventsHtml}</div>`
            : ''
        }
        <div class="chat-track-actions">
          <button type="button" class="chat-card-btn" data-action="track:${escapeHtml(d.tracking_number)}">View Full Details</button>
          <button type="button" class="chat-card-btn chat-card-btn-ghost" data-action="modal:contact">Contact Support</button>
        </div>
      </div>
    `;
  }

  function buildChatVaultCardHtml(payload) {
    const v = payload.vault || {};
    const addr = payload.address || {};
    const alertStatus = isVaultAlertStatus(v.status);
    const addrLine = [addr.street, addr.city, addr.state, addr.zip_code, addr.country].filter(Boolean).join(', ');

    return `
      <div class="chat-track-card chat-vault-card">
        <div class="chat-track-head">
          <div>
            <small>Vault Custody Ref #</small>
            <strong>${escapeHtml(v.reference || 'N/A')}</strong>
          </div>
          <span class="vault-status-pill-sm ${alertStatus ? 'is-alert' : 'is-clear'}">${escapeHtml(v.status || 'VERIFIED')}</span>
        </div>
        <div class="chat-track-meta">
          <div><span>Depositor:</span> <strong>${escapeHtml(v.depositor || 'N/A')}</strong> (${escapeHtml(v.nationality || 'USA')})</div>
          <div><span>Next of Kin:</span> <strong>${escapeHtml(v.next_of_kin || 'N/A')}</strong> &bull; ${escapeHtml(v.purpose_of_deposit || '')}</div>
          <div><span>Asset:</span> <strong>${escapeHtml(v.item || 'N/A')}</strong> (${escapeHtml(v.description || '')}) &bull; ${escapeHtml(v.weight || '')} &bull; ${escapeHtml(v.quantity || '')}</div>
          <div><span>Purity / Assay #:</span> <strong>${escapeHtml(v.purity_fineness || 'N/A')}</strong> &bull; Cert #${escapeHtml(v.assay_certificate_number || 'N/A')}</div>
          <div><span>Current Value:</span> <strong>${escapeHtml(formatUsdAmount(v.current_value))}</strong> &bull; <span>Monthly Fee:</span> <strong>${escapeHtml(formatUsdAmount(v.fee_per_month))}</strong></div>
          <div><span>Debt Owed:</span> <strong style="color:${alertStatus ? '#e00000' : '#001996'};">${escapeHtml(formatUsdAmount(v.debt_owned))}</strong> &bull; <span>Next Due:</span> ${escapeHtml(formatDisplayDate(v.next_fee_due_date))}</div>
          <div><span>Deposit / Maturity:</span> ${escapeHtml(formatDisplayDate(v.date_of_deposit))} &rarr; ${escapeHtml(formatDisplayDate(v.date_of_maturity))}</div>
          ${addrLine ? `<div><span>Address:</span> ${escapeHtml(addrLine)}</div>` : ''}
        </div>
        <div class="chat-track-actions">
          <button type="button" class="chat-card-btn" data-action="vault:${escapeHtml(v.reference || '')}">View Full Vault Dossier</button>
          <button type="button" class="chat-card-btn chat-card-btn-ghost" data-action="modal:contact">Contact Vault Desk</button>
        </div>
      </div>
    `;
  }

  function buildChatInvalidCardHtml(code, message, kind) {
    const isVault = kind === 'vault';
    return `
      <div class="chat-track-card chat-track-invalid">
        <div class="chat-track-head">
          <strong style="color:#e00000;">${isVault ? 'Invalid Vault Reference' : 'Invalid Tracking Number'}</strong>
          <code>${escapeHtml(code)}</code>
        </div>
        <p class="chat-invalid-text">${escapeHtml(message || `No record matched "${code}". Please verify your number and try again.`)}</p>
        <div class="chat-track-actions">
          <button type="button" class="chat-card-btn" data-chat-prompt="${isVault ? 'Verify a vault' : 'Track a shipment'}">Try Another #</button>
          <button type="button" class="chat-card-btn chat-card-btn-ghost" data-action="modal:contact">Contact Support</button>
        </div>
      </div>
    `;
  }

  async function runChatLookup(intent) {
    chatAwaitingMode = null;
    const label = intent.kind === 'vault' || intent.kind === 'auto-vault-first' ? 'vault verification' : 'live tracking';
    const loadingBubble = appendChatHtml(
      `<div class="chat-loading-row"><span class="eg-spinner eg-spinner-sm"></span><span>Checking ${label} for <strong>${escapeHtml(intent.code)}</strong>&hellip;</span></div>`
    );

    if (intent.kind === 'vault') {
      const res = await fetchVaultVerification(intent.code);
      loadingBubble.classList.add('chat-bubble-card');
      loadingBubble.innerHTML = res.ok
        ? buildChatVaultCardHtml(res.payload)
        : buildChatInvalidCardHtml(intent.code, res.message, 'vault');
      chatMessages.scrollTop = chatMessages.scrollHeight;
      return;
    }

    if (intent.kind === 'auto-vault-first') {
      const vaultRes = await fetchVaultVerification(intent.code);
      if (vaultRes.ok) {
        loadingBubble.classList.add('chat-bubble-card');
        loadingBubble.innerHTML = buildChatVaultCardHtml(vaultRes.payload);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return;
      }
      // Fallback check against shipment tracking if not a vault number
      const shipRes = await fetchTrackingShipment(intent.code);
      loadingBubble.classList.add('chat-bubble-card');
      loadingBubble.innerHTML = shipRes.ok
        ? buildChatShipmentCardHtml(shipRes.payload)
        : buildChatInvalidCardHtml(intent.code, vaultRes.message, 'vault');
      chatMessages.scrollTop = chatMessages.scrollHeight;
      return;
    }

    const res = await fetchTrackingShipment(intent.code);
    loadingBubble.classList.add('chat-bubble-card');
    loadingBubble.innerHTML = res.ok
      ? buildChatShipmentCardHtml(res.payload)
      : buildChatInvalidCardHtml(intent.code, res.message, 'shipment');
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  async function respondToChat(msg) {
    const lower = msg.toLowerCase().trim();
    const intent = extractChatLookupIntent(msg);

    if (intent) {
      await runChatLookup(intent);
      return;
    }

    if (lower.includes('vault') || lower.includes('custody') || lower.includes('deposit') || lower.includes('assay')) {
      chatAwaitingMode = 'vault';
      appendChat('Please enter your Express Genie vault reference number and I will fetch your live custody, assay, and fee details right away.', 'bot');
      return;
    }

    if (lower.includes('track') || lower.includes('package') || lower.includes('shipment') || lower.includes('where is')) {
      chatAwaitingMode = 'shipment';
      appendChat('Please enter your Express Genie tracking number and I will fetch live shipment status right away.', 'bot');
      return;
    }

    chatAwaitingMode = null;

    if (lower.includes('hub') || lower.includes('hour') || lower.includes('location')) {
      appendChat('Our major U.S. Express Genie hubs (Atlanta HQ at 1425 Logistics Blvd, Memphis, Dallas, Chicago, Newark, Los Angeles) operate Mon–Fri 7:00 AM–9:00 PM with Saturday drop-off hours.', 'bot');
    } else if (lower.includes('quote') || lower.includes('rate') || lower.includes('freight') || lower.includes('price')) {
      appendChat('You can compare instant Next-Day Air, 2-Day Priority, and Nationwide Ground or LTL Freight rates by clicking "Get an Estimate" on the main toolbar!', 'bot');
    } else if (lower.includes('contact') || lower.includes('phone') || lower.includes('email') || lower.includes('address')) {
      appendChat('Express Genie Logistics Ltd., 1425 Logistics Boulevard, Atlanta Georgia 30303, United States. Call 765-271-4273 or email info@express-genie.com.', 'bot');
    } else {
      appendChat('Thanks for contacting Express Genie Logistics! Send a shipment tracking number or vault reference number for live status, or call 765-271-4273 / email info@express-genie.com.', 'bot');
    }
  }

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = chatInput.value.trim();
    if (!val) return;
    appendChat(val, 'user');
    chatInput.value = '';
    setTimeout(() => respondToChat(val), 180);
  });

  chatDrawer.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-chat-prompt]');
    if (!chip) return;
    const text = chip.dataset.chatPrompt;
    appendChat(text, 'user');
    setTimeout(() => respondToChat(text), 150);
  });

  /* --------------------------------------------------------------------------
     7. Global Declarative Action Router (data-action="...")
     -------------------------------------------------------------------------- */
  function dispatchAction(actionStr) {
    if (!actionStr) return;
    const colonIdx = actionStr.indexOf(':');
    const type = colonIdx > -1 ? actionStr.slice(0, colonIdx) : actionStr;
    const payload = colonIdx > -1 ? actionStr.slice(colonIdx + 1) : '';

    switch (type) {
      case 'modal':
        if (payload === 'shipNow') renderShipNowModal();
        else if (payload === 'estimate') renderEstimateModal();
        else if (payload === 'locations') renderLocationsModal();
        else if (payload === 'payBill') renderPayBillModal();
        else if (payload === 'businessAccount') renderBusinessAccountModal();
        else if (payload === 'newsletter') renderNewsletterModal();
        else if (payload === 'contact') renderContactModal();
        else if (payload === 'login') renderAuthModal('login');
        else if (payload === 'register') renderAuthModal('register');
        break;
      case 'nav':
        window.location.href = payload;
        break;
      case 'article':
        renderArticleModal(payload);
        break;
      case 'track':
        if (trackingInput) trackingInput.value = payload;
        openTrackingModal(payload);
        break;
      case 'vault':
        if (vaultResultSection && vaultResultContainer) {
          closeModal();
          verifyVaultOnPage(payload);
        } else {
          openVaultModal(payload);
        }
        break;
      case 'focus':
        if (payload === 'tracking') {
          closeHeaderPanels();
          toggleMobileDrawer(false);
          const trackEl = document.getElementById('trackSection');
          if (trackEl && trackingInput) {
            trackEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => trackingInput.focus(), 350);
          } else {
            window.location.href = 'index.html#trackSection';
          }
        }
        break;
      case 'scroll':
        closeHeaderPanels();
        toggleMobileDrawer(false);
        if (payload === 'news') {
          const el = document.getElementById('newsSection');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
          else window.location.href = 'index.html#newsSection';
        }
        if (payload === 'resources') {
          const el = document.getElementById('resourcesSection');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
          else window.location.href = 'index.html#resourcesSection';
        }
        break;
      case 'chat':
        closeHeaderPanels();
        toggleMobileDrawer(false);
        toggleChat(true);
        break;
      case 'toast':
        showToast(payload);
        break;
      default:
        break;
    }
  }

  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    if (target.tagName === 'A') e.preventDefault();
    dispatchAction(target.dataset.action);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeHeaderPanels();
      toggleMobileDrawer(false);
      toggleChat(false);
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"][data-action]')) {
      e.preventDefault();
      dispatchAction(e.target.dataset.action);
    }
  });
  // Auto-track or auto-verify from URL query params
  const urlParams = new URLSearchParams(window.location.search);
  const initialVault = urlParams.get('vault') || urlParams.get('ref') || urlParams.get('reference');
  const initialTrack = urlParams.get('tracking') || urlParams.get('track') || urlParams.get('tracking_number') || urlParams.get('id');
  if (initialVault) {
    if (vaultResultSection && vaultResultContainer) {
      verifyVaultOnPage(initialVault);
    } else {
      openVaultModal(initialVault);
    }
  } else if (initialTrack) {
    openTrackingModal(initialTrack);
  }
})();
