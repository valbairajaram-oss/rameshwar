/* GSAP + ScrollTrigger + Rotating 1995 Compass + Custom Cursor + Preloader */

const STORY_CHAPTERS = [
  {
    year: '1995',
    eyebrow: '૧૯૯૫ થી — જામનગરના વિશ્વાસનો પાયો',
    title: 'પાયો વિશ્વાસ અને પથ્થરથી શરૂ થાય છે.',
    text: '૧૯૯૫ માં શ્રી રામેશ્વર કૃપાની શરૂઆત જામનગરમાં કોટા સ્ટોન, મારબલ અને ગ્રેનાઈટના મજબૂત વ્યવસાય સાથે થઈ. શુદ્ધ ગુણવત્તા અને પ્રમાણિક વ્યવહારથી પરિવારો અને ઉદ્યોગકારોનો વિશ્વાસ જીત્યો.',
    image: '/assets/brand/chakra-welcome.jpg',
    angle: 0
  },
  {
    year: '2003',
    eyebrow: 'જમીન અને પ્લોટિંગનો વિસ્તાર',
    title: 'જામનગરના વિકાસ સાથે કદમ.',
    text: 'ગોકુલ નગર અને આસપાસના વિસ્તારોમાં ક્લિયર ટાઇટલ જમીન, રહેણાંક પ્લોટ અને વ્યવસાયિક જગ્યાઓના વિકાસ દ્વારા સેંકડો પરિવારોનું પોતાનું ઘર બનાવવાનું સ્વપ્ન સાકાર કર્યું.',
    image: '/uploads/office/rameshwar-avenue.jpg',
    angle: 72
  },
  {
    year: '2012',
    eyebrow: 'ઇન્ડસ્ટ્રિયલ વિકાસ — દરેડ & જામનગર',
    title: 'ઉદ્યોગકારો માટે મજબૂત આધાર.',
    text: 'દરેડ અને GIDC નજીક વિશાળ રોડ, પાણી, વીજળી અને અંડરગ્રાઉન્ડ ડ્રેનેજ જેવી સુવિધાઓ સાથે ઇન્ડસ્ટ્રિયલ પ્લોટ અને શેડના પ્રોજેક્ટ્સની શરૂઆત.',
    image: '/uploads/projects/the-sun-industrial.jpg',
    angle: 144
  },
  {
    year: '2020',
    eyebrow: 'કોમર્શિયલ શોરૂમ અને આધુનિક બંગ્લોઝ',
    title: 'નવી પેઢી, નવી ઓળખ.',
    text: 'રામેશ્વર પ્લાઝા-૨, શ્રી રામેશ્વર બંગ્લોઝ અને ધ સન ઇન્ડસ્ટ્રિયલ જેવા આધુનિક આર્કિટેક્ચર ધરાવતા પ્રોજેક્ટ્સ સાથે જામનગરની સ્કાયલાઇનમાં નવું પ્રકરણ.',
    image: '/uploads/projects/rameshwar-plaza-2.jpg',
    angle: 216
  },
  {
    year: '2026',
    eyebrow: '૩૦+ વર્ષનો વારસો • સામાજિક સેવા',
    title: 'વ્યવસાય સાથે સમાજ સેવાનો સંગમ.',
    text: 'આજે દ્વારકેશ-૫, ગોકુલ નગર ઓફિસથી રિયલ એસ્ટેટ, સ્ટોન-મારબલ અને શ્રી સમસ્ત સતવારા સમાજની સેવાકીય પ્રવૃત્તિઓ સાથે ૧૯૯૫ નો એ જ વિશ્વાસ અવિરત છે.',
    image: '/uploads/office/office-team.jpg',
    angle: 288
  }
];

function initPreloader() {
  const loader = document.querySelector('[data-loader]');
  const yearEl = document.querySelector('[data-ld-year]');
  if (!loader || !yearEl) return;

  if (sessionStorage.getItem('rk_intro_seen')) {
    loader.classList.add('is-done');
    return;
  }

  let current = 1995;
  const target = 2026;
  const timer = setInterval(() => {
    current += 1;
    yearEl.textContent = current;
    if (current >= target) {
      clearInterval(timer);
      setTimeout(() => {
        loader.classList.add('is-done');
        sessionStorage.setItem('rk_intro_seen', '1');
      }, 320);
    }
  }, 32);
}

function initNameGate() {
  const gate = document.querySelector('[data-gate]');
  const form = document.querySelector('[data-gate-form]');
  const input = document.querySelector('[data-gate-input]');
  const skipBtn = document.querySelector('[data-gate-skip]');
  const greetEl = document.querySelector('[data-greet]');

  const getGujaratiDaypart = () => {
    const h = new Date().getHours();
    if (h < 12) return 'શુભ પ્રભાત';
    if (h < 17) return 'શુભ બપોર';
    return 'શુભ સાંજ';
  };

  const applyGreeting = (name) => {
    if (!greetEl) return;
    const daypart = getGujaratiDaypart();
    greetEl.textContent = name ? `${daypart}, ${name} — શ્રી રામેશ્વર કૃપામાં આપનું સ્વાગત છે` : `${daypart} — શ્રી રામેશ્વર કૃપામાં આપનું સ્વાગત છે`;
  };

  const savedName = localStorage.getItem('rk_visitor_name');
  if (savedName || sessionStorage.getItem('rk_gate_done')) {
    if (gate) gate.classList.add('is-hidden');
    applyGreeting(savedName);
    return;
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (input?.value || '').trim();
      if (val) localStorage.setItem('rk_visitor_name', val);
      sessionStorage.setItem('rk_gate_done', '1');
      applyGreeting(val);
      if (gate) gate.classList.add('is-hidden');
    });
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', () => {
      sessionStorage.setItem('rk_gate_done', '1');
      applyGreeting('');
      if (gate) gate.classList.add('is-hidden');
    });
  }
}

