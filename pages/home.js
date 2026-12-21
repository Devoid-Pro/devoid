import { createLandingNav, AUDIT_HREF } from '../components/landing-nav.js';
import { createLandingFooter } from '../components/landing-footer.js';

const F = '/ass/figma/';

const TITLE = 'Devoid — Embedded Product Engineering & Growth Team for Startups';
const DESCRIPTION = 'Devoid is the embedded product engineering and go-to-market team for startups. We plug specialists into your team so you can build faster and reach the people who need what you built.';

const HEAD_META = {
  title: TITLE,
  description: DESCRIPTION,
  canonical: 'https://devoid.pro/',
  ogType: 'website',
  ogUrl: 'https://devoid.pro/',
  ogTitle: TITLE,
  ogImage: 'https://devoid.pro/ass/devoid_pro_logo.png',
  jsonLd: JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://devoid.pro/#organization',
        'name': 'Devoid',
        'alternateName': ['Devoid Pro', 'devoid.pro'],
        'url': 'https://devoid.pro',
        'logo': { '@type': 'ImageObject', 'url': 'https://devoid.pro/ass/devoid_pro_logo.png' },
        'image': 'https://devoid.pro/ass/devoid_pro_logo.png',
        'description': DESCRIPTION,
        'email': 'contact@devoid.pro',
        'areaServed': 'Worldwide',
        'sameAs': [
          'https://www.linkedin.com/company/devoid-pro',
          'https://x.com/devoidpro',
          'https://www.instagram.com/devoid.pro'
        ],
        'contactPoint': {
          '@type': 'ContactPoint',
          'contactType': 'customer service',
          'email': 'contact@devoid.pro',
          'availableLanguage': 'English'
        }
      },
      {
        '@type': 'WebSite',
        '@id': 'https://devoid.pro/#website',
        'url': 'https://devoid.pro',
        'name': 'Devoid',
        'alternateName': 'Devoid Pro',
        'description': DESCRIPTION,
        'publisher': { '@id': 'https://devoid.pro/#organization' }
      }
    ]
  })
};

/* ─── Content ───────────────────────────────────────────────────────────── */

const STORIES = [
  {
    name: 'ResumeLog',
    title: 'turned a crowded category into one clear promise',
    stats: [['[X%]', 'More organic traffic'], ['[X%]', 'Higher signup rate']],
  },
  {
    name: 'UpStore',
    title: 'made one store for everything easy to understand',
    stats: [['[X]', 'New stores created'], ['[X%]', 'Trial-to-paid lift']],
  },
];

/* Answers for items 2–6 are placeholders (not in the Figma file) — review copy. */
const FAQS = [
  ['How is Devoid different from a marketing agency?',
   'Agencies usually work from outside and hand over deliverables. We join your team, learn your product deeply and can build the tools, pages and integrations that drive growth.'],
  ['Do you only do marketing?',
   'No. Devoid started as an engineering team and product engineering is still a core part of what we do. We can extend your team with engineers, designers and QA as well as growth specialists.'],
  ['How fast can you start?',
   'Usually within one to two weeks. We begin with a free growth audit, agree on scope, then plug the right specialists into your tools and sprint rhythm.'],
  ['What does it cost?',
   'There are no fixed packages. Scope, team size and pricing fit your stage and budget, from a single specialist to a full embedded pod.'],
  ['What stage of company do you work with?',
   'Mostly early-stage startups, from first launch to scaling past product-market fit, that have a product working and need the market to find it.'],
  ['Can you guarantee results?',
   'Nobody honest can guarantee outcomes. What we do guarantee is a clear plan, weekly visibility into what we ship and measure, and a team that adapts quickly to what the data shows.'],
];

