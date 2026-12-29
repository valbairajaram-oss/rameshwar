/* Shared Header, Mega-Menu, Favicon & Footer for Inner Pages */
(function () {
  if (!document.querySelector('link[rel="icon"]')) {
    const link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/png';
    link.href = '/assets/brand/rameshwar-logo.png';
    document.head.appendChild(link);
  }
  if (!document.querySelector('meta[property="og:image"]')) {
    const ogImg = document.createElement('meta');
    ogImg.setAttribute('property', 'og:image');
    ogImg.content = `${window.location.origin}/assets/brand/rameshwar-logo.png`;
    document.head.appendChild(ogImg);
  }

  const headerHTML = `
    <div class="grain-overlay" aria-hidden="true"></div>
    <header class="site-header is-scrolled" data-header>
      <a href="/" class="header-logo" style="display:flex;align-items:center;gap:12px">
        <img src="/assets/brand/rameshwar-logo.png" alt="શ્રી રામેશ્વર કૃપા" style="height:60px;background:#fff;padding:2px;border-radius:10px;border:1.5px solid var(--gold)">
        <div style="line-height:1.15">
          <span style="display:block;font-family:var(--font-display);font-size:1.12rem;font-weight:700;color:var(--gold-bright)">શ્રી રામેશ્વર કૃપા</span>
          <span style="font-family:var(--font-year);font-size:0.68rem;letter-spacing:0.2em;color:var(--gold)">SINCE 1995 • JAMNAGAR</span>
        </div>
      </a>
      <div class="header-actions">
        <a href="/contact/?intent=visit" class="btn-pill">સાઇટ વિઝિટ બુક કરો →</a>
        <button class="menu-toggle" type="button" data-menu-toggle aria-label="મેનુ ખોલો">
          <span>મેનુ</span>
          <span class="menu-toggle__lines"><span></span><span></span></span>
        </button>
      </div>
    </header>
    <div class="mega-menu" data-mega>
      <button class="mega-menu__close" type="button" data-menu-toggle>બંધ કરો ✕</button>
      <nav class="mega-nav">
        <a href="/"><span class="mega-nav__num">01</span> મુખ્ય પેજ (Home)</a>
        <a href="/about/"><span class="mega-nav__num">02</span> અમારા વિશે (About Us)</a>
        <a href="/projects/"><span class="mega-nav__num">03</span> અમારા પ્રોજેક્ટ્સ (Projects)</a>
        <a href="/products/"><span class="mega-nav__num">04</span> કોટા સ્ટોન, મારબલ & ગ્રેનાઈટ</a>
        <a href="/social/"><span class="mega-nav__num">05</span> સામાજિક સેવા (Social Gallery)</a>
        <a href="/emi-calculator/"><span class="mega-nav__num">06</span> EMI કેલ્ક્યુલેટર</a>
        <a href="/contact/"><span class="mega-nav__num">07</span> સંપર્ક અને સાઇટ વિઝિટ</a>
      </nav>
      <div class="mega-side">
        <div>
          <span class="eyebrow">અન્ય વિભાગો</span>
          <div class="mega-sublinks" style="margin-top:16px">
            <a href="/nri-corner/">NRI કોર્નર</a>
            <a href="/investor/">રોકાણકાર કોર્નર</a>
            <a href="/channel-partners/">ચેનલ પાર્ટનર્સ</a>
            <a href="/career/">કારકિર્દી (Career)</a>
            <a href="/ramadmin/" style="color:var(--gold)">એડમિન પેનલ (Admin) →</a>
          </div>
        </div>
        <div>
          <span class="eyebrow">ઓફિસ સરનામું</span>
          <p style="margin-top:10px;font-size:0.95rem;color:var(--ink-light-muted)">
            શ્રી રામેશ્વર કૃપા, દ્વારકેશ-5, સાંઢિયા પૂલ પાસે, ગોકુલ નગર, જામનગર, ગુજરાત - 361006
          </p>
        </div>
      </div>
    </div>
  `;

  const footerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">
              <img src="/assets/brand/rameshwar-logo.png" alt="શ્રી રામેશ્વર કૃપા" style="height:56px;background:#fff;padding:4px;border-radius:10px;border:1.5px solid var(--gold)">
              <div>
                <strong style="font-family:var(--font-display);font-size:1.18rem;color:var(--gold-bright)">શ્રી રામેશ્વર કૃપા</strong><br>
                <span style="font-family:var(--font-year);font-size:0.72rem;letter-spacing:0.18em;color:var(--gold)">SINCE 1995 • JAMNAGAR</span>
              </div>
            </div>
            <p style="font-size:0.9rem;color:var(--ink-light-muted)">
              <strong>ઓફિસ સરનામું:</strong><br>
              શ્રી રામેશ્વર કૃપા, દ્વારકેશ-5, સાંઢિયા પૂલ પાસે, ગોકુલ નગર, જામનગર, ગુજરાત - 361006<br>
              <span style="opacity:0.75;font-size:0.84rem">Dwarkesh-5, Near Sandhiya Pul, Gokul Nagar, Jamnagar, Gujarat - 361006</span>
            </p>
          </div>
          <div class="footer-col">
            <h4>ઝડપી લિંક્સ</h4>
            <ul class="footer-links">
              <li><a href="/">મુખ્ય પેજ</a></li>
              <li><a href="/about/">અમારા વિશે</a></li>
              <li><a href="/projects/">પ્રોજેક્ટ્સ</a></li>
              <li><a href="/products/">કોટા સ્ટોન & મારબલ</a></li>
              <li><a href="/social/">સામાજિક સેવા ગેલેરી</a></li>
              <li><a href="/emi-calculator/">EMI કેલ્ક્યુલેટર</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>અન્ય વિભાગો</h4>
            <ul class="footer-links">
              <li><a href="/nri-corner/">NRI કોર્નર</a></li>
              <li><a href="/investor/">રોકાણકાર કોર્નર</a></li>
              <li><a href="/channel-partners/">ચેનલ પાર્ટનર્સ</a></li>
              <li><a href="/career/">કારકિર્દી</a></li>
              <li><a href="/contact/">સંપર્ક કરો</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>સંપર્ક નંબર</h4>
            <ul class="footer-links">
              <li>જમનભાઈ રાઠોડ: <a href="tel:+919099214443" style="color:var(--gold-bright)">+91 90992 14443</a></li>
              <li>સુભમભાઈ રાઠોડ: <a href="tel:+916355560403" style="color:var(--gold-bright)">+91 63555 60403</a></li>
              <li>વિવેકભાઈ રાઠોડ: <a href="tel:+918160159613" style="color:var(--gold-bright)">+91 81601 59613</a></li>
              <li>ભરતભાઈ (સ્ટોન): <a href="tel:+918780756946" style="color:var(--gold-bright)">+91 87807 56946</a></li>
              <li>સંજયભાઈ (સ્ટોન): <a href="tel:+918780753129" style="color:var(--gold-bright)">+91 87807 53129</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 1995–2026 શ્રી રામેશ્વર કૃપા (Shree Rameshwar Krupa), જામનગર.</span>
          <span>Powered by <a href="https://navjivaninfotech.vercel.app/" target="_blank" rel="noopener" style="color:var(--gold-bright);font-weight:600;text-decoration:underline">Navjivan Infotech</a></span>
        </div>
      </div>
    </footer>
  `;

  document.body.insertAdjacentHTML('afterbegin', headerHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);
})();
