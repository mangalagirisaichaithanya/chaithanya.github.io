/**
 * Net Desire Technologies — Site Engine v3
 * Real logo · PHP links · 7-item nav · Multi-level Products dropdown
 */

function getRootPath() {
  // Determine ROOT by reading this script's own relative src attribute.
  // Root pages use:    assets/js/site.js        → ROOT = ''
  // Sub-pages use:     ../../assets/js/site.js  → ROOT = '../../'
  // This works because document.scripts contains all <script> tags, including
  // deferred ones, when DOMContentLoaded fires.
  const scripts = document.querySelectorAll('script[src]');
  for (var i = 0; i < scripts.length; i++) {
    var src = scripts[i].getAttribute('src');
    if (src && src.indexOf('site.js') !== -1) {
      var parts = src.split('/');
      var count = 0;
      for (var j = 0; j < parts.length; j++) {
        if (parts[j] === '..') count++;
      }
      return count > 0 ? '../'.repeat(count) : '';
    }
  }
  // Fallback: count directory depth from URL pathname
  var dirPath = window.location.pathname;
  // strip filename
  dirPath = dirPath.substring(0, dirPath.lastIndexOf('/'));
  var segs = dirPath.split('/').filter(function(s){ return s.length > 0; });
  var markers = ['net_desire_technologies', 'netdesire', 'nd_premium', 'public_html', 'htdocs', 'www'];
  var rootIdx = -1;
  for (var k = 0; k < markers.length; k++) {
    var idx = segs.indexOf(markers[k]);
    if (idx !== -1) { rootIdx = idx; break; }
  }
  var depth = rootIdx >= 0 ? segs.length - rootIdx - 1 : 0;
  return depth > 0 ? '../'.repeat(depth) : '';
}
const ROOT = getRootPath();

function logoHTML() {
  return `<a href="${ROOT}index.php" class="site-logo">
    <img src="${ROOT}assets/img/logo-new.png" alt="Net Desire Technologies" class="logo-img">
  </a>`;
}

const HEADER_HTML = `
<div class="container">
  <div class="header-inner">
    ${logoHTML()}
    <nav class="main-nav" aria-label="Main navigation">
      <div class="nav-item"><a href="${ROOT}index.php" class="nav-link" data-page="home">Home</a></div>
      <div class="nav-item"><a href="${ROOT}about.php" class="nav-link" data-page="about">About</a></div>
      <div class="nav-item"><a href="${ROOT}services.php" class="nav-link" data-page="services">Services</a></div>
      <div class="nav-item"><a href="${ROOT}solutions.php" class="nav-link" data-page="solutions">Solutions</a></div>
      <div class="nav-item has-dropdown">
        <a href="${ROOT}products.php" class="nav-link" data-page="products">
          Products
          <svg class="nav-arrow" viewBox="0 0 12 8" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 1l5 5 5-5"/></svg>
        </a>
        <div class="nav-dropdown nav-dropdown--mega" role="menu">
          <div class="dd-group">
            <div class="dd-group-header">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>
              Backup Solutions
            </div>
            <a href="${ROOT}products/backup/acronis.php" class="dropdown-link" role="menuitem"><span class="dd-dot dd-dot--blue"></span>Acronis</a>
            <a href="${ROOT}products/backup/veeam.php" class="dropdown-link" role="menuitem"><span class="dd-dot dd-dot--blue"></span>Veeam</a>
            <a href="${ROOT}products/backup/veritas.php" class="dropdown-link" role="menuitem"><span class="dd-dot dd-dot--blue"></span>Veritas</a>
          </div>
          <div class="dd-divider-v"></div>
          <div class="dd-group">
            <div class="dd-group-header">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>
              Storage Solutions
            </div>
            <a href="${ROOT}products/storage/synology.php" class="dropdown-link" role="menuitem"><span class="dd-dot dd-dot--gold"></span>Synology</a>
            <a href="${ROOT}products/storage/qnap.php" class="dropdown-link" role="menuitem"><span class="dd-dot dd-dot--gold"></span>QNAP</a>
          </div>
        </div>
      </div>
      <div class="nav-item"><a href="${ROOT}team.php" class="nav-link" data-page="team">Leadership</a></div>
      <div class="nav-item"><a href="${ROOT}contact.php" class="nav-link" data-page="contact">Contact</a></div>
    </nav>
    <div class="nav-cta">
      <a href="tel:+97100000000" class="nav-phone-link hide-mobile">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013 10.92a2 2 0 012-2.18h3a2 2 0 012 1.72c.127.96.361 1.9.7 2.81a2 2 0 01-.45 2.11L9.91 16a16 16 0 006.09 6.09l1.27-.73a2 2 0 012.11-.45c.907.34 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
        +971 &bull;&bull;&bull; &bull;&bull;&bull;&bull;
      </a>
      <a href="${ROOT}contact.php" class="btn btn-gold btn-sm">
        Get Consultation
        <svg class="btn-arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 7h10M8 3l4 4-4 4"/></svg>
      </a>
      <button class="hamburger" id="hamburgerBtn" aria-label="Open menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</div>
<div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
  <div class="drawer-overlay" id="drawerOverlay"></div>
  <div class="drawer-panel">
    <div class="drawer-header">
      <a href="${ROOT}index.php"><img src="${ROOT}assets/img/logo-new.png" alt="Net Desire Technologies" style="height:44px;width:auto;mix-blend-mode:screen;"></a>
      <button class="drawer-close" id="drawerClose" aria-label="Close menu">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3l14 14M17 3L3 17"/></svg>
      </button>
    </div>
    <nav class="drawer-nav">
      <a href="${ROOT}index.php" class="drawer-nav-link" data-page="home">Home</a>
      <a href="${ROOT}about.php" class="drawer-nav-link" data-page="about">About</a>
      <a href="${ROOT}services.php" class="drawer-nav-link" data-page="services">Services</a>
      <a href="${ROOT}solutions.php" class="drawer-nav-link" data-page="solutions">Solutions</a>
      <div class="drawer-accordion">
        <button class="drawer-acc-trigger" aria-expanded="false">
          Products
          <svg class="acc-arrow" width="14" height="14" viewBox="0 0 14 10" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 1l6 6 6-6"/></svg>
        </button>
        <div class="drawer-acc-body" style="max-height:0;overflow:hidden;transition:max-height 0.3s ease;">
          <div class="drawer-sub-group">
            <div class="drawer-sub-label">Backup Solutions</div>
            <a href="${ROOT}products/backup/acronis.php" class="drawer-sub-link">Acronis</a>
            <a href="${ROOT}products/backup/veeam.php" class="drawer-sub-link">Veeam</a>
            <a href="${ROOT}products/backup/veritas.php" class="drawer-sub-link">Veritas</a>
          </div>
          <div class="drawer-sub-group">
            <div class="drawer-sub-label">Storage Solutions</div>
            <a href="${ROOT}products/storage/synology.php" class="drawer-sub-link">Synology</a>
            <a href="${ROOT}products/storage/qnap.php" class="drawer-sub-link">QNAP</a>
          </div>
        </div>
      </div>
      <a href="${ROOT}team.php" class="drawer-nav-link" data-page="team">Leadership</a>
      <a href="${ROOT}contact.php" class="drawer-nav-link" data-page="contact">Contact</a>
    </nav>
    <div class="drawer-footer">
      <a href="${ROOT}contact.php" class="btn btn-gold" style="width:100%;justify-content:center;">Get Free Consultation</a>
    </div>
  </div>
</div>
`;