const BRANDS = `
  <div class="dv-brand dv-brand--top">
    <img src="${F}brand-nexora.svg" alt="" width="24" height="24" />
    <span class="dv-brand__antonio" style="width:49.5px;height:18.75px">Nexora</span>
  </div>
  <div class="dv-brand" style="gap:4.615px">
    <img src="${F}brand-nexivo.svg" alt="" style="width:29.538px;height:23.631px" />
    <span class="dv-brand__cabin">Nexivo</span>
  </div>
  <div class="dv-brand dv-brand--top">
    <img src="${F}brand-nexora.svg" alt="" width="24" height="24" />
    <span class="dv-brand__antonio" style="width:49.5px;height:18.75px">Nexora</span>
  </div>
  <div class="dv-brand" style="gap:8px">
    <img src="${F}brand-braina.svg" alt="" style="width:30.769px;height:24px" />
    <span class="dv-brand__farro" style="font-size:23.079px">Braina</span>
  </div>
  <div class="dv-brand">
    <img src="${F}brand-fluxenta.svg" alt="" width="24" height="24" />
    <span class="dv-brand__arial"><b>Flux</b>enta</span>
  </div>
  <div class="dv-brand dv-brand--top" style="gap:3.2px;height:24px">
    <img src="${F}brand-synthora.svg" alt="" style="width:23.2px;height:23.2px" />
    <span class="dv-brand__antonio" style="font-size:20.765px;width:72px;height:20px">Synthora</span>
  </div>
  <div class="dv-brand">
    <img src="${F}brand-fluxenta.svg" alt="" width="24" height="24" />
    <span class="dv-brand__arial"><b>Flux</b>enta</span>
  </div>
  <div class="dv-brand" style="gap:3.692px">
    <img src="${F}brand-infera.svg" alt="" style="width:29.538px;height:19.025px" />
    <span class="dv-brand__farro" style="font-size:23.959px">Infera</span>
  </div>`;

/* ─── Templates ─────────────────────────────────────────────────────────── */

function storyCard(s) {
  const stats = s.stats.map(([n, l]) => `
    <div class="dv-story__stat"><p class="dv-story__num">${n}</p><p class="dv-story__lbl">${l}</p></div>`).join('');
  return `
    <article class="dv-story" aria-roledescription="slide" aria-label="${s.name}">
      <div class="dv-story__content">
        <p class="dv-story__name">${s.name}</p>
        <h3 class="dv-story__title">How <b>${s.name}</b> ${s.title}</h3>
        <div class="dv-story__stats">${stats}</div>
        <a class="dv-story__read" href="mailto:contact@devoid.pro?subject=${encodeURIComponent(s.name + ' story')}" tabindex="-1">
          Read the story
          <img src="${F}chevron-right-dark.svg" alt="" aria-hidden="true" />
        </a>
      </div>
      <div class="dv-story__media">
        <img src="/ass/devoid_hero_bg.jpg" alt="" loading="lazy" decoding="async" />
      </div>
    </article>`;
}

function faqItem([q, a], i) {
  const open = i === 0;
  return `
    <div class="dv-qa${open ? ' is-open' : ''}">
      <button class="dv-qa__q" type="button" aria-expanded="${open}" aria-controls="dv-qa-${i}">
        <span>${q}</span>
        <img class="dv-qa__icon-open" src="${F}faq-plus.svg" alt="" aria-hidden="true" />
        <img class="dv-qa__icon-close" src="${F}faq-remove.svg" alt="" aria-hidden="true" />
      </button>
      <div class="dv-qa__a" id="dv-qa-${i}" role="region"><div><p>${a}</p></div></div>
    </div>`;
}

function card(title, body, tall = false) {
  return `
    <div class="dv-card${tall ? ' dv-card--tall' : ''}">
      <h3 class="dv-card__title">${title}</h3>
      <p class="dv-card__body">${body}</p>
    </div>`;
}

/**
 * Renders the landing (home) page into appEl.
 * @param {HTMLElement} appEl
 * @param {object} _params  (unused — no route params on home)
 * @param {function} updateHead
 */
