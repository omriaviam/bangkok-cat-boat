// Thailand As Is · shared components from g-final, with guide-specific links.
window.TAI = window.TAI || {};
(function(T){
  T.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  T.arrow = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- header + mobile menu ---------- */
  T.nav = function (header) {
    const btn = header.querySelector('[data-menu]');
    const set = open => { btn.setAttribute('aria-expanded', open); header.classList.toggle('open', open); document.body.classList.toggle('menu-open', open); };
    btn && btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    header.querySelectorAll('[data-panel] a').forEach(a => a.addEventListener('click', () => set(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape' && header.classList.contains('open')) { set(false); btn.focus(); } });
    const onScroll = () => header.classList.toggle('scrolled', scrollY > 24);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  };

  /* ---------- horizontal carousel: native scroll-snap + buttons + arrow keys ---------- */

  T.header = (home,nav) => `<a class="skip" href="#main">דילוג לתוכן</a>

<header class="hd" data-header>
  <div class="wrap">
    <a class="logo" href="${home}" aria-label="Thailand As Is, לשער המדריך"><span lang="en">Thailand</span><span class="r" lang="en">as is</span></a>
    <nav class="nav" data-panel aria-label="ראשי" id="pages">${nav}</nav>
    <a class="ig" href="https://www.instagram.com/omri.aviam/" target="_blank" rel="noopener" aria-label="אינסטגרם @omri.aviam"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor"/></svg></a>
    <button class="menu" data-menu aria-controls="pages" aria-expanded="false" aria-label="תפריט"><span></span></button>
  </div>
</header>

`;
  T.footer = (home,base,regions) => `<footer class="ft">
  <svg class="ft-edge" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 90V30C240 6 520 0 820 14s470 40 620 30v46z" fill="currentColor"/></svg>
  <div class="wrap">
    <div class="ft-top">
      <div>
        <h2>נתראה בדרך</h2>
        <p>עוד תמונות, סרטונים ועדכונים מהדרך מחכים באינסטגרם.</p>
      </div>
      <a class="follow" href="https://www.instagram.com/omri.aviam/" target="_blank" rel="noopener"><img src="${base}shared/omri.jpg" loading="lazy" width="132" height="132" alt="עמרי"><span style="display:block"><b>עקבו אחריי</b><br><span>באינסטגרם <bdi lang="en">@omri.aviam</bdi></span></span></a>
    </div>
    <div class="ft-mid">
      <div><h3>יעדים</h3><ul class="two" id="ftRegions">${regions}</ul></div>
      <div><h3>באתר</h3><ul><li><a href="${home}">כריסמס בתאילנד</a></li></ul></div>
      <div><h3>קשר</h3><ul><li><a href="https://www.instagram.com/omri.aviam/" target="_blank" rel="noopener">אינסטגרם</a></li></ul></div>
      <div class="brand">
        <p class="mark" lang="en">Thailand<span>as is</span></p>
        <div class="socials"><a href="https://www.instagram.com/omri.aviam/" target="_blank" rel="noopener" aria-label="אינסטגרם"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor"/></svg></a></div>
      </div>
    </div>
    <div class="ft-bot">
      <span>© Thailand As Is</span>
      <a href="#top">חזרה למעלה ↑</a>
    </div>
  </div>
</footer>`;
})(TAI);
