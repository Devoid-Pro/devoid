import { devoidLogo, AUDIT_HREF } from './landing-nav.js';

const F = '/ass/figma/';

/**
 * Landing-page footer (home route only).
 * The Writings pages keep using components/footer.js.
 */
export function createLandingFooter() {
  return `
    <footer class="dv-foot" id="contact">
      <div class="dv-rule"></div>

      <!-- CTA band -->
      <div class="dv-foot__cta">
        <img class="dv-foot__grid" src="${F}footer-grid.svg" alt="" width="768" height="95" aria-hidden="true" />
        <span class="dv-foot__vline" aria-hidden="true"></span>
        <div class="dv-foot__ctabody">
          <h2 class="dv-foot__title">Ready for people to <span class="dv-blue">find what you built?</span></h2>
          <div class="dv-foot__btns">
            <a class="dv-btn" href="${AUDIT_HREF}">Book your free audit</a>
            <a class="dv-btn dv-btn--ghost" href="#how-it-works" data-scroll="how-it-works">
              <img src="${F}how-icon.svg" alt="" aria-hidden="true" />
              See how we work
            </a>
          </div>
        </div>
        <img class="dv-foot__shapes" src="${F}footer-shapes.svg" alt="" width="330" height="330" aria-hidden="true" />
      </div>

      <div class="dv-rule"></div>

      <!-- Links -->
      <div class="dv-foot__main">
        <div class="dv-foot__row">
          <div class="dv-foot__brand">
            <div class="dv-foot__brandtop">
              ${devoidLogo(true)}
              <p class="dv-foot__tag">Devoid. Build without limits. The embedded product engineering and growth team for startups.</p>
            </div>
            <div class="dv-social">
              <a href="#" aria-label="Facebook">
                <img src="${F}social-1.svg" alt="" style="left:15.14px;top:7px;width:9.73px;height:18px" />
              </a>
              <a href="https://www.linkedin.com/company/devoid-pro" target="_blank" rel="noopener" aria-label="LinkedIn">
                <img src="${F}social-2.svg" alt="" style="left:11.9px;top:7.91px;width:15.75px;height:15.72px" />
              </a>
              <a href="https://www.instagram.com/devoid.pro" target="_blank" rel="noopener" aria-label="Instagram">
                <img src="${F}social-3a.svg" alt="" style="left:11px;top:7px;width:18px;height:18px" />
                <img src="${F}social-3b.svg" alt="" style="left:15.5px;top:11.5px;width:9px;height:9px" />
                <img src="${F}social-3c.svg" alt="" style="left:24.23px;top:10.56px;width:1.2px;height:1.2px" />
              </a>
            </div>
          </div>

          <div class="dv-foot__cols">
            <div class="dv-foot__col">
              <p class="dv-foot__h">Company</p>
              <div class="dv-foot__links">
                <a href="#services" data-scroll="services">Services</a>
                <a href="#how-it-works" data-scroll="how-it-works">How it works</a>
                <a href="#stories" data-scroll="stories">Client stories</a>
                <a href="#faq" data-scroll="faq">FAQ</a>
                <a href="mailto:contact@devoid.pro">Contact</a>
              </div>
            </div>
            <div class="dv-foot__col">
              <p class="dv-foot__h">Work with us</p>
              <div class="dv-foot__links">
                <a href="${AUDIT_HREF}">Growth sprint</a>
                <a href="${AUDIT_HREF}">Embedded pod</a>
                <a href="${AUDIT_HREF}">Build and grow</a>
                <a href="${AUDIT_HREF}">Free growth audit</a>
              </div>
            </div>
            <div class="dv-foot__col dv-foot__news">
              <p class="dv-foot__h">Newsletter</p>
              <p>Growth playbooks, launch tips and product updates from the Devoid team.</p>
              <form class="dv-pill" id="dv-newsletter" novalidate>
                <label for="dv-email" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);">Email address</label>
                <input id="dv-email" type="email" name="email" placeholder="Email address" autocomplete="email" required />
                <button type="submit">
                  <span>Subscribe</span>
                  <img src="${F}subscribe-arrow.svg" alt="" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </div>

        <div class="dv-bar">
          <p>© 2026 Devoid. All rights reserved.</p>
          <nav aria-label="Legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Security</a>
            <a href="#">Cookie</a>
          </nav>
        </div>
      </div>

      <div class="dv-rule"></div>
    </footer>
  `;
}
