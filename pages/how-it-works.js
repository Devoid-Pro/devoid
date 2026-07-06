import { createNav } from '../components/nav.js';
import { createFooter } from '../components/footer.js';

const HEAD_META = {
  title: 'How It Works — Devoid',
  description: 'See how Devoid turns your team into an AI-native engineering organization — connect your product, deploy AI agents, add human engineers on demand, and deliver faster.',
  canonical: 'https://devoid.pro/how-it-works',
  ogType: 'website',
  ogUrl: 'https://devoid.pro/how-it-works',
  ogTitle: 'How It Works — Devoid',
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
        'description': 'Devoid connects companies with elite engineers, PMs, QA, DevOps, and UI/UX designers on demand — filling every skill gap without friction.',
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
        '@type': 'WebPage',
        '@id': 'https://devoid.pro/how-it-works#webpage',
        'url': 'https://devoid.pro/how-it-works',
        'name': 'How It Works — Devoid',
        'description': 'See how Devoid turns your team into an AI-native engineering organization.',
        'isPartOf': { '@id': 'https://devoid.pro/#website' }
      }
    ]
  })
};

function step(number, title, bodyHtml) {
  return '<div class="hiw-step">' +
    '<div class="hiw-step-number">' + number + '</div>' +
    '<div class="hiw-step-body">' +
      '<h3 class="hiw-step-title">' + title + '</h3>' +
      '<div class="hiw-step-text">' + bodyHtml + '</div>' +
    '</div>' +
  '</div>';
}

function list(items) {
  return '<ul class="hiw-list">' + items.map(function (item) { return '<li>' + item + '</li>'; }).join('') + '</ul>';
}

/**
 * Renders the How It Works page into appEl.
 * @param {HTMLElement} appEl
 * @param {object} _params  (unused — no route params)
 * @param {function} updateHead
 */
export function render(appEl, _params, updateHead) {
  appEl.innerHTML = `
    <div class="flex min-h-screen flex-col items-center bg-off-white text-off-black">
      <div class="flex-1 flex w-full max-w-[1204px] 2xl:max-w-[1440px] flex-col">

        <div class="flex-1 border-l border-r border-c-300">

          ${createNav(false, 'how-it-works')}

          <div style="position: relative;">
            <div class="blog-c-line"></div>
            <div class="blog-d-line"></div>
            <div class="blog-content-zone">

              <h1 class="blog-page-heading font-serif font-light text-5xl text-off-black tracking-tight" style="margin-bottom:20px;">How It Works</h1>

              <h2 class="hiw-lead-heading">Turn Your Team Into an AI-Native Engineering Organization</h2>
              <p class="hiw-lead-text">Whether you're a startup with 5 engineers or an enterprise with hundreds of contributors, Devoid helps you expand engineering capacity instantly.</p>

              ${step('01', 'Connect Your Product',
                '<p>Integrate your repositories, project management tools, documentation, and workflows into Devoid.</p>' +
                '<p>The platform builds a real-time understanding of your product, team structure, roadmap, and delivery process.</p>')}

              ${step('02', 'Deploy AI Agents',
                '<p>Start with AI agents for:</p>' +
                list(['Feature development', 'QA automation', 'Documentation', 'Code reviews', 'Bug investigation', 'Technical research', 'Project management support']) +
                '<p>Agents operate alongside your existing team.</p>')}

              ${step('03', 'Add Human Engineers On Demand',
                '<p>Need additional capacity?</p>' +
                '<p>Instantly expand with:</p>' +
                list(['Software Engineers', 'QA Engineers', 'Product Designers', 'Product Managers', 'DevOps Engineers', 'Technical Leads']) +
                '<p>Every engineer works through the same operating platform.</p>')}

              ${step('04', 'Deliver Faster',
                '<p>Humans and AI collaborate within a unified workflow.</p>' +
                '<p>Stakeholders gain visibility into:</p>' +
                list(['Active projects', 'Team performance', 'Delivery velocity', 'Engineering utilization', 'AI contribution', 'Product progress']))}

              <h2 class="hiw-section-title">The Engineering Capacity Cloud</h2>
              <p class="hiw-section-text">Traditional cloud providers let companies rent servers.</p>
              <p class="hiw-section-text">Devoid lets companies rent engineering capacity.</p>
              <p class="hiw-section-text">Instead of hiring full teams, managing contractors, and coordinating multiple vendors, organizations can access the exact combination of AI agents and human talent they need.</p>

              <div class="hiw-compare">
                <div class="hiw-compare-col">
                  <p class="hiw-compare-label">Infrastructure Cloud</p>
                  <p class="hiw-compare-value">Buy computing power.</p>
                </div>
                <div class="hiw-compare-col hiw-compare-col--devoid">
                  <p class="hiw-compare-label">Devoid</p>
                  <p class="hiw-compare-value">Buy engineering power.</p>
                </div>
              </div>

              <h2 class="hiw-section-title">Eagle View Dashboard</h2>
              <p class="hiw-section-text hiw-section-subhead">See Your Entire Product Organization From Above</p>
              <p class="hiw-section-text">Devoid gives leadership teams a complete view of product execution.</p>
              <p class="hiw-section-text">Monitor:</p>
              ${list(['AI agents', 'Human engineers', 'Projects', 'Product roadmaps', 'Sprint progress', 'Quality metrics', 'Release readiness', 'Team workload'])}
              <p class="hiw-section-text" style="margin-top:16px;">Everything visible in one place. No more jumping between tools.</p>

            </div>
          </div>

        </div>

        ${createFooter()}

      </div>
    </div>
  `;

  updateHead(HEAD_META);
}
