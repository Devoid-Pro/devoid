/**
 * Landing-page navigation (home route only).
 * The Writings pages keep using components/nav.js.
 */

const LINKS = [
  { label: 'Services',       target: 'services' },
  { label: 'How it works',   target: 'how-it-works' },
  { label: 'Client stories', target: 'stories' },
  { label: 'FAQ',            target: 'faq' },
  { label: 'Contact',        target: 'contact' },
];

export const AUDIT_HREF = 'mailto:contact@devoid.pro?subject=Free%20growth%20audit';

export function devoidLogo(large = false) {
  return `
    <a href="/" data-link class="dv-logo${large ? ' dv-logo--lg' : ''}" aria-label="Devoid home">
      <img src="/ass/devoid_pro_logo.png" alt="Devoid" width="1215" height="367" />
    </a>`;
}

export function createLandingNav() {
  const links = LINKS.map(
    (l) => `<a href="#${l.target}" data-scroll="${l.target}">${l.label}</a>`
  ).join('');

  return `
    <header class="dv-nav dv-bleed">
      <span class="dv-plus dv-plus--l" aria-hidden="true"></span>
      <span class="dv-plus dv-plus--r" aria-hidden="true"></span>
      <div class="dv-nav__inner">
        ${devoidLogo()}
        <nav class="dv-nav__links" aria-label="Primary">${links}</nav>
        <a class="dv-btn dv-nav__cta" href="${AUDIT_HREF}">Book a free audit</a>
        <button class="dv-burger" type="button" id="dv-burger" aria-label="Open menu"
          aria-controls="dv-menu" aria-expanded="false">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 8h18M3 16h18" stroke="#0B1F28" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
    </header>

    <div class="dv-menu" id="dv-menu" aria-hidden="true">
      <div class="dv-menu__head">
        ${devoidLogo()}
        <button type="button" id="dv-menu-close" aria-label="Close menu"
          style="display:inline-flex;width:44px;height:44px;align-items:center;justify-content:center;margin-right:-10px;">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12" stroke="#0B1F28" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
      <nav class="dv-menu__links" aria-label="Mobile">${links}</nav>
      <a class="dv-btn" href="${AUDIT_HREF}">Book a free audit</a>
    </div>
  `;
}
