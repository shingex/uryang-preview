import { locales } from './locales.js';
import { mountChart } from './charts.js';
import { mountSharedFooter } from './footer.js';

mountSharedFooter();

const root = document.documentElement;
const storage = {
  get(key, session = false) { try { return (session ? window.sessionStorage : window.localStorage).getItem(key); } catch { return null; } },
  set(key, value, session = false) { try { (session ? window.sessionStorage : window.localStorage).setItem(key, value); } catch { /* Private mode still works. */ } }
};

let language = storage.get('ur-language') || 'zh-Hans';
if (language === 'zh') language = 'zh-Hans';
if (!Object.hasOwn(locales, language)) language = 'en';

function syncThemeMeta() {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) return;
  const bg = getComputedStyle(root).getPropertyValue('--ur-bg').trim();
  if (bg) meta.content = bg;
}

const DOCS_LANG_NOTICE = {
  'zh-Hans': '为确保内容准确性，策略和研究部分以英文原版呈现。',
  'zh-Hant': '為確保內容準確性，策略和研究部分以英文原版呈現。',
  ko: '내용의 정확성을 위해 전략 및 연구 본문은 영문 원문으로 제공됩니다.',
  ja: '内容の正確性を期すため、戦略および研究本文は英語原文で掲載しています。',
};

function syncDocsLangNotice(lang) {
  const hero = document.querySelector('.article-hero');
  if (!hero) return;
  let notice = document.querySelector('.ur-docs-lang-note');
  const text = DOCS_LANG_NOTICE[lang];
  if (!text) {
    if (notice) notice.hidden = true;
    return;
  }
  if (!notice) {
    notice = document.createElement('p');
    notice.className = 'ur-docs-lang-note';
    notice.setAttribute('role', 'note');
    notice.innerHTML =
      '<svg class="ur-docs-lang-note-icon" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><path d="M8 7.25v3.5"/><circle cx="8" cy="4.75" r="0.5" fill="currentColor" stroke="none"/></svg><span class="ur-docs-lang-note-text"></span>';
    hero.insertAdjacentElement('beforebegin', notice);
  }
  notice.hidden = false;
  notice.lang = lang;
  const label = notice.querySelector('.ur-docs-lang-note-text');
  if (label) label.textContent = text;
}

function setLanguage(value) {
  if (value === 'zh') value = 'zh-Hans';
  if (!Object.hasOwn(locales, value)) return;
  language = value;
  root.lang = value;
  const dictionary = locales[value];
  document.querySelectorAll('[data-i18n]').forEach(node => {
    const text = dictionary[node.dataset.i18n];
    if (text !== undefined) {
      node.textContent = text;
      node.lang = value;
    }
  });
  const tocAside = document.querySelector('.page-index');
  if (tocAside && dictionary.tocTitle) {
    tocAside.setAttribute('aria-label', dictionary.tocTitle);
  }
  syncDocsLangNotice(value);
  if (document.body.dataset.page === 'home') {
    document.title = `${dictionary.eyebrow} | URYANG`;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.content = dictionary.heroBody;
  }
  storage.set('ur-language', value);
}

// Listen to events emitted by the single shared header (/uryang-preview/shared/header.js)
window.addEventListener('uryang:language-change', event => {
  const next = event.detail && event.detail.language;
  if (next) setLanguage(next);
});

window.addEventListener('uryang:theme-change', () => {
  document.querySelector('.animate-u')?.classList.remove('play-u', 'is-paused');
  syncThemeMeta();
});

const systemTheme = matchMedia('(prefers-color-scheme: light)');
systemTheme.addEventListener('change', event => {
  if (!storage.get('ur-theme')) {
    const next = event.matches ? 'light' : 'dark';
    root.dataset.theme = next;
    syncThemeMeta();
    const host = document.querySelector('[data-uryang-header]');
    host?.__urHeaderController?.update({ theme: next });
  }
});

syncThemeMeta();
setLanguage(language);

const series = window.URYANG_NET_VALUE_DATA;
if (Array.isArray(series) && series.length) {
  document.querySelectorAll('#home-chart, #nav-chart').forEach(svg => mountChart(svg, series));
}

// Play the logo animation once per tab.
const u = document.querySelector('.animate-u');
if (u && !matchMedia('(prefers-reduced-motion: reduce)').matches && !storage.get('ur-u-played', true)) {
  storage.set('ur-u-played', '1', true);
  u.classList.add('play-u');
  const visibility = new IntersectionObserver(entries => {
    entries.forEach(entry => u.classList.toggle('is-paused', !entry.isIntersecting));
  });
  visibility.observe(u);
  u.addEventListener('animationend', event => {
    if (event.target.classList.contains('u-line') && event.target.style.getPropertyValue('--i') === '61') {
      u.classList.remove('play-u', 'is-paused');
      visibility.disconnect();
    }
  });
}

// Active section scroll-spy for left-rail table of contents on subpages
const tocLinks = [...document.querySelectorAll('.page-index a[href^="#"]')];
if (tocLinks.length) {
  const tocTargets = tocLinks
    .map(link => ({ link, section: document.getElementById(link.getAttribute('href').slice(1)) }))
    .filter(item => item.section);
  if (tocTargets.length) {
    const setActiveToc = id => {
      tocLinks.forEach(l => {
        if (l.getAttribute('href') === `#${id}`) l.setAttribute('aria-current', 'true');
        else l.removeAttribute('aria-current');
      });
    };
    const tocObserver = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) setActiveToc(visible[0].target.id);
    }, { rootMargin: '-12% 0px -65% 0px' });
    tocTargets.forEach(({ section }) => tocObserver.observe(section));
    tocLinks.forEach(link => {
      link.addEventListener('click', () => {
        const id = link.getAttribute('href').slice(1);
        setActiveToc(id);
      });
    });
    if (!tocLinks.some(l => l.getAttribute('aria-current') === 'true')) {
      setActiveToc(tocTargets[0].section.id);
    }
  }
}
