/**
 * Innova Signage - Shared Reusable Header, Footer & Navigation Component
 * Works reliably across root and nested directories (/services/, /industries/, /blog/)
 * on any static HTTP server without breaking relative links.
 */
(function () {
  function getBasePath() {
    const path = window.location.pathname;
    if (path.includes('/services/') || path.includes('/industries/') || path.includes('/blog/')) {
      return '../';
    }
    return './';
  }

  function getCurrentPage() {
    const path = window.location.pathname;
    const parts = path.split('/').filter(Boolean);
    if (parts.length === 0) return 'index.html';
    const last = parts[parts.length - 1];
    return last.endsWith('.html') ? last : 'index.html';
  }

  const base = getBasePath();
  const current = getCurrentPage();
  const isHome = current === 'index.html' && base === './';

  const serviceLinks = [
    { href: 'services.html', label: 'All Signage Services' },
    { divider: true },
    { href: 'services/exterior-signage.html', label: 'Exterior Signage' },
    { href: 'services/interior-signage.html', label: 'Interior Signage' },
    { href: 'services/channel-letters.html', label: 'Channel Letter Signs' },
    { href: 'services/illuminated-signs.html', label: 'Illuminated Signs' },
    { href: 'services/dimensional-signs.html', label: '3D & Dimensional Signs' },
    { href: 'services/pylon-signs.html', label: 'Pylon & Monument Signs' },
    { href: 'services/architectural-signage.html', label: 'Architectural Signage' },
    { href: 'services/wayfinding.html', label: 'Wayfinding & Directional' },
    { href: 'services/window-graphics.html', label: 'Window Graphics' }
  ];

  const industryLinks = [
    { href: 'industries.html', label: 'All Industries Served' },
    { divider: true },
    { href: 'industries/retail-signage.html', label: 'Retail Signage' },
    { href: 'industries/restaurant-signage.html', label: 'Restaurant & Hospitality' },
    { href: 'industries/corporate-signage.html', label: 'Corporate Offices' },
    { href: 'industries/healthcare-signage.html', label: 'Healthcare Facilities' },
    { href: 'industries/education-signage.html', label: 'Educational Institutions' },
    { href: 'industries/franchise-signage.html', label: 'Franchise Businesses' }
  ];

  function renderDropdownItems(items) {
    return items.map(item => {
      if (item.divider) return '<li class="dropdown-divider" role="separator"></li>';
      const fileName = item.href.split('/').pop();
      const activeClass = current === fileName ? 'active' : '';
      return `<li><a href="${base}${item.href}" class="${activeClass}">${item.label}</a></li>`;
    }).join('');
  }

  const isServiceActive = serviceLinks.some(s => s.href && s.href.endsWith(current));
  const isIndustryActive = industryLinks.some(i => i.href && i.href.endsWith(current));

  const headerHTML = `
    <a href="#main-content" class="skip-link">Skip to main content</a>
    <header class="site-header ${isHome ? '' : 'solid-header'}" id="siteHeader">
      <div class="container">
        <div class="d-flex align-items-center justify-content-between">
          <a href="${base}index.html" class="navbar-brand-logo" aria-label="Innova Signage Home">
            <span class="brand-mark" aria-hidden="true">CS</span>
            <span>Innova Signage</span>
          </a>

          <button class="mobile-toggle" id="mobileMenuBtn" aria-expanded="false" aria-controls="primaryNav" aria-label="Toggle navigation menu">
            <i class="bi bi-list"></i>
          </button>

          <div class="nav-collapse d-lg-flex align-items-lg-center gap-lg-4" id="primaryNav">
            <nav aria-label="Primary Navigation">
              <ul class="nav-menu">
                <li><a href="${base}index.html" class="nav-link-item ${isHome ? 'active' : ''}">Home</a></li>
                <li><a href="${base}about.html" class="nav-link-item ${current === 'about.html' ? 'active' : ''}">About</a></li>
                <li class="nav-item-dropdown">
                  <button type="button" class="nav-link-item dropdown-trigger ${isServiceActive ? 'active' : ''}" aria-expanded="false" aria-haspopup="true">
                    Services <i class="bi bi-chevron-down small"></i>
                  </button>
                  <ul class="dropdown-panel" role="menu">
                    ${renderDropdownItems(serviceLinks)}
                  </ul>
                </li>
                <li class="nav-item-dropdown">
                  <button type="button" class="nav-link-item dropdown-trigger ${isIndustryActive ? 'active' : ''}" aria-expanded="false" aria-haspopup="true">
                    Industries <i class="bi bi-chevron-down small"></i>
                  </button>
                  <ul class="dropdown-panel" role="menu">
                    ${renderDropdownItems(industryLinks)}
                  </ul>
                </li>
                <li><a href="${base}portfolio.html" class="nav-link-item ${current === 'portfolio.html' ? 'active' : ''}">Portfolio</a></li>
                <li><a href="${base}process.html" class="nav-link-item ${current === 'process.html' ? 'active' : ''}">Our Process</a></li>
                <li><a href="${base}blog.html" class="nav-link-item ${current === 'blog.html' ? 'active' : ''}">Insights</a></li>
                <li><a href="${base}contact.html" class="nav-link-item ${current === 'contact.html' ? 'active' : ''}">Contact</a></li>
              </ul>
            </nav>
            <div class="mt-2 mt-lg-0">
              <a href="${base}contact.html" class="btn-brand">Request a Quote</a>
            </div>
          </div>
        </div>
      </div>
    </header>
  `;

  const footerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="row g-4 g-lg-5">
          <div class="col-lg-4">
            <a href="${base}index.html" class="navbar-brand-logo text-white mb-3">
              <span class="brand-mark">CS</span>
              <span>Innova Signage</span>
            </a>
            <p class="mb-4">Signage Designed to Define Your Brand. Dedicated commercial signage partner delivering architectural exterior signage, custom channel letters, illuminated displays, and interior brand environments across [CITY / REGION / COUNTRY].</p>
            <a href="${base}contact.html" class="btn-brand mb-4">Request a Quote</a>
            <div class="d-flex gap-3">
              <a href="#linkedin" class="text-white fs-5" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
              <a href="#instagram" class="text-white fs-5" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
              <a href="#facebook" class="text-white fs-5" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
            </div>
          </div>

          <div class="col-6 col-md-4 col-lg-2">
            <h3 class="footer-heading">Company</h3>
            <ul class="footer-links">
              <li><a href="${base}index.html">Home</a></li>
              <li><a href="${base}about.html">About Us</a></li>
              <li><a href="${base}portfolio.html">Project Portfolio</a></li>
              <li><a href="${base}process.html">Our Process</a></li>
              <li><a href="${base}blog.html">Insights & Articles</a></li>
              <li><a href="${base}contact.html">Contact & Quote</a></li>
            </ul>
          </div>

          <div class="col-6 col-md-4 col-lg-3">
            <h3 class="footer-heading">Signage Solutions</h3>
            <ul class="footer-links">
              <li><a href="${base}services/exterior-signage.html">Exterior Signage</a></li>
              <li><a href="${base}services/interior-signage.html">Interior Signage</a></li>
              <li><a href="${base}services/channel-letters.html">Channel Letter Signs</a></li>
              <li><a href="${base}services/illuminated-signs.html">Illuminated Signs</a></li>
              <li><a href="${base}services/dimensional-signs.html">3D & Dimensional Signs</a></li>
              <li><a href="${base}services/pylon-signs.html">Pylon & Monument Signs</a></li>
              <li><a href="${base}services/architectural-signage.html">Architectural Signage</a></li>
              <li><a href="${base}services/wayfinding.html">Wayfinding & Directional</a></li>
              <li><a href="${base}services/window-graphics.html">Window Graphics</a></li>
            </ul>
          </div>

          <div class="col-md-4 col-lg-3">
            <h3 class="footer-heading">Industries & Contact</h3>
            <ul class="footer-links mb-4">
              <li><a href="${base}industries/retail-signage.html">Retail & Shopping Centres</a></li>
              <li><a href="${base}industries/restaurant-signage.html">Restaurants & Hospitality</a></li>
              <li><a href="${base}industries/corporate-signage.html">Corporate Offices</a></li>
              <li><a href="${base}industries/healthcare-signage.html">Healthcare Facilities</a></li>
              <li><a href="${base}industries/education-signage.html">Educational Institutions</a></li>
              <li><a href="${base}industries/franchise-signage.html">Franchise Rollouts</a></li>
            </ul>
            <ul class="footer-links small">
              <li><i class="bi bi-geo-alt text-warning me-2"></i>[STREET ADDRESS], [CITY / REGION / COUNTRY]</li>
              <li><i class="bi bi-telephone text-warning me-2"></i><a href="tel:+10000000000">[PHONE NUMBER]</a></li>
              <li><i class="bi bi-envelope text-warning me-2"></i><a href="mailto:quotes@companydomain.com">[EMAIL ADDRESS]</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <p class="mb-0">&copy; <span id="currentYear">2026</span> Innova Signage. All rights reserved.</p>
          <div class="d-flex gap-4">
            <a href="${base}contact.html#privacy" class="text-light-muted">Privacy Policy</a>
            <a href="${base}sitemap.xml" class="text-light-muted">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>

    <button type="button" class="back-to-top" id="backToTopBtn" aria-label="Back to top">
      <i class="bi bi-arrow-up"></i>
    </button>
  `;

  document.addEventListener('DOMContentLoaded', function () {
    const headerMount = document.getElementById('header-placeholder');
    const footerMount = document.getElementById('footer-placeholder');
    if (headerMount) headerMount.innerHTML = headerHTML;
    if (footerMount) footerMount.innerHTML = footerHTML;

    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    document.dispatchEvent(new CustomEvent('componentsLoaded'));
  });
})();