function initCustomCursor() {
  const cursor = document.querySelector('[data-cursor]');
  const dot = document.querySelector('[data-cursor-dot]');
  const ring = document.querySelector('[data-cursor-ring]');
  if (!cursor || !dot || !ring || window.innerWidth <= 900) return;

  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let rx = mx, ry = my;

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = `${mx}px`;
    dot.style.top = `${my}px`;
  });

  function loop() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
    requestAnimationFrame(loop);
  }
  loop();

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('[data-cursor-view]')) {
      cursor.classList.add('is-view');
    } else {
      cursor.classList.remove('is-view');
    }
  });
}

function initCompassStory() {
  const dial = document.querySelector('[data-cp-dial]');
  const needle = document.querySelector('[data-cp-needle]');
  const yearEl = document.querySelector('[data-sy-year]');
  const eyebrowEl = document.querySelector('[data-sy-eyebrow]');
  const titleEl = document.querySelector('[data-sy-title]');
  const textEl = document.querySelector('[data-sy-text]');
  const imgEl = document.querySelector('[data-sy-img]');
  const tlBtns = document.querySelectorAll('.story-tl-btn');
  if (!dial || !yearEl) return;

  let activeIdx = 0;

  function setChapter(idx) {
    if (idx === activeIdx && yearEl.dataset.init === '1') return;
    activeIdx = idx;
    yearEl.dataset.init = '1';
    const ch = STORY_CHAPTERS[idx];
    yearEl.textContent = ch.year;
    if (eyebrowEl) eyebrowEl.textContent = ch.eyebrow;
    if (titleEl) titleEl.textContent = ch.title;
    if (textEl) textEl.textContent = ch.text;
    if (imgEl && ch.image) {
      if (window.gsap) {
        gsap.to(imgEl, {
          opacity: 0, scale: 0.9, duration: 0.2,
          onComplete: () => {
            imgEl.src = ch.image;
            gsap.to(imgEl, { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' });
          }
        });
      } else {
        imgEl.src = ch.image;
      }
    }

    tlBtns.forEach((btn, i) => btn.classList.toggle('is-active', i === idx));

    if (window.gsap) {
      gsap.to(dial, { rotation: ch.angle, duration: 0.9, ease: 'power3.out' });
      if (needle) gsap.to(needle, { rotation: -ch.angle * 0.4, duration: 0.9, ease: 'power3.out' });
      gsap.fromTo([yearEl, titleEl, textEl], { opacity: 0.3, y: 12 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.05 });
    } else {
      dial.style.transform = `rotate(${ch.angle}deg)`;
    }
  }

  let storyTrigger = null;
  let manualLockUntil = 0;

  tlBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      manualLockUntil = Date.now() + 900;
      setChapter(i);
      if (storyTrigger && window.innerWidth > 900) {
        const ratio = STORY_CHAPTERS.length > 1 ? i / (STORY_CHAPTERS.length - 1) : 0;
        const targetY = storyTrigger.start + ratio * (storyTrigger.end - storyTrigger.start);
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    });
  });

  // Scroll-scrubbed rotation + chapter sync via GSAP ScrollTrigger (desktop scrubs chapters; mobile keeps tapped chapter clean)
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    const storySection = document.querySelector('[data-scene="story"]');
    const isDesktop = window.innerWidth > 900;
    if (storySection) {
      storyTrigger = ScrollTrigger.create({
        trigger: storySection,
        start: 'top top',
        end: isDesktop ? '+=160%' : 'bottom top',
        pin: isDesktop,
        scrub: 0.8,
        onUpdate: (self) => {
          if (Date.now() < manualLockUntil) return;
          if (isDesktop) {
            const idx = Math.min(STORY_CHAPTERS.length - 1, Math.floor(self.progress * STORY_CHAPTERS.length));
            setChapter(idx);
            gsap.set(dial, { rotation: self.progress * 288 });
          } else {
            gsap.set(dial, { rotation: self.progress * 180 });
          }
        }
      });
    }

    // Scroll progress thread
    const threadBar = document.querySelector('[data-thread-bar]');
    if (threadBar) {
      gsap.to(threadBar, {
        height: '100%',
        ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: true }
      });
    }

    // Stat counters
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = Number(el.dataset.count || 0);
      const suffix = el.dataset.suffix || '';
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        onUpdate: () => {
          el.textContent = Math.round(obj.val) + suffix;
        }
      });
    });
  }
}

function initCounters() {
  const els = document.querySelectorAll('[data-count]');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting || entry.target.dataset.counted === '1') return;
      entry.target.dataset.counted = '1';
      const el = entry.target;
      const target = Number(el.dataset.count || 0);
      const suffix = el.dataset.suffix || '';
      const start = target > 1900 ? 1900 : 0;
      const duration = 1400;
      const startTime = performance.now();
      function tick(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(start + (target - start) * eased);
        el.textContent = current + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.25 });
  els.forEach((el) => observer.observe(el));
}

window.RKAnimations = {
  initAll() {
    initPreloader();
    initCustomCursor();
    initCompassStory();
    initCounters();
  }
};