export function render(appEl, _params, updateHead) {
  const slowConn = window.__devoidSlowConn;

  /* On slow/save-data connections skip the hero JPEG; the #c9d6dd block shows instead */
  const heroImg = slowConn
    ? ''
    : '<img id="dv-hero-img" src="/ass/devoid_hero_bg.jpg" alt="Abstract dark mountain ridge lit by a glowing orange seam"' +
      ' fetchpriority="high" decoding="async" width="2564" height="1536" />';

  /* Carousel track holds three copies so it can loop endlessly in both directions */
  const track = [...STORIES, ...STORIES, ...STORIES].map(storyCard).join('');
  const dots = STORIES.map((s, i) =>
    `<button class="dv-dot" type="button" data-dot="${i}" aria-label="Show ${s.name}"></button>`).join('');

  appEl.innerHTML = `
  <div class="dv">
    <div class="dv-frame">
      <span class="dv-vline dv-vline--l" aria-hidden="true"></span>
      <span class="dv-vline dv-vline--r" aria-hidden="true"></span>

      ${createLandingNav()}

      <main>
        <!-- Hero -->
        <section class="dv-wrap">
          <div class="dv-hero">
            <h1 class="dv-hero__title">From zero dollars to<br><span class="dv-blue">1 million dollars.</span></h1>
            <div class="dv-hero__side">
              <p class="dv-body">Devoid is the embedded product engineering and go-to-market team for startups. We plug specialists into your team so you can build faster and reach the people who need what you built.</p>
              <a class="dv-textlink" href="${AUDIT_HREF}">
                <span>Book a free growth audit</span>
                <img src="${F}arrow-up-right.svg" alt="" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div class="dv-hero__media">${heroImg}</div>
        </section>

        <!-- The problem -->
        <section class="dv-wrap dv-problem">
          <p class="dv-problem__label">/The problem/</p>
          <div class="dv-problem__col">
            <h2 class="dv-problem__title">Nobody knows you exist. The product works, but <span class="dv-blue">your market has never heard of it.</span></h2>
            <p class="dv-body">Today a small team can ship a product in weeks. The harder question is whether anyone notices. Most startups launch to silence, then spend months guessing at positioning, channels and messaging while the runway shrinks. Devoid fixes this by putting a real growth team inside yours.</p>
          </div>
          <div class="dv-stats">
            <div class="dv-stat"><p class="dv-stat__num">04+</p><p class="dv-stat__label">Countries</p></div>
            <div class="dv-stat"><p class="dv-stat__num">$500K+</p><p class="dv-stat__label">Passed by our clients</p></div>
            <div class="dv-stat"><p class="dv-stat__num">25K+</p><p class="dv-stat__label">Active users generated<br>for clients</p></div>
          </div>
        </section>

        <!-- Branding strip -->
        <section class="dv-brands" aria-label="Products we grow">
          <div class="dv-rule"></div>
          <div class="dv-brands__body">
            <p class="dv-brands__caption">Growing products like ResumeLog and UpStore</p>
            <div class="dv-brands__row" id="dv-brands-row">
              <div class="dv-brands__track" id="dv-brands-track">
                <div class="dv-brands__list">${BRANDS}</div>
                <div class="dv-brands__list" aria-hidden="true">${BRANDS}</div>
                <div class="dv-brands__list" aria-hidden="true">${BRANDS}</div>
              </div>
              <div class="dv-brands__fade" aria-hidden="true"></div>
            </div>
          </div>
          <div class="dv-rule"></div>
        </section>

        <!-- Product engineering -->
        <section class="dv-wrap dv-eng" id="services">
          <div class="dv-eng__copy">
            <div class="dv-eng__text">
              <h2 class="dv-h2">Product engineering</h2>
              <p class="dv-eng__para">Build the product with the same team that helps you grow it. Devoid started as an engineering team, and it is still a core part of what we do. We extend your in-house team with experienced specialists who work in your repositories, tools and sprint rhythm, from the first prototype to a scaled product.</p>
              <ul class="dv-checks">
                <li><img src="${F}check.svg" alt="" aria-hidden="true" />Works in your repos, tools and sprint rhythm</li>
                <li><img src="${F}check.svg" alt="" aria-hidden="true" />From first prototype to a scaled product</li>
                <li><img src="${F}check.svg" alt="" aria-hidden="true" />Start with a single engineer or a full squad</li>
              </ul>
            </div>
            <a class="dv-btn" href="mailto:contact@devoid.pro?subject=Talk%20about%20our%20team">
              Talk to us about your team
              <img class="dv-btn__arrow" src="${F}btn-arrow.svg" alt="" aria-hidden="true" />
            </a>
          </div>
          <div class="dv-eng__media">
            <img src="${F}product-engineering.png" alt="" loading="lazy" decoding="async" />
          </div>
        </section>

        <div class="dv-rule"></div>

        <!-- Client stories -->
        <section class="dv-stories dv-bleed" id="stories" aria-roledescription="carousel" aria-label="Client stories">
          <div class="dv-stories__head">
            <h2 class="dv-stories__title">Products we’re helping the world find.<span>Engineering-led growth for startups</span><span>in crowded markets.</span></h2>
            <div class="dv-controls">
              <button class="dv-arrow" type="button" data-dir="-1" aria-label="Previous story">
                <img src="${F}chevron-left.svg" alt="" aria-hidden="true" />
              </button>
              <button class="dv-arrow" type="button" data-dir="1" aria-label="Next story">
                <img src="${F}chevron-right.svg" alt="" aria-hidden="true" />
              </button>
              <a class="dv-controls__cta" href="${AUDIT_HREF}">Book a free audit</a>
            </div>
          </div>
          <div class="dv-viewport">
            <div class="dv-track" id="dv-track">${track}</div>
          </div>
          <div class="dv-dots">${dots}</div>
        </section>

        <!-- We build products -->
        <section class="dv-build" id="how-it-works">
          <div class="dv-build__head">
            <h2 class="dv-h2">We build products, <span class="dv-blue">so we know how to grow them.</span></h2>
            <p class="dv-body">Strategy, design, content, engineering and QA working together as one embedded pod inside your team.</p>
          </div>
          <div class="dv-bento">
            <div class="dv-bento__col">
              ${card('Engineering-led growth', 'Most agencies can’t build. We can: free tools, integrations, programmatic SEO and onboarding fixes that other marketers can only suggest.')}
              ${card('We learn your product first', 'Our team uses it, reads the code and docs, and talks to your customers before writing a word of copy.', true)}
            </div>
            <div class="dv-bento__col dv-bento__col--mid">
              <div class="dv-bento__img"><img src="${F}bento-image.png" alt="" loading="lazy" decoding="async" /></div>
              ${card('One team, not five vendors', 'Strategy, design, content, engineering and QA work together in one embedded pod.')}
            </div>
            <div class="dv-bento__col">
              ${card('Vetted talent only', 'Every specialist passes a skills and communication screen before joining your team.')}
              ${card('Tailored, built for startups', 'No fixed packages. Scope, team size and pricing fit your stage and budget. We move fast and stay lean.', true)}
            </div>
          </div>
        </section>

        <div class="dv-rule"></div>

        <!-- FAQ -->
        <div class="dv-faqsec">
          <span class="dv-plus dv-plus--l" aria-hidden="true"></span>
          <span class="dv-plus dv-plus--r" aria-hidden="true"></span>
          <section class="dv-faq" id="faq">
            <div class="dv-faq__head">
              <h2 class="dv-faq__title">Your questions, <span class="dv-blue">answered</span></h2>
              <p class="dv-faq__sub">Quick answers about working with Devoid.</p>
            </div>
            <div class="dv-faq__list">${FAQS.map(faqItem).join('')}</div>
          </section>
        </div>
      </main>

      ${createLandingFooter()}
    </div>
  </div>`;

  updateHead(HEAD_META);

  initHero(appEl);
  initScrollLinks(appEl);
  initMenu(appEl);
  initFaq(appEl);
  initCarousel(appEl);
  initBrandStrip(appEl);
  initNewsletter(appEl);
}

