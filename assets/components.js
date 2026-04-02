/**
 * components.js
 * Shared header, footer, and page logic for Ali Hassan's Portfolio.
 * Include this on every page and call: initPage({ active: 'projects' })
 *
 * Options:
 *   active  — string matching a nav-link href fragment (e.g. 'projects', 'about')
 *   isHome  — boolean: true on index.html (enables section-based active-link observer)
 */

(function () {

  /* ─── CONFIG ─────────────────────────────────────────── */
  const CONFIG = {
    name:      'Ali Hassan',
    logoSrc:   'media/logo.png',
    logoAlt:   'Ali Hassan Logo',
    year:      new Date().getFullYear(),
    email:     'alihassan.dev.uae@email.com',
    linkedin:  'https://linkedin.com/in/alihassan-in',
    github:    'https://github.com/alihassan',
  };

  /* ─── SVG ICONS ──────────────────────────────────────── */
  const ICON_GITHUB   = `<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`;
  const ICON_LINKEDIN = `<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`;
  const ICON_EMAIL    = `<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>`;

  /* ─── HEADER HTML ────────────────────────────────────── */
  function buildHeader(opts) {
    const homePrefix = opts.isHome ? '' : 'index.html';

    // On the home page, links are anchor-only; on project pages, they include index.html
    const link = (hash) => opts.isHome ? hash : `index.html${hash}`;

    return `
    <!-- MOBILE MENU -->
    <div class="mobile-menu" id="mobileMenu">
      ${opts.isHome
        ? `<a href="#about"      onclick="closeMobile()">About</a>
           <a href="#skills"     onclick="closeMobile()">Skills</a>
           <a href="#projects"   onclick="closeMobile()">Projects</a>
           <a href="#experience" onclick="closeMobile()">Experience</a>
           <a href="#services"   onclick="closeMobile()">Services</a>
           <a href="#contact"    onclick="closeMobile()">Contact</a>`
        : `<a href="index.html"           onclick="closeMobile()">Home</a>
           <a href="index.html#projects"  onclick="closeMobile()">Projects</a>
           <a href="index.html#about"     onclick="closeMobile()">About</a>
           <a href="index.html#contact"   onclick="closeMobile()">Contact</a>`
      }
    </div>

    <!-- NAVIGATION -->
    <nav id="nav">
      <div class="container">
        <div class="nav-inner">
          <a href="${homePrefix || 'index.html'}" class="nav-logo">
            <img src="${opts.isHome ? 'media/logo.png' : 'media/logo.png'}" alt="${CONFIG.logoAlt}" class="nav-logo-img" width="200" />
          </a>
          <ul class="nav-links">
            <li><a href="${link('#about')}"${opts.active === 'about' ? ' class="active"' : ''}>About</a></li>
            <li><a href="${link('#skills')}"${opts.active === 'skills' ? ' class="active"' : ''}>Skills</a></li>
            <li><a href="${link('#projects')}"${opts.active === 'projects' ? ' class="active"' : ''}>Projects</a></li>
            <li><a href="${link('#experience')}"${opts.active === 'experience' ? ' class="active"' : ''}>Experience</a></li>
            <li><a href="${link('#services')}"${opts.active === 'services' ? ' class="active"' : ''}>Services</a></li>
            <li><a href="${link('#contact')}" class="nav-cta">Contact</a></li>
          </ul>
          <div class="hamburger" id="hamburger" onclick="toggleMobile()">
            <span></span><span></span><span></span>
          </div>
        </div>
      </div>
    </nav>`;
  }

  /* ─── FOOTER HTML ────────────────────────────────────── */
  function buildFooter() {
    return `
    <footer>
      <div class="container">
        <div class="footer-inner">
          <div class="footer-logo">Ali Hassan</div>
          <div class="footer-copy">© ${CONFIG.year} ${CONFIG.name}. All rights reserved.</div>
          <div class="footer-links">
            <!-- <a href="${CONFIG.github}"   target="_blank" title="GitHub">${ICON_GITHUB}</a> -->
            <a href="${CONFIG.linkedin}" target="_blank" title="LinkedIn">${ICON_LINKEDIN}</a>
            <a href="mailto:${CONFIG.email}"            title="Email">${ICON_EMAIL}</a>
          </div>
        </div>
      </div>
    </footer>
    <button id="top-btn" onclick="scrollToTop()" title="Back to top">↑</button>`;
  }

  /* ─── SHARED JS BEHAVIOURS ───────────────────────────── */
  function initBehaviours(opts) {
    const nav = document.getElementById('nav');

    // Scroll: nav style + top-btn visibility
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
      const btn = document.getElementById('top-btn');
      if (btn) btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    // Scroll reveal
    const ro = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); ro.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => ro.observe(el));

    // Hero section reveals instantly
    setTimeout(() => {
      document.querySelectorAll('#hero .reveal, .proj-hero .reveal').forEach(el => el.classList.add('visible'));
    }, 120);

    // Section-based active nav (home page only)
    if (opts.isHome) {
      const sections  = document.querySelectorAll('section[id]');
      const navLinks  = document.querySelectorAll('.nav-links a');
      const secObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            navLinks.forEach(l => l.classList.remove('active'));
            const a = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
            if (a) a.classList.add('active');
          }
        });
      }, { threshold: 0.4 });
      sections.forEach(s => secObs.observe(s));
    }
  }

  /* ─── PUBLIC FUNCTIONS (window scope) ───────────────── */
  window.toggleMobile = function () {
    const m = document.getElementById('mobileMenu');
    const h = document.getElementById('hamburger');
    m.classList.toggle('open');
    h.classList.toggle('open');
    document.body.style.overflow = m.classList.contains('open') ? 'hidden' : '';
  };

  window.closeMobile = function () {
    document.getElementById('mobileMenu').classList.remove('open');
    document.getElementById('hamburger').classList.remove('open');
    document.body.style.overflow = '';
  };

  window.scrollToTop = function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* ─── ENTRY POINT ────────────────────────────────────── */
  window.initPage = function (opts) {
    opts = opts || {};
    opts.isHome  = !!opts.isHome;
    opts.active  = opts.active || '';

    document.addEventListener('DOMContentLoaded', function () {
      // Inject header before <body>'s first child
      const headerDiv = document.createElement('div');
      headerDiv.innerHTML = buildHeader(opts);
      document.body.insertBefore(headerDiv, document.body.firstChild);

      // Inject footer (before closing body tag via appendChild)
      const footerDiv = document.createElement('div');
      footerDiv.innerHTML = buildFooter();
      document.body.appendChild(footerDiv);

      // Wire up behaviours
      initBehaviours(opts);
    });
  };
})();

  /* ─── OPTIONAL: PAGE-SPECIFIC LOGIC ────────────────────── */
  let sliderImages = [];
  let currentIndex = 0;
  let sliderImgElement = null;

  function initSlider(imageArray, imageElementId) {
    sliderImages = imageArray;
    currentIndex = 0;
    sliderImgElement = document.getElementById(imageElementId);

    if (sliderImages.length > 0) {
      sliderImgElement.src = sliderImages[0];
    }
  }

  function showImage(index) {
    sliderImgElement.src = sliderImages[index];
  }

  function nextImage() {
    currentIndex = (currentIndex + 1) % sliderImages.length;
    showImage(currentIndex);
  }

  function prevImage() {
    currentIndex = (currentIndex - 1 + sliderImages.length) % sliderImages.length;
    showImage(currentIndex);
  }