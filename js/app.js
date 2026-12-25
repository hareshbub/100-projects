/*
 * 100 Projects — router and bootstrap
 * ---------------------------------------------------------------------------
 * Hash routes:
 *   #/overview                        landing page
 *   #/departments                     department directory
 *   #/departments/:id                 one department with its ten projects
 *   #/projects[?q=&dept=&difficulty=&status=&sort=]
 *   #/projects/:id                    one project workspace (brief, AI mentor, tracker)
 *   #/progress                        My Progress dashboard
 *   #/discover                        Discover Your Domain
 *   #/about                           About
 *
 * The shell has two modes, switched with body[data-view]:
 *   overview  → landing page with the pill navigation
 *   anything else → dashboard workspace with the sidebar and top bar
 */
(function () {
  'use strict';

  var App = window.HundredApp;
  var appEl = document.getElementById('app');
  var mainEl = document.getElementById('main-content');
  if (!App || !appEl) return;

  var currentRoute = null;
  var currentPath = null;
  var closeMobileNav = function () {};

  /* ---------------------------------------------------------------------
   * Routing
   * ------------------------------------------------------------------- */
  function decode(segment) {
    try { return decodeURIComponent(segment); } catch (err) { return segment; }
  }

  function resolveRoute() {
    var raw = window.location.hash ? window.location.hash.slice(1) : '';
    if (!raw) raw = '/overview';
    var qIndex = raw.indexOf('?');
    var pathPart = qIndex === -1 ? raw : raw.slice(0, qIndex);
    var queryPart = qIndex === -1 ? '' : raw.slice(qIndex + 1);
    var query;
    try { query = new URLSearchParams(queryPart); } catch (err) { query = new URLSearchParams(''); }

    if (!pathPart) pathPart = '/overview';
    if (pathPart.charAt(0) !== '/') pathPart = '/' + pathPart;
    if (pathPart.length > 1) pathPart = pathPart.replace(/\/+$/, '');
    var segments = pathPart.split('/').filter(Boolean).map(decode);

    if (segments.length === 0 || (segments.length === 1 && segments[0] === 'overview')) {
      return {
        name: 'overview', path: '/overview', params: {}, query: query,
        title: '100 Projects — Explore technology. Build real things. Discover your domain.'
      };
    }
    if (segments.length === 1 && segments[0] === 'departments') {
      return { name: 'departments', path: '/departments', params: {}, query: query, title: 'Departments · 100 Projects' };
    }
    if (segments.length === 2 && segments[0] === 'departments') {
      var dept = App.deptById[segments[1]];
      if (dept) {
        return { name: 'department', path: '/departments/' + dept.id, params: { id: dept.id }, query: query, title: dept.name + ' · 100 Projects' };
      }
    }
    if (segments.length === 1 && segments[0] === 'projects') {
      return { name: 'projects', path: '/projects', params: {}, query: query, title: 'All Projects · 100 Projects' };
    }
    if (segments.length === 2 && segments[0] === 'projects') {
      var project = App.projectById[segments[1]];
      if (project) {
        return { name: 'project', path: '/projects/' + project.id, params: { id: project.id }, query: query, title: project.title + ' · 100 Projects' };
      }
    }
    if (segments.length === 1 && segments[0] === 'progress') {
      return { name: 'progress', path: '/progress', params: {}, query: query, title: 'My Progress · 100 Projects' };
    }
    if (segments.length === 1 && segments[0] === 'discover') {
      return { name: 'discover', path: '/discover', params: {}, query: query, title: 'Discover Your Domain · 100 Projects' };
    }
    if (segments.length === 1 && segments[0] === 'about') {
      return { name: 'about', path: '/about', params: {}, query: query, title: 'About · 100 Projects' };
    }
    return { name: 'not-found', path: pathPart, params: {}, query: query, title: 'Page not found · 100 Projects' };
  }

  function updateNav(route) {
    var map = {
      overview: 'overview',
      departments: 'departments',
      department: 'departments',
      projects: 'projects',
      project: 'projects',
      progress: 'progress',
      discover: 'discover',
      about: 'about'
    };
    var active = map[route.name] || '';
    document.querySelectorAll('[data-nav]').forEach(function (link) {
      if (link.getAttribute('data-nav') === active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  /* ---------------------------------------------------------------------
   * App shell: landing vs workspace, topbar, sidebar progress, quick search
   * ------------------------------------------------------------------- */
  function contextLabel(route) {
    switch (route.name) {
      case 'overview': return 'Overview';
      case 'departments': return 'Departments';
      case 'department': {
        var dept = App.deptById[route.params.id];
        return dept ? dept.name : 'Departments';
      }
      case 'projects': return 'All Projects';
      case 'project': {
        var project = App.projectById[route.params.id];
        return project ? 'Project ' + project.number + ' of 100' : 'Project';
      }
      case 'progress': return 'My Progress';
      case 'discover': return 'Discover Your Domain';
      case 'about': return 'About';
      default: return 'Page not found';
    }
  }

  function syncShell(route) {
    // Landing only for the overview; every other view uses the workspace shell.
    document.body.setAttribute('data-view', route.name === 'overview' ? 'overview' : 'app');

    var contextEl = document.getElementById('topbar-context');
    if (contextEl) contextEl.textContent = contextLabel(route);

    var stats = App.overallStats();
    var countEl = document.getElementById('side-progress-count');
    if (countEl) countEl.textContent = stats.completed + ' / ' + stats.total;
    var barEl = document.getElementById('side-progress-bar');
    if (barEl) {
      barEl.setAttribute('aria-valuenow', String(stats.percent));
      barEl.setAttribute('aria-valuetext', stats.completed + ' of ' + stats.total + ' projects completed');
    }
    var fillEl = document.getElementById('side-progress-fill');
    if (fillEl) fillEl.style.width = stats.percent + '%';
    var topPct = document.getElementById('topbar-progress-pct');
    if (topPct) topPct.textContent = stats.percent + '%';

    var quickInput = document.getElementById('quick-search-input');
    if (quickInput) {
      var q = route.name === 'projects' ? (route.query.get('q') || '') : '';
      if (quickInput.value !== q) quickInput.value = q;
    }
  }

  function renderRoute(route) {
    var view = App.views[route.name] || App.views['not-found'];
    appEl.innerHTML = view.render(route);
    document.title = route.title;
    if (typeof view.init === 'function') view.init(route);
    updateNav(route);
    syncShell(route);
  }

  function handleRoute(isInitial) {
    var route = resolveRoute();
    var samePath = currentPath === route.path;
    currentRoute = route;
    currentPath = route.path;
    renderRoute(route);
    closeMobileNav();
    if (!samePath) {
      window.scrollTo(0, 0);
      if (!isInitial) App.focusMain(true);
    }
  }

  /* Re-render the current view in place (used after resets). */
  function refreshCurrentView(options) {
    var opts = options || {};
    var route = resolveRoute();
    currentRoute = route;
    currentPath = route.path;
    renderRoute(route);
    if (!opts.preserveFocus) App.focusMain(true);
  }
  App.refreshCurrentView = refreshCurrentView;
  App.getCurrentRoute = function () { return currentRoute; };

  /* ---------------------------------------------------------------------
   * Header navigation: sidebar on desktop, drawer on narrow screens
   * ------------------------------------------------------------------- */
  function initHeader() {
    var toggle = document.getElementById('nav-toggle');
    var nav = document.getElementById('primary-nav');
    var header = document.getElementById('site-header');
    var scrim = document.getElementById('nav-scrim');
    if (!toggle || !nav || !header) return;

    function setOpen(open) {
      nav.classList.toggle('is-open', open);
      header.classList.toggle('nav-open', open);
      document.body.classList.toggle('nav-open', open);
      if (scrim) scrim.hidden = !open;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      var label = toggle.querySelector('.nav-toggle-label');
      if (label) label.textContent = open ? 'Close' : 'Menu';
    }
    closeMobileNav = function () { setOpen(false); };

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest && event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('click', function (event) {
      if (toggle.getAttribute('aria-expanded') === 'true' && !header.contains(event.target)) setOpen(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1040 && toggle.getAttribute('aria-expanded') === 'true') setOpen(false);
    });
  }

  /* Quick search in the workspace top bar: jumps to All Projects with ?q=. */
  function initQuickSearch() {
    var form = document.getElementById('quick-search');
    var input = document.getElementById('quick-search-input');
    if (!form || !input) return;
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var q = input.value.trim();
      var next = '#/projects' + (q ? '?q=' + encodeURIComponent(q) : '');
      if (window.location.hash === next) {
        var route = resolveRoute();
        currentRoute = route;
        renderRoute(route);
      } else {
        window.location.hash = next;
      }
      input.blur();
    });
  }

  /* Press "/" anywhere in the workspace to jump into quick search. */
  function initShortcut() {
    document.addEventListener('keydown', function (event) {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
      if (document.body.getAttribute('data-view') === 'overview') return;
      if (document.querySelector('dialog[open]')) return;
      var target = event.target;
      if (target && target.closest) {
        if (target.closest('input, textarea, select, [contenteditable="true"]')) return;
      }
      var input = document.getElementById('quick-search-input');
      if (!input || !input.offsetParent) return;
      event.preventDefault();
      input.focus();
      input.select();
    });
  }

  /* ---------------------------------------------------------------------
   * Global helpers
   * ------------------------------------------------------------------- */
  function initGlobalClicks() {
    document.addEventListener('click', function (event) {
      var trigger = event.target.closest ? event.target.closest('[data-scroll-to]') : null;
      if (!trigger) return;
      event.preventDefault();
      App.scrollToElement(trigger.getAttribute('data-scroll-to'), true);
    });
  }

  function initSkipLink() {
    var skip = document.getElementById('skip-link');
    if (!skip) return;
    skip.addEventListener('click', function (event) {
      event.preventDefault();
      App.focusMain(false);
    });
  }

  function initStorageSync() {
    window.addEventListener('storage', function (event) {
      if (event.key !== App.STORAGE_KEY) return;
      if (event.newValue) {
        try {
          App.replaceState(App.sanitizeState(JSON.parse(event.newValue)));
        } catch (err) {
          App.replaceState(App.sanitizeState(null));
        }
      } else {
        App.replaceState(App.sanitizeState(null));
      }
      var route = resolveRoute();
      currentRoute = route;
      currentPath = route.path;
      renderRoute(route);
      App.toast('Progress updated from another tab.');
    });
  }

  function initFooterYear() {
    var el = document.getElementById('footer-year');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  function boot() {
    initFooterYear();
    App.initDialogs();
    initHeader();
    initQuickSearch();
    initShortcut();
    initSkipLink();
    initGlobalClicks();
    initStorageSync();
    window.addEventListener('hashchange', function () { handleRoute(false); });
    handleRoute(true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  void mainEl;
})();