const FOOTER_HTML = `
<div class="container">
  <div class="footer-top">
    <div class="footer-brand">
      <a href="${ROOT}index.php"><img src="${ROOT}assets/img/logo-new.png" alt="Net Desire Technologies" style="height:56px;width:auto;margin-bottom:16px;mix-blend-mode:screen;"></a>
      <p>Trusted IT solutions provider and Value Added Reseller empowering UAE businesses with secure, scalable, and future-ready technology.</p>
      <div class="footer-social-row">
        <a href="https://linkedin.com" target="_blank" rel="noopener" class="social-icon-btn" aria-label="LinkedIn"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg></a>
        <a href="https://twitter.com" target="_blank" rel="noopener" class="social-icon-btn" aria-label="Twitter/X"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
        <a href="https://facebook.com" target="_blank" rel="noopener" class="social-icon-btn" aria-label="Facebook"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg></a>
        <a href="mailto:info@netdesire.ae" class="social-icon-btn" aria-label="Email"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/></svg></a>
      </div>
    </div>
    <div>
      <div class="footer-col-title">Company</div>
      <ul class="footer-links">
        <li><a href="${ROOT}index.php" class="footer-link">Home</a></li>
        <li><a href="${ROOT}about.php" class="footer-link">About Us</a></li>
        <li><a href="${ROOT}services.php" class="footer-link">Services</a></li>
        <li><a href="${ROOT}solutions.php" class="footer-link">Solutions</a></li>
        <li><a href="${ROOT}team.php" class="footer-link">Leadership</a></li>
        <li><a href="${ROOT}contact.php" class="footer-link">Contact</a></li>
      </ul>
    </div>
    <div>
      <div class="footer-col-title">Products</div>
      <ul class="footer-links">
        <li><a href="${ROOT}products/backup/acronis.php" class="footer-link">Acronis</a></li>
        <li><a href="${ROOT}products/backup/veeam.php" class="footer-link">Veeam</a></li>
        <li><a href="${ROOT}products/backup/veritas.php" class="footer-link">Veritas</a></li>
        <li><a href="${ROOT}products/storage/synology.php" class="footer-link">Synology</a></li>
        <li><a href="${ROOT}products/storage/qnap.php" class="footer-link">QNAP</a></li>
      </ul>
    </div>
    <div>
      <div class="footer-col-title">Contact</div>
      <div class="footer-contact-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg><span>Dubai, United Arab Emirates</span></div>
      <div class="footer-contact-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013 10.92a2 2 0 012-2.18h3a2 2 0 012 1.72c.127.96.361 1.9.7 2.81a2 2 0 01-.45 2.11L9.91 16a16 16 0 006.09 6.09l1.27-.73a2 2 0 012.11-.45c.907.34 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg><span>+971 &bull;&bull;&bull; &bull;&bull;&bull;&bull;</span></div>
      <div class="footer-contact-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/></svg><span>info@netdesire.ae</span></div>
      <div class="footer-contact-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg><span>Mon&ndash;Fri: 9AM&ndash;6PM GST</span></div>
    </div>
  </div>
  <div class="footer-bottom">
    <span class="footer-copyright">&copy; <span id="footerYear"></span> Net Desire Technologies LLC. All rights reserved.</span>
    <div class="footer-legal-links">
      <a href="#">Privacy Policy</a>
      <a href="#">Terms of Service</a>
      <a href="${ROOT}sitemap.xml">Sitemap</a>
    </div>
  </div>
</div>
`;

