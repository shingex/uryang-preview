/* ==========================================================================
   Uryang Shared Top Navigation Component (Single Source of Truth)
   Used by BOTH React routes (/uryang, /uryang/pricing) and all 5 static
   documentation subpages (/uryang-preview/docs/*.html).
   Edit ONLY this file + /uryang-preview/shared/header.css to update navigation everywhere.
   ========================================================================== */
(function (global) {
  'use strict';

  var LANGUAGES = [
    { value: 'en', label: 'English', short: 'EN' },
    { value: 'zh-Hans', label: '简体中文', short: '简' },
    { value: 'zh-Hant', label: '繁體中文', short: '繁' },
    { value: 'ja', label: '日本語', short: '日' },
    { value: 'ko', label: '한국어', short: '한' },
  ];

  var NAV_LINKS = [
    { key: 'home', href: '/uryang-preview/' },
    { key: 'performance', href: '/uryang-preview/docs/strategy.html' },
    { key: 'capabilities', href: '/uryang-preview/docs/framework.html' },
    { key: 'research', href: '/uryang-preview/docs/research.html' },
    { key: 'woox', href: '/uryang-preview/woox/' },
  ];

  var I18N = {
    'zh-Hans': {
      home: '首页',
      performance: '策略表现',
      capabilities: '核心能力',
      research: '研究',
      woox: 'WOO X Pro 接入',
      cta: '运行回测',
      ctaAccess: '申请接入',
      switchToLight: '切换至浅色模式',
      switchToDark: '切换至深色模式',
      language: '切换语言',
      openMenu: '打开菜单',
      closeMenu: '关闭菜单',
    },
    en: {
      home: 'Home',
      performance: 'Performance',
      capabilities: 'Capabilities',
      research: 'Research',
      woox: 'WOO X Pro',
      cta: 'Run backtest',
      ctaAccess: 'Request access',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      language: 'Language',
      openMenu: 'Open navigation',
      closeMenu: 'Close navigation',
    },
    'zh-Hant': {
      home: '首頁',
      performance: '策略表現',
      capabilities: '核心能力',
      research: '研究',
      woox: 'WOO X Pro 接入',
      cta: '運行回測',
      ctaAccess: '申請接入',
      switchToLight: '切換至淺色模式',
      switchToDark: '切換至深色模式',
      language: '切換語言',
      openMenu: '開啟選單',
      closeMenu: '關閉選單',
    },
    ko: {
      home: '홈',
      performance: '성과',
      capabilities: '핵심 역량',
      research: '연구',
      woox: 'WOO X Pro 연동',
      cta: '백테스트 실행',
      ctaAccess: '연동 신청',
      switchToLight: '라이트 모드로 전환',
      switchToDark: '다크 모드로 전환',
      language: '언어 선택',
      openMenu: '메뉴 열기',
      closeMenu: '메뉴 닫기',
    },
    ja: {
      home: 'ホーム',
      performance: '実績',
      capabilities: 'コア機能',
      research: '研究',
      woox: 'WOO X Pro 連携',
      cta: 'バックテスト実行',
      ctaAccess: '接続申請',
      switchToLight: 'ライトモードへ切替',
      switchToDark: 'ダークモードへ切替',
      language: '言語を選択',
      openMenu: 'メニューを開く',
      closeMenu: 'メニューを閉じる',
    },
  };

  var ICON_SUN =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="4"/>' +
    '<path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>' +
    '</svg>';

  var ICON_MOON =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>' +
    '</svg>';

  var ICON_CHEVRON =
    '<svg class="ur-sh-lang-chevron" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="m6 9 6 6 6-6"/>' +
    '</svg>';

  var ICON_MENU =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 7h16M4 12h16M4 17h16"/>' +
    '</svg>';

  var ICON_CLOSE =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M18 6 6 18M6 6l12 12"/>' +
    '</svg>';

  function normalizeLanguage(lang) {
    if (lang === 'zh') return 'zh-Hans';
    return Object.prototype.hasOwnProperty.call(I18N, lang) ? lang : 'zh-Hans';
  }

  function normalizeTheme(theme) {
    return theme === 'light' ? 'light' : 'dark';
  }

  function readSavedLanguage() {
    try {
      var saved =
        global.localStorage.getItem('ur-language') ||
        global.localStorage.getItem('uryang-v2-locale');
      if (saved) return normalizeLanguage(saved);
    } catch (e) {}
    return 'zh-Hans';
  }

  function readSavedTheme() {
    var attr = global.document && global.document.documentElement.dataset.theme;
    if (attr === 'light' || attr === 'dark') return attr;
    try {
      var saved =
        global.localStorage.getItem('ur-theme') ||
        global.localStorage.getItem('uryang-v2-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (e) {}
    return 'dark';
  }

  function getLangShort(lang) {
    for (var i = 0; i < LANGUAGES.length; i++) {
      if (LANGUAGES[i].value === lang) return LANGUAGES[i].short;
    }
    return '简';
  }

  function getCtaLabel(dict, ctaMode) {
    return ctaMode === 'access' && dict.ctaAccess ? dict.ctaAccess : dict.cta;
  }

  function buildHTML(state, useButtonCta) {
    var dict = I18N[state.language] || I18N['zh-Hans'];
    var ctaText = getCtaLabel(dict, state.ctaMode);
    var themeLabel = state.theme === 'dark' ? dict.switchToLight : dict.switchToDark;
    var themeIcon = state.theme === 'dark' ? ICON_SUN : ICON_MOON;

    var desktopLinks = NAV_LINKS.map(function (item) {
      var cur = state.activePath === item.href ? ' aria-current="page"' : '';
      return (
        '<a class="ur-sh-nav-item" href="' +
        item.href +
        '" data-nav-key="' +
        item.key +
        '"' +
        cur +
        '>' +
        dict[item.key] +
        '</a>'
      );
    }).join('');

    var mobileLinks = NAV_LINKS.map(function (item) {
      var cur = state.activePath === item.href ? ' aria-current="page"' : '';
      return (
        '<a class="ur-sh-mobile-link" href="' +
        item.href +
        '" data-nav-key="' +
        item.key +
        '"' +
        cur +
        '>' +
        '<span class="ur-sh-mobile-bar" aria-hidden="true"></span>' +
        '<span data-mobile-label="' +
        item.key +
        '">' +
        dict[item.key] +
        '</span>' +
        '</a>'
      );
    }).join('');

    var langOptions = LANGUAGES.map(function (l) {
      var selected = l.value === state.language ? 'true' : 'false';
      return (
        '<button type="button" class="ur-sh-lang-option" role="option" data-lang="' +
        l.value +
        '" aria-selected="' +
        selected +
        '">' +
        '<span>' +
        l.label +
        '</span>' +
        '<span class="ur-sh-lang-dot" aria-hidden="true"></span>' +
        '</button>'
      );
    }).join('');

    var ctaDesktop = useButtonCta
      ? '<button type="button" class="ur-sh-cta" data-sh-cta>' + ctaText + '</button>'
      : '<a class="ur-sh-cta" href="/uryang-preview/?backtest=1" data-sh-cta>' + ctaText + '</a>';

    var ctaMobile = useButtonCta
      ? '<button type="button" class="ur-sh-mobile-cta" data-sh-mobile-cta>' + ctaText + '</button>'
      : '<a class="ur-sh-mobile-cta" href="/uryang-preview/?backtest=1" data-sh-mobile-cta>' + ctaText + '</a>';

    return (
      '<header class="ur-shared-header" data-theme="' +
      state.theme +
      '">' +
      '<div class="ur-sh-backdrop" aria-hidden="true"></div>' +
      '<div class="ur-sh-inner">' +
      '<a class="ur-sh-brand" href="/uryang-preview/" aria-label="Uryang Home">' +
      '<img class="ur-sh-logo-dark" src="/uryang-preview/assets/logo-dark.svg" alt="Uryang" width="119" height="26"/>' +
      '<img class="ur-sh-logo-light" src="/uryang-preview/assets/logo-light.svg" alt="Uryang" width="119" height="26"/>' +
      '</a>' +
      '<nav class="ur-sh-nav" aria-label="Primary">' +
      desktopLinks +
      '<span class="ur-sh-indicator" aria-hidden="true"></span>' +
      '</nav>' +
      '<div class="ur-sh-tools">' +
      '<span class="ur-sh-chamfer ur-sh-chamfer-sq">' +
      '<button type="button" class="ur-sh-chamfer-inner ur-sh-theme-btn" data-sh-theme aria-label="' +
      themeLabel +
      '" title="' +
      themeLabel +
      '">' +
      themeIcon +
      '</button>' +
      '</span>' +
      '<div class="ur-sh-lang" data-sh-lang data-open="false">' +
      '<span class="ur-sh-chamfer" data-sh-lang-shell>' +
      '<button type="button" class="ur-sh-chamfer-inner ur-sh-lang-trigger" data-sh-lang-trigger aria-label="' +
      dict.language +
      '" aria-haspopup="listbox" aria-expanded="false">' +
      '<span data-sh-lang-short>' +
      getLangShort(state.language) +
      '</span>' +
      ICON_CHEVRON +
      '</button>' +
      '</span>' +
      '<div class="ur-sh-lang-popover" data-sh-lang-popover hidden>' +
      '<div class="ur-sh-lang-menu" role="listbox" aria-label="' +
      dict.language +
      '">' +
      langOptions +
      '</div>' +
      '</div>' +
      '</div>' +
      ctaDesktop +
      '<span class="ur-sh-chamfer ur-sh-chamfer-sq ur-sh-menu-wrap">' +
      '<button type="button" class="ur-sh-chamfer-inner ur-sh-menu-btn" data-sh-menu aria-label="' +
      dict.openMenu +
      '" aria-expanded="false">' +
      ICON_MENU +
      '</button>' +
      '</span>' +
      '</div>' +
      '</div>' +
      '<div class="ur-sh-mobile-panel" data-sh-mobile-panel hidden>' +
      '<nav class="ur-sh-mobile-nav" aria-label="Mobile navigation">' +
      mobileLinks +
      '</nav>' +
      '<div class="ur-sh-mobile-cta-wrap">' +
      ctaMobile +
      '</div>' +
      '</div>' +
      '</header>'
    );
  }

  function mount(hostEl, options) {
    if (!hostEl) return null;
    options = options || {};

    var state = {
      theme: normalizeTheme(options.theme != null ? options.theme : readSavedTheme()),
      language: normalizeLanguage(
        options.language != null ? options.language : readSavedLanguage()
      ),
      activePath: options.activePath || hostEl.getAttribute('data-active-path') || '',
      ctaMode: options.ctaMode === 'access' ? 'access' : 'backtest',
      langOpen: false,
      mobileOpen: false,
      hoveredLink: null,
    };

    var callbacks = {
      onToggleTheme: typeof options.onToggleTheme === 'function' ? options.onToggleTheme : null,
      onSelectLanguage:
        typeof options.onSelectLanguage === 'function' ? options.onSelectLanguage : null,
      onOpenBacktest: typeof options.onOpenBacktest === 'function' ? options.onOpenBacktest : null,
      onCtaClick: typeof options.onCtaClick === 'function' ? options.onCtaClick : null,
    };

    hostEl.innerHTML = buildHTML(state, Boolean(callbacks.onCtaClick || callbacks.onOpenBacktest));

    var headerEl = hostEl.querySelector('.ur-shared-header');
    var navEl = hostEl.querySelector('.ur-sh-nav');
    var indicatorEl = hostEl.querySelector('.ur-sh-indicator');
    var themeBtn = hostEl.querySelector('[data-sh-theme]');
    var langWrap = hostEl.querySelector('[data-sh-lang]');
    var langShell = hostEl.querySelector('[data-sh-lang-shell]');
    var langTrigger = hostEl.querySelector('[data-sh-lang-trigger]');
    var langShortEl = hostEl.querySelector('[data-sh-lang-short]');
    var langPopover = hostEl.querySelector('[data-sh-lang-popover]');
    var menuBtn = hostEl.querySelector('[data-sh-menu]');
    var mobilePanel = hostEl.querySelector('[data-sh-mobile-panel]');
    var ctaDesktopEl = hostEl.querySelector('[data-sh-cta]');
    var ctaMobileEl = hostEl.querySelector('[data-sh-mobile-cta]');

    function syncScrolled() {
      if (!headerEl) return;
      headerEl.classList.toggle('is-scrolled', global.scrollY > 18);
    }

    function syncIndicator() {
      if (!navEl || !indicatorEl) return;
      var target = state.hoveredLink || navEl.querySelector('a[aria-current="page"]');
      if (!target) {
        indicatorEl.style.opacity = '0';
        return;
      }
      indicatorEl.style.width = target.offsetWidth + 'px';
      indicatorEl.style.transform = 'translate3d(' + target.offsetLeft + 'px, 0, 0)';
      indicatorEl.style.opacity = '1';
    }

    function setLangOpen(open) {
      state.langOpen = Boolean(open);
      if (langWrap) langWrap.dataset.open = state.langOpen ? 'true' : 'false';
      if (langShell) {
        if (state.langOpen) langShell.dataset.open = 'true';
        else delete langShell.dataset.open;
      }
      if (langTrigger) langTrigger.setAttribute('aria-expanded', state.langOpen ? 'true' : 'false');
      if (langPopover) langPopover.hidden = !state.langOpen;
    }

    function setMobileOpen(open) {
      state.mobileOpen = Boolean(open);
      var dict = I18N[state.language] || I18N['zh-Hans'];
      if (mobilePanel) mobilePanel.hidden = !state.mobileOpen;
      if (menuBtn) {
        menuBtn.setAttribute('aria-expanded', state.mobileOpen ? 'true' : 'false');
        menuBtn.setAttribute('aria-label', state.mobileOpen ? dict.closeMenu : dict.openMenu);
        menuBtn.innerHTML = state.mobileOpen ? ICON_CLOSE : ICON_MENU;
      }
    }

    function applyState() {
      var dict = I18N[state.language] || I18N['zh-Hans'];
      if (headerEl) headerEl.dataset.theme = state.theme;

      if (themeBtn) {
        var themeLabel = state.theme === 'dark' ? dict.switchToLight : dict.switchToDark;
        themeBtn.setAttribute('aria-label', themeLabel);
        themeBtn.setAttribute('title', themeLabel);
        themeBtn.innerHTML = state.theme === 'dark' ? ICON_SUN : ICON_MOON;
      }

      if (langShortEl) langShortEl.textContent = getLangShort(state.language);
      if (langTrigger) langTrigger.setAttribute('aria-label', dict.language);

      hostEl.querySelectorAll('.ur-sh-lang-option').forEach(function (opt) {
        opt.setAttribute(
          'aria-selected',
          opt.getAttribute('data-lang') === state.language ? 'true' : 'false'
        );
      });

      hostEl.querySelectorAll('.ur-sh-nav-item').forEach(function (link) {
        var key = link.getAttribute('data-nav-key');
        if (key && dict[key]) link.textContent = dict[key];
        if (link.getAttribute('href') === state.activePath) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });

      hostEl.querySelectorAll('.ur-sh-mobile-link').forEach(function (link) {
        var key = link.getAttribute('data-nav-key');
        var labelSpan = link.querySelector('[data-mobile-label]');
        if (key && labelSpan && dict[key]) labelSpan.textContent = dict[key];
        if (link.getAttribute('href') === state.activePath) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });

      var ctaText = getCtaLabel(dict, state.ctaMode);
      if (ctaDesktopEl) ctaDesktopEl.textContent = ctaText;
      if (ctaMobileEl) ctaMobileEl.textContent = ctaText;

      if (menuBtn) {
        menuBtn.setAttribute('aria-label', state.mobileOpen ? dict.closeMenu : dict.openMenu);
      }

      syncIndicator();
    }

    // Event bindings
    function onThemeClick() {
      if (callbacks.onToggleTheme) {
        callbacks.onToggleTheme();
        return;
      }
      var next = state.theme === 'light' ? 'dark' : 'light';
      state.theme = next;
      global.document.documentElement.dataset.theme = next;
      try {
        global.localStorage.setItem('ur-theme', next);
      } catch (e) {}
      var metaTheme = global.document.querySelector('meta[name="theme-color"]');
      if (metaTheme) metaTheme.content = next === 'light' ? '#F2F8F5' : '#0C1715';
      applyState();
      global.dispatchEvent(new CustomEvent('uryang:theme-change', { detail: { theme: next } }));
    }

    function onLangTriggerClick(e) {
      e.stopPropagation();
      setLangOpen(!state.langOpen);
    }

    function onLangOptionClick(e) {
      var btn = e.currentTarget;
      var nextLang = normalizeLanguage(btn.getAttribute('data-lang'));
      setLangOpen(false);
      if (callbacks.onSelectLanguage) {
        callbacks.onSelectLanguage(nextLang);
        return;
      }
      state.language = nextLang;
      try {
        global.localStorage.setItem('ur-language', nextLang);
      } catch (err) {}
      applyState();
      global.dispatchEvent(
        new CustomEvent('uryang:language-change', { detail: { language: nextLang } })
      );
    }

    function onDocPointerDown(e) {
      if (state.langOpen && langWrap && !langWrap.contains(e.target)) {
        setLangOpen(false);
      }
    }

    function onWindowKeyDown(e) {
      if (e.key === 'Escape') {
        if (state.langOpen) setLangOpen(false);
        if (state.mobileOpen) setMobileOpen(false);
      }
    }

    function onMenuClick() {
      setMobileOpen(!state.mobileOpen);
    }

    function onCtaClick() {
      var handler = callbacks.onCtaClick || callbacks.onOpenBacktest;
      if (handler) {
        setMobileOpen(false);
        handler();
      }
    }

    function onNavLeave() {
      state.hoveredLink = null;
      syncIndicator();
    }

    function onNavFocusOut(e) {
      if (navEl && !navEl.contains(e.relatedTarget)) {
        state.hoveredLink = null;
        syncIndicator();
      }
    }

    var desktopNavItems = navEl ? Array.prototype.slice.call(navEl.querySelectorAll('.ur-sh-nav-item')) : [];
    var navItemHandlers = desktopNavItems.map(function (link) {
      var enter = function () {
        state.hoveredLink = link;
        syncIndicator();
      };
      link.addEventListener('mouseenter', enter);
      link.addEventListener('focus', enter);
      return { link: link, enter: enter };
    });

    if (navEl) {
      navEl.addEventListener('mouseleave', onNavLeave);
      navEl.addEventListener('focusout', onNavFocusOut);
    }
    if (themeBtn) themeBtn.addEventListener('click', onThemeClick);
    if (langTrigger) langTrigger.addEventListener('click', onLangTriggerClick);
    if (menuBtn) menuBtn.addEventListener('click', onMenuClick);
    var hasCtaHandler = Boolean(callbacks.onCtaClick || callbacks.onOpenBacktest);
    if (ctaDesktopEl && hasCtaHandler) ctaDesktopEl.addEventListener('click', onCtaClick);
    if (ctaMobileEl && hasCtaHandler) ctaMobileEl.addEventListener('click', onCtaClick);

    var langOptEls = Array.prototype.slice.call(hostEl.querySelectorAll('.ur-sh-lang-option'));
    langOptEls.forEach(function (opt) {
      opt.addEventListener('click', onLangOptionClick);
    });

    var mobileLinkEls = Array.prototype.slice.call(hostEl.querySelectorAll('.ur-sh-mobile-link'));
    function onMobileLinkClick() {
      setMobileOpen(false);
    }
    mobileLinkEls.forEach(function (el) {
      el.addEventListener('click', onMobileLinkClick);
    });

    global.addEventListener('scroll', syncScrolled, { passive: true });
    global.document.addEventListener('pointerdown', onDocPointerDown);
    global.addEventListener('keydown', onWindowKeyDown);

    var ro = null;
    if (navEl && typeof global.ResizeObserver !== 'undefined') {
      ro = new global.ResizeObserver(syncIndicator);
      ro.observe(navEl);
    }
    if (global.document.fonts && global.document.fonts.ready) {
      global.document.fonts.ready.then(syncIndicator).catch(function () {});
    }

    syncScrolled();
    syncIndicator();
    var rafId = global.requestAnimationFrame(function () {
      if (indicatorEl) indicatorEl.dataset.ready = 'true';
    });

    return {
      update: function (next) {
        if (!next) return;
        if (next.theme != null) state.theme = normalizeTheme(next.theme);
        if (next.language != null) state.language = normalizeLanguage(next.language);
        if (next.activePath != null) state.activePath = next.activePath;
        if (next.ctaMode != null) state.ctaMode = next.ctaMode === 'access' ? 'access' : 'backtest';
        if (typeof next.onToggleTheme === 'function') callbacks.onToggleTheme = next.onToggleTheme;
        if (typeof next.onSelectLanguage === 'function')
          callbacks.onSelectLanguage = next.onSelectLanguage;
        if (typeof next.onOpenBacktest === 'function')
          callbacks.onOpenBacktest = next.onOpenBacktest;
        if (typeof next.onCtaClick === 'function') callbacks.onCtaClick = next.onCtaClick;
        applyState();
      },
      destroy: function () {
        global.cancelAnimationFrame(rafId);
        if (ro) ro.disconnect();
        global.removeEventListener('scroll', syncScrolled);
        global.document.removeEventListener('pointerdown', onDocPointerDown);
        global.removeEventListener('keydown', onWindowKeyDown);
        if (navEl) {
          navEl.removeEventListener('mouseleave', onNavLeave);
          navEl.removeEventListener('focusout', onNavFocusOut);
        }
        navItemHandlers.forEach(function (h) {
          h.link.removeEventListener('mouseenter', h.enter);
          h.link.removeEventListener('focus', h.enter);
        });
        if (themeBtn) themeBtn.removeEventListener('click', onThemeClick);
        if (langTrigger) langTrigger.removeEventListener('click', onLangTriggerClick);
        if (menuBtn) menuBtn.removeEventListener('click', onMenuClick);
        if (ctaDesktopEl && hasCtaHandler)
          ctaDesktopEl.removeEventListener('click', onCtaClick);
        if (ctaMobileEl && hasCtaHandler)
          ctaMobileEl.removeEventListener('click', onCtaClick);
        langOptEls.forEach(function (opt) {
          opt.removeEventListener('click', onLangOptionClick);
        });
        mobileLinkEls.forEach(function (el) {
          el.removeEventListener('click', onMobileLinkClick);
        });
        hostEl.innerHTML = '';
      },
    };
  }

  global.UryangHeader = {
    LANGUAGES: LANGUAGES,
    NAV_LINKS: NAV_LINKS,
    I18N: I18N,
    mount: mount,
  };

  // Auto-mount synchronously on static documentation pages (zero flash / zero shift)
  if (global.document) {
    var autoHosts = global.document.querySelectorAll('[data-uryang-header]');
    for (var i = 0; i < autoHosts.length; i++) {
      var host = autoHosts[i];
      if (!host.__urHeaderController) {
        host.__urHeaderController = mount(host);
      }
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