/* ─── Behaviour ─────────────────────────────────────────────────────────── */

function initHero(root) {
  const img = root.querySelector('#dv-hero-img');
  if (!img) return;
  const reveal = () => img.classList.add('is-loaded');
  if (img.complete && img.naturalWidth > 0) reveal();
  else img.addEventListener('load', reveal, { once: true });
}

function closeMenu(root) {
  const menu = root.querySelector('#dv-menu');
  if (!menu || !menu.classList.contains('is-open')) return;
  menu.classList.remove('is-open');
  menu.setAttribute('aria-hidden', 'true');
  root.querySelector('#dv-burger').setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

function initMenu(root) {
  const menu = root.querySelector('#dv-menu');
  const burger = root.querySelector('#dv-burger');
  burger.addEventListener('click', () => {
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  });
  root.querySelector('#dv-menu-close').addEventListener('click', () => closeMenu(root));
}

function initScrollLinks(root) {
  root.querySelectorAll('[data-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = document.getElementById(link.dataset.scroll);
      if (!target) return;
      e.preventDefault();
      closeMenu(root);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function initFaq(root) {
  const items = root.querySelectorAll('.dv-qa');

  function setOpen(item) {
    items.forEach((other) => {
      const open = other === item;
      other.classList.toggle('is-open', open);
      other.querySelector('.dv-qa__q').setAttribute('aria-expanded', String(open));
    });
  }

  items.forEach((item) => {
    /* A closed item opens from a click anywhere on its box. An open item only
       closes from its question row, so the answer text stays selectable. */
    item.addEventListener('click', (e) => {
      const onQuestion = !!e.target.closest('.dv-qa__q');
      if (!item.classList.contains('is-open')) setOpen(item);
      else if (onQuestion) setOpen(null);
    });
  });
}

function initCarousel(root) {
  const track = root.querySelector('#dv-track');
  const cards = Array.from(track.children);
  const dots = Array.from(root.querySelectorAll('.dv-dot'));
  const n = STORIES.length;
  let index = n;                     /* first card of the middle copy */

  function step() {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return cards[0].offsetWidth + gap;
  }

  function paint(animate) {
    track.classList.toggle('no-anim', !animate);
    track.style.transform = `translateX(${-index * step()}px)`;
    cards.forEach((c, i) => {
      const active = i === index;
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-hidden', String(!active));
      const read = c.querySelector('.dv-story__read');
      if (read) read.tabIndex = active ? 0 : -1;
    });
    dots.forEach((d, i) => {
      const on = i === index % n;
      d.classList.toggle('is-active', on);
      d.setAttribute('aria-current', on ? 'true' : 'false');
    });
    if (!animate) void track.offsetWidth;  /* flush so the next move animates */
  }

  /* Jump (without animation) back to the equivalent card in the middle copy */
  function normalize() {
    if (index < n) { index += n; paint(false); }
    else if (index >= 2 * n) { index -= n; paint(false); }
  }

  function go(next) {
    index = next;
    paint(true);
  }

  track.addEventListener('transitionend', (e) => {
    if (e.target === track && e.propertyName === 'transform') normalize();
  });

  root.querySelectorAll('.dv-arrow').forEach((btn) => {
    btn.addEventListener('click', () => { normalize(); go(index + Number(btn.dataset.dir)); });
  });
  dots.forEach((dot) => {
    dot.addEventListener('click', () => { normalize(); go(n + Number(dot.dataset.dot)); });
  });

  /* Clicking a dimmed side card brings it to the centre */
  cards.forEach((card, i) => {
    card.addEventListener('click', (e) => {
      if (i === index) return;               /* active card: links work as usual */
      e.preventDefault();                    /* don't follow "Read the story" on a side card */
      const delta = i - index;               /* −1 = left card, +1 = right card */
      normalize();
      go(index + delta);
    });
  });

  /* Swipe on touch devices */
  let startX = null;
  track.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) { normalize(); go(index + (dx < 0 ? 1 : -1)); }
    startX = null;
  });

  paint(false);

  const onResize = () => {
    if (!track.isConnected) { window.removeEventListener('resize', onResize); return; }
    paint(false);
  };
  window.addEventListener('resize', onResize);
}