document.addEventListener('DOMContentLoaded', () => {
  injectHeader();
  injectFooter();
  initHeader();
  initMobileAccordion();
  initScrollReveal();
  initScrollToTop();
  initCounters();
  initContactForm();
  initHashScroll();
});

function injectHeader() {
  const el = document.getElementById('site-header');
  if (!el) return;
  el.innerHTML = HEADER_HTML;
  const page = document.body.dataset.page;
  el.querySelectorAll('[data-page]').forEach(link => {
    if (link.dataset.page === page) link.classList.add('active');
  });
  el.classList.add(page && page !== 'home' ? 'is-solid' : 'is-transparent');
}

function injectFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;
  el.innerHTML = FOOTER_HTML;
  const y = document.getElementById('footerYear');
  if (y) y.textContent = new Date().getFullYear();
}

function initHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const isHome = document.body.dataset.page === 'home';
  if (isHome) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY > 72;
      header.classList.toggle('is-scrolled', scrolled);
      header.classList.toggle('is-transparent', !scrolled);
    }, { passive: true });
  }
  const hamburger = document.getElementById('hamburgerBtn');
  const drawer    = document.getElementById('mobileDrawer');
  const overlay   = document.getElementById('drawerOverlay');
  const closeBtn  = document.getElementById('drawerClose');
  function openDrawer()  { drawer.classList.add('is-open'); hamburger.classList.add('is-open'); hamburger.setAttribute('aria-expanded','true'); drawer.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; }
  function closeDrawer() { drawer.classList.remove('is-open'); hamburger.classList.remove('is-open'); hamburger.setAttribute('aria-expanded','false'); drawer.setAttribute('aria-hidden','true'); document.body.style.overflow=''; }
  if (hamburger) hamburger.addEventListener('click', openDrawer);
  if (closeBtn)  closeBtn.addEventListener('click', closeDrawer);
  if (overlay)   overlay.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });
  document.querySelectorAll('.drawer-nav-link, .drawer-sub-link').forEach(l => l.addEventListener('click', closeDrawer));
}

function initMobileAccordion() {
  document.querySelectorAll('.drawer-acc-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isOpen));
      btn.classList.toggle('is-open', !isOpen);
      const body = btn.nextElementSibling;
      if (body) body.style.maxHeight = isOpen ? '0' : body.scrollHeight + 'px';
    });
  });
}

function initScrollReveal() {
  document.querySelectorAll('.stagger').forEach(parent => {
    [...parent.children].forEach((child, i) => { child.style.setProperty('--i', i); child.classList.add('reveal'); });
  });
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

function initScrollToTop() {
  const btn = document.getElementById('back-top');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('show', window.scrollY > 500), { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initCounters() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      let cur = 0;
      const step = target / 125;
      const timer = setInterval(() => {
        cur += step;
        if (cur >= target) { cur = target; clearInterval(timer); }
        el.textContent = Math.floor(cur) + suffix;
      }, 16);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.count-up').forEach(el => obs.observe(el));
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (form.querySelector('[name="website"]')?.value) return;
    let valid = true;
    form.querySelectorAll('.form-error').forEach(el => el.classList.remove('show'));
    form.querySelectorAll('.form-control').forEach(el => el.classList.remove('error'));
    form.querySelectorAll('[required]').forEach(field => {
      if (!field.value.trim()) { valid = false; field.classList.add('error'); const err = field.nextElementSibling; if (err?.classList.contains('form-error')) err.classList.add('show'); }
    });
    const em = form.querySelector('input[type="email"]');
    if (em?.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value)) { valid = false; em.classList.add('error'); const err = em.nextElementSibling; if (err?.classList.contains('form-error')) err.classList.add('show'); }
    if (!valid) return;
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true; btn.textContent = 'Sending...';
    setTimeout(() => { form.style.display='none'; const s=document.getElementById('formSuccess'); if(s){s.classList.add('show');s.scrollIntoView({behavior:'smooth',block:'center'});} }, 1600);
  });
}

function initHashScroll() {
  if (window.location.hash) setTimeout(() => { const t=document.querySelector(window.location.hash); if(t) t.scrollIntoView({behavior:'smooth'}); }, 300);
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => { const t=document.querySelector(link.getAttribute('href')); if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'});} });
  });
}
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:'@keyframes spin{to{transform:rotate(360deg)}}'}));
