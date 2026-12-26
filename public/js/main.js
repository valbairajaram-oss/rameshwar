/* Shared Header, Mega-Menu, Dynamic API Fetchers & Interactions */

function initHeaderAndMenu() {
  const header = document.querySelector('[data-header]');
  const megaMenu = document.querySelector('[data-mega]');
  const toggles = document.querySelectorAll('[data-menu-toggle]');

  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    });
  }

  toggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (megaMenu) megaMenu.classList.toggle('is-open');
    });
  });

  if (megaMenu) {
    megaMenu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => megaMenu.classList.remove('is-open'));
    });
  }
}

function initFaqAccordion(container = document) {
  container.querySelectorAll('.faq-item').forEach((item) => {
    const btn = item.querySelector('.faq-q');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      container.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('is-open'));
      if (!isOpen) item.classList.add('is-open');
    });
  });
}

function renderProjectCard(p) {
  return `
    <article class="project-card" data-category="${p.category}" data-cursor-view>
      <a href="/projects/${encodeURIComponent(p.slug)}" style="display:flex;flex-direction:column;height:100%">
        <div class="project-card__media">
          <img src="${p.thumbnail || p.image}" alt="${p.title}" loading="lazy">
          <span class="project-card__badge">${p.status}</span>
        </div>
        <div class="project-card__body">
          <span class="project-card__cat">${p.category}</span>
          <h3 class="project-card__title">${p.title}</h3>
          <p class="project-card__loc">📍 ${p.location}</p>
          <div class="project-card__foot">
            <span>${p.price_label || p.area_label || 'વિગત જુઓ'}</span>
            <span style="color:var(--maroon)">વિગત →</span>
          </div>
        </div>
      </a>
    </article>
  `;
}

const WA_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.03 2C6.5 2 2 6.5 2 12.03c0 1.77.46 3.5 1.34 5.02L2 22l5.08-1.33a10 10 0 0 0 4.95 1.31h.01c5.52 0 10-4.5 10-10.02C22.04 6.5 17.56 2 12.03 2zm5.82 14.23c-.25.7-1.45 1.34-2 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38h.58c.18 0 .43-.07.68.52.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.3.31-.13.61.18.3.78 1.29 1.67 2.09 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.22.58.35.08.13.08.75-.17 1.45z"/></svg>';

function buildWhatsAppMsg({ title, name, phone, subject, message, url }) {
  const siteUrl = url || window.location.href;
  const lines = [
    '🙏 *નમસ્તે શ્રી રામેશ્વર કૃપા (Since 1995 • જામનગર)*',
    '────────────────────'
  ];
  if (title) lines.push(`📌 *વિગત:* ${title}`);
  if (name) lines.push(`👤 *નામ:* ${name}`);
  if (phone) lines.push(`📞 *મોબાઇલ:* ${phone}`);
  if (subject) lines.push(`🏗️ *પ્રોજેક્ટ / પ્રોડક્ટ:* ${subject}`);
  if (message) lines.push(`💬 *સંદેશ:* ${message}`);
  lines.push('────────────────────');
  lines.push(`🌐 *વેબસાઇટ લિંક:* ${siteUrl}`);
  return lines.join('\n');
}

function renderProductCard(pr) {
  const prodUrl = `${window.location.origin}/products/${pr.id}`;
  const waMsg = buildWhatsAppMsg({ title: 'સ્ટોન / મારબલ પૂછપરછ', subject: pr.name, message: 'મને આ પ્રોડક્ટનો ભાવ અને સેમ્પલ માહિતી જોઈએ છે.', url: prodUrl });
  return `
    <article class="project-card" data-category="${pr.category}" data-cursor-view>
      <a href="/products/${pr.id}" style="display:flex;flex-direction:column;flex:1">
        <div class="project-card__media">
          <img src="${pr.thumbnail || pr.image}" alt="${pr.name}" loading="lazy">
          <span class="project-card__badge">${pr.in_stock ? 'સ્ટોકમાં ઉપલબ્ધ' : 'ઓર્ડર પર'}</span>
        </div>
        <div class="project-card__body">
          <span class="project-card__cat">${pr.category}</span>
          <h3 class="project-card__title">${pr.name}</h3>
          <p class="project-card__loc">${pr.size_thickness} • ${pr.finish}</p>
          <p style="font-size:0.88rem;opacity:0.78;margin-top:4px">${pr.description}</p>
        </div>
      </a>
      <div class="project-card__foot" style="padding:12px 22px 18px">
        <a href="/products/${pr.id}" style="color:var(--gold)">વિગત જુઓ →</a>
        <a href="https://wa.me/918780756946?text=${encodeURIComponent(waMsg)}" target="_blank" rel="noopener" style="color:#25D366;font-weight:700;display:inline-flex;align-items:center;gap:5px">${WA_SVG} WhatsApp</a>
      </div>
    </article>
  `;
}