/**
 * Brand strip: an endless marquee that drifts left on its own and can be
 * dragged (mouse, pen or touch). Throwing it keeps momentum, then auto-scroll
 * eases back in. Three copies of the list make the loop seamless.
 */
function initBrandStrip(root) {
  const row = root.querySelector('#dv-brands-row');
  const track = root.querySelector('#dv-brands-track');
  if (!row || !track) return;

  const AUTO_SPEED = -40;           /* px per second; negative = drifts left */
  const FRICTION = 0.0035;          /* momentum decay per ms after a throw */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let copyW = track.firstElementChild.offsetWidth;   /* width of one list copy */
  let x = 18 - copyW;               /* 2nd copy starts 18px in, as in Figma */
  let velocity = reduceMotion ? 0 : AUTO_SPEED;      /* px/s */
  let dragging = false;
  let hovering = false;
  let lastX = 0;
  let lastT = 0;
  let dragV = 0;
  let last = performance.now();

  /* Keep x inside (−copyW, 0] so the copies always cover the visible area */
  function wrap() {
    if (copyW <= 0) return;
    while (x > 0) x -= copyW;
    while (x <= -copyW) x += copyW;
  }

  function frame(now) {
    if (!track.isConnected) return;               /* route changed — stop */
    const dt = Math.min(now - last, 64);          /* clamp after tab switches */
    last = now;

    if (!dragging) {
      const target = reduceMotion ? 0 : (hovering ? AUTO_SPEED * 0.35 : AUTO_SPEED);
      /* Ease the current speed (e.g. a throw) back toward the auto speed */
      velocity += (target - velocity) * Math.min(1, FRICTION * dt);
      x += (velocity * dt) / 1000;
    }
    wrap();
    track.style.transform = `translate3d(${x}px, 0, 0)`;
    requestAnimationFrame(frame);
  }

  row.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    dragging = true;
    lastX = e.clientX;
    lastT = performance.now();
    dragV = 0;
    row.classList.add('is-dragging');
    row.setPointerCapture(e.pointerId);
  });

  row.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const now = performance.now();
    const dx = e.clientX - lastX;
    x += dx;
    /* Smoothed drag speed, so letting go "throws" the strip */
    const instV = (dx / Math.max(now - lastT, 1)) * 1000;
    dragV = dragV * 0.6 + instV * 0.4;
    lastX = e.clientX;
    lastT = now;
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    row.classList.remove('is-dragging');
    /* Ignore stale speed if the pointer rested before release */
    velocity = performance.now() - lastT > 100 ? 0 : Math.max(-3000, Math.min(3000, dragV));
  };
  row.addEventListener('pointerup', endDrag);
  row.addEventListener('pointercancel', endDrag);
  row.addEventListener('lostpointercapture', endDrag);

  row.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hovering = true; });
  row.addEventListener('pointerleave', () => { hovering = false; });

  /* Re-measure once web fonts settle and on resize (copy width changes) */
  const remeasure = () => {
    const w = track.firstElementChild.offsetWidth;
    if (w && w !== copyW) { x = (x / copyW) * w; copyW = w; }
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(remeasure);
  const onResize = () => {
    if (!track.isConnected) { window.removeEventListener('resize', onResize); return; }
    remeasure();
  };
  window.addEventListener('resize', onResize);

  requestAnimationFrame(frame);
}

function initNewsletter(root) {
  const form = root.querySelector('#dv-newsletter');
  const input = form.querySelector('input');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!input.checkValidity()) { input.reportValidity(); return; }
    /* No backend yet — acknowledge locally. */
    form.classList.add('is-done');
    input.value = '';
    input.placeholder = 'Thanks — you’re on the list';
  });
}
