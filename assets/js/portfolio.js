/**
 * Innova Signage - Portfolio Data, Category Filtering & Interactive Lightbox
 */
window.SIGNAGE_PORTFOLIO = [
  {
    id: 'proj-01',
    title: 'Halo-Lit Brushed Aluminum Channel Letters',
    category: 'channel-letters',
    categoryLabel: 'Channel Letters',
    industry: 'Corporate Office',
    location: '[CITY / REGION]',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    description: 'Precision-engineered reverse-lit brushed stainless channel letters mounted on an architectural granite facade with warm 3000K LED halo illumination.'
  },
  {
    id: 'proj-02',
    title: 'Flagship Retail Illuminated Storefront Fascia',
    category: 'exterior',
    categoryLabel: 'Exterior Signage',
    industry: 'Retail',
    location: '[CITY / REGION]',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    description: 'High-impact face-lit acrylic channel letters paired with a custom matte-black aluminum raceway and perimeter architectural accent lighting.'
  },
  {
    id: 'proj-03',
    title: 'Executive Lobby 3D Dimensional Brand Wall',
    category: 'interior',
    categoryLabel: 'Interior Signage',
    industry: 'Corporate Office',
    location: '[CITY / REGION]',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    description: 'Pin-mounted brushed brass and painted acrylic dimensional lettering installed over acoustic slatted wood paneling in a headquarters reception.'
  },
  {
    id: 'proj-04',
    title: 'Multi-Tenant Commercial Plaza Pylon Sign',
    category: 'pylon',
    categoryLabel: 'Pylon & Monument',
    industry: 'Shopping Centre',
    location: '[CITY / REGION]',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    description: '24-foot double-sided illuminated architectural pylon featuring routed aluminum tenant cabinets and high-efficiency internal LED modules.'
  },
  {
    id: 'proj-05',
    title: 'Medical Campus ADA Wayfinding & Directory System',
    category: 'wayfinding',
    categoryLabel: 'Wayfinding',
    industry: 'Healthcare',
    location: '[CITY / REGION]',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
    description: 'Comprehensive interior and exterior directional signage program with tactile Braille room plaques, suspended corridor blades, and campus totems.'
  },
  {
    id: 'proj-06',
    title: 'Artisanal Restaurant Blade Sign & Window Graphics',
    category: 'illuminated',
    categoryLabel: 'Illuminated Signs',
    industry: 'Hospitality',
    location: '[CITY / REGION]',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    description: 'Double-sided projecting LED blade sign complemented by frosted architectural window privacy film and gold-leaf storefront typography.'
  },
  {
    id: 'proj-07',
    title: 'University Innovation Hub Architectural Identity',
    category: 'architectural',
    categoryLabel: 'Architectural Signage',
    industry: 'Education',
    location: '[CITY / REGION]',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80',
    description: 'Large-scale exterior corten steel and illuminated dimensional letters integrated directly into the building canopy structure.'
  },
  {
    id: 'proj-08',
    title: 'National QSR Franchise Storefront Package',
    category: 'channel-letters',
    categoryLabel: 'Channel Letters',
    industry: 'Franchise',
    location: '[CITY / REGION]',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    description: 'Standardized multi-location exterior channel letter system, drive-thru clearance bars, and perforated window graphics delivered on schedule.'
  },
  {
    id: 'proj-09',
    title: 'Corporate Tower Frosted Glass Conference Branding',
    category: 'window',
    categoryLabel: 'Window Graphics',
    industry: 'Corporate Office',
    location: '[CITY / REGION]',
    image: 'https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=1200&q=80',
    description: 'Custom-cut dusted crystal vinyl architectural privacy bands and dimensional glass-mounted suite identifiers across four floors.'
  }
];

document.addEventListener('DOMContentLoaded', function () {
  const grid = document.getElementById('portfolioGrid');
  const filterBtns = document.querySelectorAll('[data-filter]');
  let currentFiltered = [...window.SIGNAGE_PORTFOLIO];
  let activeIndex = 0;

  function renderPortfolio(items) {
    if (!grid) return;
    if (items.length === 0) {
      grid.innerHTML = '<div class="col-12 text-center py-5"><p class="text-muted">No projects found in this category.</p></div>';
      return;
    }
    grid.innerHTML = items.map((item, idx) => `
      <div class="col-md-6 col-lg-4 portfolio-item" data-category="${item.category}">
        <article class="portfolio-card">
          <div class="portfolio-thumb" role="button" tabindex="0" aria-label="Inspect ${item.title}" data-lightbox-idx="${idx}">
            <img src="${item.image}" alt="${item.title} - ${item.industry}" loading="lazy">
            <span class="portfolio-zoom-badge" aria-hidden="true"><i class="bi bi-arrows-fullscreen"></i></span>
          </div>
          <div class="solution-card-body">
            <div class="portfolio-meta-tags">
              <span class="badge-tag badge-tag-accent">${item.categoryLabel}</span>
              <span class="badge-tag">${item.industry}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <button type="button" class="btn btn-link p-0 card-link-arrow text-start" data-lightbox-idx="${idx}">
              View Project Details <i class="bi bi-arrow-right"></i>
            </button>
          </div>
        </article>
      </div>
    `).join('');
  }

  if (grid) {
    renderPortfolio(currentFiltered);

    filterBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        filterBtns.forEach(b => {
          b.classList.remove('btn-primary-dark');
          b.classList.add('btn-outline-dark');
        });
        this.classList.remove('btn-outline-dark');
        this.classList.add('btn-primary-dark');

        const filter = this.getAttribute('data-filter');
        currentFiltered = filter === 'all'
          ? [...window.SIGNAGE_PORTFOLIO]
          : window.SIGNAGE_PORTFOLIO.filter(p => p.category === filter);
        renderPortfolio(currentFiltered);
      });
    });
  }

  // Lightbox setup
  const modal = document.getElementById('portfolioLightbox');
  if (modal) {
    const lbImg = document.getElementById('lbImage');
    const lbTitle = document.getElementById('lbTitle');
    const lbMeta = document.getElementById('lbMeta');
    const lbDesc = document.getElementById('lbDesc');

    function openLightbox(index) {
      activeIndex = (index + currentFiltered.length) % currentFiltered.length;
      const item = currentFiltered[activeIndex];
      if (!item) return;
      lbImg.src = item.image;
      lbImg.alt = item.title;
      lbTitle.textContent = item.title;
      lbMeta.textContent = `${item.categoryLabel} • ${item.industry} • ${item.location}`;
      lbDesc.textContent = item.description;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }

    document.addEventListener('click', function (e) {
      const trigger = e.target.closest('[data-lightbox-idx]');
      if (trigger) {
        const idx = parseInt(trigger.getAttribute('data-lightbox-idx'), 10);
        openLightbox(idx);
      }
      if (e.target === modal) closeLightbox();
    });

    document.getElementById('lbClose')?.addEventListener('click', closeLightbox);
    document.getElementById('lbPrev')?.addEventListener('click', () => openLightbox(activeIndex - 1));
    document.getElementById('lbNext')?.addEventListener('click', () => openLightbox(activeIndex + 1));

    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox(activeIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(activeIndex + 1);
    });
  }
});
