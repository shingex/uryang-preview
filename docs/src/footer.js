// Shared Footer component reused across all Uryang documentation subpages.
// Pixel-identical structure, links, typography, and hover interactions to src/uryang/components/Footer.tsx.

const REQUEST_ACCESS_URL = '#request-access';

const FOOTER_HTML = `
<div class="wrap ur-footer-wrap">
  <div class="ur-footer-grid">
    <div class="ur-footer-brand">
      <a href="/uryang-preview/" aria-label="Uryang" class="ur-footer-logo-link">
        <img class="logo-dark" src="/uryang-preview/assets/logo-dark.svg" alt="Uryang" width="119" height="26" />
        <img class="logo-light" src="/uryang-preview/assets/logo-light.svg" alt="Uryang" width="119" height="26" />
      </a>
      <p class="ur-footer-tagline" data-i18n="footerBrandNote">Quantitative research and non-custodial execution software for digital assets.</p>
      <div class="ur-footer-socials">
        <a href="https://x.com/uryang" target="_blank" rel="noreferrer" class="ur-footer-social">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          <span>X</span>
        </a>
        <a href="https://t.me/uryang" target="_blank" rel="noreferrer" class="ur-footer-social">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
            <path d="m21.854 2.147-10.94 10.939" />
          </svg>
          <span>Telegram</span>
        </a>
        <a href="mailto:contact@uryang.ai" class="ur-footer-social">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          <span>Email</span>
        </a>
      </div>
    </div>

    <div class="ur-footer-cols">
      <div class="ur-footer-col">
        <p class="ur-footer-col-title" data-i18n="footerColProduct">Product</p>
        <ul>
          <li><a href="/uryang-preview/docs/strategy.html" class="ur-footer-link" data-i18n="footerProd1">Performance</a></li>
          <li><a href="/uryang-preview/docs/framework.html" class="ur-footer-link" data-i18n="footerProd2">Capabilities</a></li>
          <li><a href="/uryang-preview/#strategies" class="ur-footer-link" data-i18n="footerProd3">Strategies</a></li>
          <li><a href="${REQUEST_ACCESS_URL}" class="ur-footer-link" data-i18n="footerProd4">Request access</a></li>
        </ul>
      </div>

      <div class="ur-footer-col">
        <p class="ur-footer-col-title" data-i18n="footerColResearch">Research &amp; Docs</p>
        <ul>
          <li><a href="/uryang-preview/docs/strategy.html#performance" class="ur-footer-link" data-i18n="footerRes1">NAV Track Record</a></li>
          <li><a href="/uryang-preview/docs/framework.html" class="ur-footer-link" data-i18n="footerRes2">Investment Framework</a></li>
          <li><a href="/uryang-preview/docs/research.html" class="ur-footer-link" data-i18n="footerRes3">Signal &amp; Wavelet Research</a></li>
          <li><a href="/uryang-preview/docs/notes.html" class="ur-footer-link" data-i18n="footerRes4">Calculation Notes</a></li>
        </ul>
      </div>

      <div class="ur-footer-col ur-footer-col-compliance">
        <p class="ur-footer-col-title" data-i18n="footerColCompliance">Legal &amp; Compliance</p>
        <ul>
          <li><a href="/uryang-preview/docs/legal.html#terms" class="ur-footer-link" data-i18n="footerComp1">Terms of Service</a></li>
          <li><a href="/uryang-preview/docs/legal.html#privacy" class="ur-footer-link" data-i18n="footerComp2">Privacy Policy</a></li>
          <li><a href="/uryang-preview/docs/legal.html#risk" class="ur-footer-link" data-i18n="footerComp3">Risk Disclosure</a></li>
        </ul>
      </div>
    </div>
  </div>

  <div class="ur-footer-bottom">
    <span class="ur-footer-copy" data-i18n="footerCopyright">© 2026 Uryang. All rights reserved.</span>
  </div>
</div>
`;

export function mountSharedFooter() {
  const target = document.querySelector('footer.site-footer');
  if (!target) return;
  target.classList.add('ur-shared-footer');
  target.innerHTML = FOOTER_HTML;
}