async function loadHomeDynamicData() {
  const projWrap = document.getElementById('home-projects-grid');
  const prodWrap = document.getElementById('home-products-grid');
  const socialWrap = document.getElementById('home-social-grid');
  const faqWrap = document.getElementById('home-faq-list');
  const revWrap = document.getElementById('home-reviews-track');

  if (!projWrap && !prodWrap && !socialWrap && !faqWrap && !revWrap) return;

  try {
    const res = await fetch('/api/home');
    const data = await res.json();

    if (data.settings) {
      const compassImg = document.querySelector('[data-compass-img]');
      const heroBg = document.querySelector('[data-hero-bg]');
      if (compassImg && data.settings.compass_image) compassImg.src = data.settings.compass_image;
      if (heroBg && data.settings.hero_image) heroBg.src = data.settings.hero_image;
    }

    if (projWrap && data.projects) {
      projWrap.innerHTML = data.projects.map(renderProjectCard).join('');
      initCategoryFilter('#project-filters', '#home-projects-grid .project-card');
    }

    if (prodWrap && data.products) {
      prodWrap.innerHTML = data.products.map(renderProductCard).join('');
    }

    if (socialWrap && data.social) {
      socialWrap.innerHTML = data.social.slice(0, 8).map((s) => `
        <a href="/social/" class="social-tile" data-cursor-view>
          <img src="${s.thumbnail || s.image}" alt="${s.title}" loading="lazy">
          <div class="social-tile__cap">${s.title}</div>
        </a>
      `).join('');
    }

    if (faqWrap && data.faqs) {
      faqWrap.innerHTML = data.faqs.map((f, i) => `
        <div class="faq-item ${i === 0 ? 'is-open' : ''}">
          <button class="faq-q" type="button">${f.question}<span>+</span></button>
          <div class="faq-a"><p>${f.answer}</p></div>
        </div>
      `).join('');
      initFaqAccordion(faqWrap);
    }

    if (revWrap && data.reviews) {
      revWrap.innerHTML = data.reviews.slice(0, 3).map((r) => `
        <div class="review-card">
          <div class="review-stars">${'★'.repeat(r.rating || 5)}</div>
          <p class="review-quote">“${r.quote}”</p>
          <div class="review-author">
            <strong>${r.author_name}</strong>
            <span>${r.role_or_location}</span>
          </div>
        </div>
      `).join('');
    }
  } catch (err) {
    console.error('Failed to load home data:', err);
  }
}

function initCategoryFilter(barSelector, cardSelector) {
  const bar = document.querySelector(barSelector);
  if (!bar) return;
  bar.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      bar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const cat = btn.dataset.filter;
      document.querySelectorAll(cardSelector).forEach((card) => {
        card.style.display = (cat === 'all' || card.dataset.category === cat) ? 'flex' : 'none';
      });
    });
  });
}

function injectFloatingWhatsApp() {
  if (document.querySelector('.wa-float')) return;
  const a = document.createElement('a');
  a.className = 'wa-float';
  const waMsg = buildWhatsAppMsg({ title: 'સાઇટ વિઝિટ / પ્રોપર્ટી પૂછપરછ', message: 'મને તમારા પ્રોજેક્ટ્સ અને કોટા સ્ટોન/મારબલ વિશે માહિતી જોઈએ છે.' });
  a.href = 'https://wa.me/919099214443?text=' + encodeURIComponent(waMsg);
  a.target = '_blank';
  a.rel = 'noopener';
  a.title = 'WhatsApp કરો';
  a.setAttribute('aria-label', 'WhatsApp કરો');
  a.innerHTML = WA_SVG;
  document.body.appendChild(a);
}

function initQuickInquiryForms() {
  document.querySelectorAll('[data-inquiry-form]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msgEl = form.querySelector('[data-form-msg]');
      const fd = new FormData(form);
      const payload = Object.fromEntries(fd.entries());
      try {
        const res = await fetch('/api/inquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (res.ok) {
          if (msgEl) { msgEl.textContent = data.message + ' (WhatsApp ખુલી રહ્યું છે...)'; msgEl.style.color = '#198754'; }
          const waText = buildWhatsAppMsg({
            title: payload.type || 'વેબસાઇટ પૂછપરછ',
            name: payload.name,
            phone: payload.phone,
            subject: payload.project_or_subject,
            message: payload.message
          });
          window.open(`https://wa.me/919099214443?text=${encodeURIComponent(waText)}`, '_blank');
          form.reset();
        } else {
          if (msgEl) { msgEl.textContent = data.error || 'ભૂલ આવી છે.'; msgEl.style.color = '#dc3545'; }
        }
      } catch {
        if (msgEl) { msgEl.textContent = 'સર્વર સાથે જોડાણ થઈ શક્યું નથી.'; msgEl.style.color = '#dc3545'; }
      }
    });
  });
}

const CALL_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>';

function enhancePhoneButtons() {
  document.querySelectorAll('.mini-btn--call').forEach((btn) => {
    if (!btn.querySelector('svg')) btn.innerHTML = `${CALL_SVG} <span>Call</span>`;
  });
  document.querySelectorAll('.mini-btn--wa').forEach((btn) => {
    if (!btn.querySelector('svg')) btn.innerHTML = `${WA_SVG} <span>WhatsApp</span>`;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initHeaderAndMenu();
  injectFloatingWhatsApp();
  enhancePhoneButtons();
  initQuickInquiryForms();
  loadHomeDynamicData();
  if (window.RKAnimations) window.RKAnimations.initAll();
});

window.RKUI = { renderProjectCard, renderProductCard, initCategoryFilter, initFaqAccordion };
