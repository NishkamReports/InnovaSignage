/**
 * Innova Signage - Core UI Interactions, Navigation, FAQ Accordion & Quote Form Validation
 */
function initSiteInteractions() {
  const header = document.getElementById('siteHeader');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const primaryNav = document.getElementById('primaryNav');
  const backToTop = document.getElementById('backToTopBtn');

  // Sticky Header & Back to Top visibility
  function handleScroll() {
    if (header && !header.classList.contains('solid-header')) {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
    if (backToTop) {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile Menu Toggle
  if (mobileBtn && primaryNav) {
    mobileBtn.addEventListener('click', function () {
      const isOpen = primaryNav.classList.toggle('open');
      this.setAttribute('aria-expanded', String(isOpen));
      this.innerHTML = isOpen ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>';
    });
  }

  // Accessible Dropdown Toggles (Keyboard & Mobile)
  const dropdownTriggers = document.querySelectorAll('.dropdown-trigger');
  dropdownTriggers.forEach(trigger => {
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      const parent = this.closest('.nav-item-dropdown');
      const wasOpen = parent.classList.contains('open');
      document.querySelectorAll('.nav-item-dropdown').forEach(d => {
        d.classList.remove('open');
        d.querySelector('.dropdown-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        parent.classList.add('open');
        this.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav-item-dropdown')) {
      document.querySelectorAll('.nav-item-dropdown').forEach(d => {
        d.classList.remove('open');
        d.querySelector('.dropdown-trigger')?.setAttribute('aria-expanded', 'false');
      });
    }
  });
}

document.addEventListener('componentsLoaded', initSiteInteractions);

document.addEventListener('DOMContentLoaded', function () {
  // FAQ Accordion
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', function () {
      const item = this.closest('.faq-item');
      const isOpen = item.classList.toggle('active');
      this.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => obs.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('revealed'));
  }

  // Quote & Contact Form Client-Side Validation & Integration Hook
  const quoteForm = document.getElementById('quoteRequestForm');
  if (quoteForm) {
    const fileInput = document.getElementById('projectFiles');
    const fileFeedback = document.getElementById('fileListFeedback');

    if (fileInput && fileFeedback) {
      fileInput.addEventListener('change', function () {
        if (this.files && this.files.length > 0) {
          const names = Array.from(this.files).map(f => `${f.name} (${Math.round(f.size / 1024)} KB)`).join(', ');
          fileFeedback.textContent = `Selected file(s): ${names}`;
        } else {
          fileFeedback.textContent = '';
        }
      });
    }

    quoteForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const statusBox = document.getElementById('formStatusMessage');
      if (!quoteForm.checkValidity()) {
        quoteForm.classList.add('was-validated');
        statusBox.innerHTML = `
          <div class="alert alert-danger d-flex align-items-center gap-2" role="alert">
            <i class="bi bi-exclamation-triangle-fill"></i>
            <div>Please complete all required fields highlighted above before submitting your signage enquiry.</div>
          </div>`;
        return;
      }

      quoteForm.classList.add('was-validated');
      const submitBtn = document.getElementById('quoteSubmitBtn');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Validating Enquiry...';

      // Collect structured payload ready for backend API (Google Apps Script, Azure Function, or Formspree/SMTP)
      const formData = new FormData(quoteForm);
      const payload = Object.fromEntries(formData.entries());

      /**
       * BACKEND INTEGRATION POINT:
       * Replace the simulated check below with a fetch() POST to your production endpoint:
       *   const ENDPOINT_URL = 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec';
       *   // or Azure Function: 'https://your-app.azurewebsites.net/api/submitSignageQuote'
       *   const res = await fetch(ENDPOINT_URL, { method: 'POST', body: formData });
       */
      await new Promise(resolve => setTimeout(resolve, 600));

      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;

      statusBox.innerHTML = `
        <div class="alert alert-warning border-start border-4 border-warning" role="alert">
          <h4 class="h6 fw-bold mb-1"><i class="bi bi-check-circle-fill text-success me-1"></i> Frontend Validation Passed — Backend Endpoint Ready</h4>
          <p class="mb-2 small">Thank you, <strong>${payload.customerName || 'Valued Client'}</strong>. Your signage project specifications for <strong>${payload.projectType || 'Commercial Signage'}</strong> have been validated on the client side.</p>
          <p class="mb-0 small text-muted"><strong>Developer Note:</strong> This static build does not transmit emails until connected to your live endpoint (Google Apps Script, Azure Function, or Email API) in <code>assets/js/main.js</code>.</p>
        </div>`;
    });
  }
});
