/*
 * 100 Projects — core
 * ---------------------------------------------------------------------------
 * Shared namespace, catalogue indexes, persistent state (localStorage),
 * progress and interest calculations, formatting helpers, reusable HTML
 * fragments and dialogs. Views register themselves on HundredApp.views from
 * js/views/*.js; js/app.js wires routing and starts the platform.
 *
 * Classic script (no ES modules) so the platform works from file:// as well
 * as from any static web server.
 */
(function () {
  'use strict';

  var H = window.HundredProjects || { departments: [], projects: [] };
  var App = window.HundredApp = {};
  App.H = H;
  App.DEPARTMENTS = H.departments;
  App.PROJECTS = H.projects;
  App.views = {};

  var DEPARTMENTS = App.DEPARTMENTS;
  var PROJECTS = App.PROJECTS;
  var STORAGE_KEY = 'hundred-projects:v1';

  /* ---------------------------------------------------------------------
   * Lookup indexes
   * ------------------------------------------------------------------- */
  var deptById = {};
  DEPARTMENTS.forEach(function (dept) { deptById[dept.id] = dept; });
  var projectById = {};
  var projectIndex = {};
  var projectsByDept = {};
  PROJECTS.forEach(function (project, index) {
    projectById[project.id] = project;
    projectIndex[project.id] = index;
    if (!projectsByDept[project.deptId]) projectsByDept[project.deptId] = [];
    projectsByDept[project.deptId].push(project);
  });
  App.deptById = deptById;
  App.projectById = projectById;
  App.projectIndex = projectIndex;
  App.projectsByDept = projectsByDept;

  /* ---------------------------------------------------------------------
   * Constants
   * ------------------------------------------------------------------- */
  var STATUS = {
    'not-started': { label: 'Not started' },
    'in-progress': { label: 'In progress' },
    'completed': { label: 'Completed' }
  };
  var STATUS_KEYS = ['not-started', 'in-progress', 'completed'];
  var DIFFICULTY_ORDER = { Beginner: 1, Intermediate: 2, Advanced: 3 };

  var DIMENSIONS = [
    { key: 'enjoyment', label: 'Enjoyment', hint: 'How much do you enjoy this kind of work?' },
    { key: 'confidence', label: 'Confidence', hint: 'How confident do you feel using these tools and ideas?' },
    { key: 'understanding', label: 'Technical understanding', hint: 'How well do you understand the core concepts?' },
    { key: 'desire', label: 'Desire to explore further', hint: 'How curious are you to go deeper?' }
  ];

  /* Interdisciplinary combinations shown on Discover Your Domain. */
  var PATHWAYS = [
    {
      id: 'ai-cloud',
      label: 'AI + Cloud',
      pair: ['ai', 'cloud'],
      description: 'Train a model, then give it a dependable home. Pair a classifier that makes sense of images or text with containers, serverless functions, monitoring and cloud cost guardrails so the intelligence works reliably for real users.',
      starters: ['ai-02', 'cloud-02']
    },
    {
      id: 'data-bi',
      label: 'Data + Business Intelligence',
      pair: ['data', 'enterprise'],
      description: 'Turn tidy data into decisions that change how an organisation works. Model and visualise performance, then connect the insight to customer, finance and operational systems people use every day.',
      starters: ['data-03', 'enterprise-08']
    },
    {
      id: 'robotics-vision',
      label: 'Robotics + Computer Vision',
      pair: ['robotics', 'ai'],
      description: 'Give physical machines the ability to see. Combine cameras and image classifiers with sensors, servos and microcontrollers so a device can sense its surroundings, decide and act in the real world.',
      starters: ['robotics-06', 'ai-06']
    },
    {
      id: 'agentic-enterprise',
      label: 'Agentic AI + Enterprise Automation',
      pair: ['agentic', 'enterprise'],
      description: 'Pair tool-using AI with the workflows that run a business. Extract and reason over documents, route decisions through approval chains and keep a human in control with a clear audit trail around every automated action.',
      starters: ['agentic-05', 'enterprise-07']
    }
  ];

  /* Harmonised department accents drawn from the Mastery & Future Hope palette.
     The catalogue keeps its own accent hex for data integrity; views use these
     curated tones so every department sits comfortably beside navy, gold and sage. */
  var DEPT_ACCENTS = {
    digital: '#B98A2E',
    data: '#3F7A6A',
    ai: '#566C9F',
    agentic: '#7A6598',
    cloud: '#3E6F96',
    cyber: '#8A7440',
    software: '#A6575D',
    robotics: '#4C8063',
    enterprise: '#467983',
    emerging: '#6C6A9B'
  };
  function deptAccent(dept) {
    if (!dept) return '#D4AF37';
    return DEPT_ACCENTS[dept.id] || dept.accent || '#D4AF37';
  }
  App.deptAccent = deptAccent;

  App.STATUS = STATUS;
  App.STATUS_KEYS = STATUS_KEYS;
  App.DIFFICULTY_ORDER = DIFFICULTY_ORDER;
  App.DIMENSIONS = DIMENSIONS;
  App.PATHWAYS = PATHWAYS;
  App.STORAGE_KEY = STORAGE_KEY;

  /* ---------------------------------------------------------------------
   * Text helpers
   * ------------------------------------------------------------------- */
  var ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) { return ESC_MAP[ch]; });
  }

  function sentence(value) {
    var t = String(value == null ? '' : value).trim();
    if (!t) return '';
    return /[.!?]["”’']?$/.test(t) ? t : t + '.';
  }

  function stripEnd(value) {
    return String(value == null ? '' : value).trim().replace(/[.]+$/, '');
  }

  function lowerFirst(value) {
    var t = String(value == null ? '' : value);
    var first = t.split(/\s+/)[0] || '';
    if (/^[A-Z][a-z]/.test(first)) return t.charAt(0).toLowerCase() + t.slice(1);
    return t;
  }

  function joinAnd(items) {
    var list = (items || []).filter(Boolean);
    if (list.length < 2) return list.join('');
    return list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1];
  }

  function fold(value) {
    var text = String(value == null ? '' : value).toLowerCase();
    if (text.normalize) text = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return text;
  }

  function tokenize(value) {
    return fold(value).split(/[^a-z0-9+#]+/).filter(Boolean);
  }

  function pad2(number) {
    return String(number).padStart(2, '0');
  }

  function formatDate(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  App.esc = esc;
  App.sentence = sentence;
  App.stripEnd = stripEnd;
  App.lowerFirst = lowerFirst;
  App.joinAnd = joinAnd;
  App.fold = fold;
  App.tokenize = tokenize;
  App.pad2 = pad2;
  App.formatDate = formatDate;
  App.prefersReducedMotion = prefersReducedMotion;

  /* ---------------------------------------------------------------------
   * State and persistence
   * ------------------------------------------------------------------- */
  function freshState() {
    return { version: 1, progress: {}, interests: {} };
  }

  function sanitizeState(input) {
    var out = freshState();
    if (!input || typeof input !== 'object') return out;

    var progress = input.progress && typeof input.progress === 'object' ? input.progress : {};
    Object.keys(progress).forEach(function (id) {
      if (!projectById[id]) return;
      var src = progress[id] && typeof progress[id] === 'object' ? progress[id] : {};
      var status = STATUS_KEYS.indexOf(src.status) !== -1 ? src.status : 'not-started';
      var reflection = typeof src.reflection === 'string' ? src.reflection.slice(0, 4000) : '';
      var evidence = typeof src.evidence === 'string' ? src.evidence.slice(0, 300) : '';
      var confirmed = status === 'completed' && src.outcomeConfirmed === true;
      if (status === 'completed' && !confirmed) status = 'in-progress';
      var record = {
        status: status,
        outcomeConfirmed: confirmed,
        evidence: evidence,
        completedAt: confirmed && typeof src.completedAt === 'string' ? src.completedAt : null,
        reflection: reflection,
        updatedAt: typeof src.updatedAt === 'string' ? src.updatedAt : null,
        reflectionUpdatedAt: typeof src.reflectionUpdatedAt === 'string' ? src.reflectionUpdatedAt : null
      };
      if (record.status !== 'not-started' || record.reflection) out.progress[id] = record;
    });

    var interests = input.interests && typeof input.interests === 'object' ? input.interests : {};
    Object.keys(interests).forEach(function (id) {
      if (!deptById[id]) return;
      var src = interests[id] && typeof interests[id] === 'object' ? interests[id] : {};
      var record = {};
      var any = false;
      DIMENSIONS.forEach(function (dim) {
        var n = Number(src[dim.key]);
        record[dim.key] = (n >= 1 && n <= 5 && Math.floor(n) === n) ? n : 0;
        if (record[dim.key] > 0) any = true;
      });
      if (any) out.interests[id] = record;
    });

    return out;
  }

  var storageOk = (function () {
    try {
      var testKey = '__hp_storage_test__';
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      return true;
    } catch (err) {
      return false;
    }
  })();

  function loadState() {
    if (!storageOk) return freshState();
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return freshState();
      return sanitizeState(JSON.parse(raw));
    } catch (err) {
      return freshState();
    }
  }

  var state = loadState();
  var storageWarned = false;

  function getState() { return state; }
  function setState(next) { state = sanitizeState(next); }
  function replaceState(next) { state = next && typeof next === 'object' ? next : freshState(); }
  function isStorageAvailable() { return storageOk; }

  function persist() {
    if (!storageOk) {
      if (!storageWarned) {
        storageWarned = true;
        warnStorage();
      }
      return false;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (err) {
      storageOk = false;
      if (!storageWarned) {
        storageWarned = true;
        warnStorage();
      }
      return false;
    }
  }

  function warnStorage() {
    if (App.toast) App.toast('Browser storage is unavailable. Changes will not survive a reload.');
  }

  App.getState = getState;
  App.setState = setState;
  App.replaceState = replaceState;
  App.persist = persist;
  App.isStorageAvailable = isStorageAvailable;
  App.sanitizeState = sanitizeState;

  function blankProgress() {
    return {
      status: 'not-started',
      outcomeConfirmed: false,
      evidence: '',
      completedAt: null,
      reflection: '',
      updatedAt: null,
      reflectionUpdatedAt: null
    };
  }

  function getProgress(id) {
    return state.progress[id] || blankProgress();
  }

  function ensureProgress(id) {
    if (!state.progress[id]) state.progress[id] = blankProgress();
    return state.progress[id];
  }

  function statusOf(id) {
    return getProgress(id).status;
  }

  function cleanupProgress(id) {
    var rec = state.progress[id];
    if (rec && rec.status === 'not-started' && !rec.reflection) delete state.progress[id];
  }

  function isTouched(id) {
    var rec = getProgress(id);
    return rec.status !== 'not-started' || !!rec.reflection;
  }

  App.getProgress = getProgress;
  App.ensureProgress = ensureProgress;
  App.statusOf = statusOf;
  App.cleanupProgress = cleanupProgress;
  App.isTouched = isTouched;

  /* ---------------------------------------------------------------------
   * Progress and interest calculations
   * ------------------------------------------------------------------- */
  function computeStats(list) {
    var completed = 0;
    var inProgress = 0;
    var notStarted = 0;
    list.forEach(function (project) {
      var s = statusOf(project.id);
      if (s === 'completed') completed += 1;
      else if (s === 'in-progress') inProgress += 1;
      else notStarted += 1;
    });
    var total = list.length;
    return {
      total: total,
      completed: completed,
      inProgress: inProgress,
      notStarted: notStarted,
      remaining: total - completed,
      percent: total ? Math.round((completed / total) * 100) : 0
    };
  }

  function overallStats() {
    return computeStats(PROJECTS);
  }

  function deptStats(deptId) {
    return computeStats(projectsByDept[deptId] || []);
  }

  function deptInterest(deptId) {
    var rec = state.interests[deptId] || {};
    var rated = 0;
    var sum = 0;
    DIMENSIONS.forEach(function (dim) {
      var v = Number(rec[dim.key]) || 0;
      if (v > 0) { rated += 1; sum += v; }
    });
    return { avg: rated ? sum / rated : 0, rated: rated, values: rec };
  }

  function hasAnyInterest() {
    return DEPARTMENTS.some(function (dept) { return deptInterest(dept.id).rated > 0; });
  }

  function ratedDepartments() {
    return DEPARTMENTS.map(function (dept) {
      var info = deptInterest(dept.id);
      return { dept: dept, avg: info.avg, rated: info.rated };
    }).filter(function (entry) { return entry.rated > 0; }).sort(function (a, b) {
      if (b.avg !== a.avg) return b.avg - a.avg;
      if (b.rated !== a.rated) return b.rated - a.rated;
      return a.dept.index - b.dept.index;
    });
  }

  function pathwayForPair(idA, idB) {
    var pairKey = [idA, idB].slice().sort().join('+');
    for (var i = 0; i < PATHWAYS.length; i += 1) {
      if (PATHWAYS[i].pair.slice().sort().join('+') === pairKey) return PATHWAYS[i];
    }
    return null;
  }

  App.overallStats = overallStats;
  App.deptStats = deptStats;
  App.deptInterest = deptInterest;
  App.hasAnyInterest = hasAnyInterest;
  App.ratedDepartments = ratedDepartments;
  App.pathwayForPair = pathwayForPair;

  /* ---------------------------------------------------------------------
   * Inline icons (flat, 1.5px strokes)
   * ------------------------------------------------------------------- */
  function svg(paths, size) {
    return '<svg class="icon" width="' + (size || 16) + '" height="' + (size || 16) + '" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">' + paths + '</svg>';
  }
  var S = 'stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"';

  var ICON = {
    arrow: svg('<path d="M2.5 8h10.5M9 3.75 13.25 8 9 12.25" ' + S + '/>'),
    arrowLeft: svg('<path d="M13.5 8H3M7 3.75 2.75 8 7 12.25" ' + S + '/>'),
    arrowDown: svg('<path d="M8 2.5v10.5M3.75 9 8 13.25 12.25 9" ' + S + '/>'),
    arrowUpRight: svg('<path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" ' + S + '/>'),
    copy: svg('<rect x="5.75" y="5.75" width="7.75" height="7.75" rx="1" ' + S + '/><path d="M3.5 10.5H2.5v-8h8v1" ' + S + '/>'),
    check: svg('<path d="M2.75 8.5 6.25 12l7-8" ' + S + '/>'),
    search: svg('<circle cx="7" cy="7" r="4.25" ' + S + '/><path d="m10.25 10.25 3.25 3.25" ' + S + '/>'),
    close: svg('<path d="m4 4 8 8M12 4l-8 8" ' + S + '/>'),
    external: svg('<path d="M6.5 3.5H3v9.5h9.5V9.5M9.5 3h3.5v3.5M13 3 7.5 8.5" ' + S + '/>'),
    refresh: svg('<path d="M13.25 8a5.25 5.25 0 1 1-1.6-3.75M13.25 2.5v3.25H10" ' + S + '/>')
  };
  App.ICON = ICON;

  /* ---------------------------------------------------------------------
   * Reusable HTML fragments
   * ------------------------------------------------------------------- */
  function statusChipHTML(status, attrs) {
    var key = STATUS[status] ? status : 'not-started';
    return '<span class="status-chip status-' + key + '"' + (attrs || '') + '>' + STATUS[key].label + '</span>';
  }

  function progressBarHTML(value, max, label, options) {
    var opts = options || {};
    var safeMax = Number(max) || 0;
    var safeValue = Math.max(0, Math.min(safeMax, Number(value) || 0));
    var percent = safeMax ? (safeValue / safeMax) * 100 : 0;
    var valueText = opts.valueText || (safeValue + ' of ' + safeMax);
    return '<div class="progress' + (opts.className ? ' ' + opts.className : '') + '" role="progressbar" aria-label="' +
      esc(label) + '" aria-valuemin="0" aria-valuemax="' + safeMax + '" aria-valuenow="' + safeValue + '" aria-valuetext="' +
      esc(valueText) + '"><span style="width:' + percent.toFixed(1) + '%"></span></div>';
  }

  /* items: [{ label, href }] or [{ label }] for the current page */
  function breadcrumbHTML(items, label) {
    var lis = items.map(function (item, index) {
      var isLast = index === items.length - 1;
      if (isLast || !item.href) {
        return '<li aria-current="page">' + esc(item.label) + '</li>';
      }
      return '<li><a href="' + esc(item.href) + '">' + esc(item.label) + '</a></li>';
    }).join('');
    return '<nav class="breadcrumb" aria-label="' + esc(label || 'Breadcrumb') + '"><ol>' + lis + '</ol></nav>';
  }

  function deptCardHTML(dept, variant) {
    var stats = deptStats(dept.id);
    var isIndex = variant === 'index';
    return '<article class="dept-card' + (isIndex ? ' dept-card--index' : '') + '" style="--accent:' + esc(deptAccent(dept)) + '">' +
      '<div class="dept-card-top">' +
        '<span class="dept-num">' + pad2(dept.index) + '</span>' +
        '<span class="dept-swatch" aria-hidden="true"></span>' +
      '</div>' +
      '<h3 class="dept-card-title">' + esc(dept.name) + '</h3>' +
      '<p class="dept-card-desc">' + esc(dept.description) + '</p>' +
      (isIndex ? '<p class="dept-card-focus"><span class="mini-label">Focus</span> ' + esc(dept.focus) + '</p>' : '') +
      '<div class="dept-card-progress">' +
        '<div class="meta-row"><span><strong>' + stats.total + '</strong> projects</span><span><strong>' + stats.completed + '</strong> completed</span></div>' +
        progressBarHTML(stats.completed, stats.total, dept.name + ' completion progress', { className: 'progress--accent', valueText: stats.completed + ' of ' + stats.total + ' projects completed' }) +
        '<div class="meta-row meta-row-sub"><span>' + stats.percent + '% complete</span><span>' + stats.inProgress + ' in progress</span></div>' +
      '</div>' +
      '<a class="dept-card-action link-arrow" href="#/departments/' + esc(dept.id) + '" aria-label="Explore ' + esc(dept.name) + '">Explore ' + ICON.arrow + '</a>' +
    '</article>';
  }

  App.escAttr = esc;
  App.statusChipHTML = statusChipHTML;
  App.progressBarHTML = progressBarHTML;
  App.breadcrumbHTML = breadcrumbHTML;
  App.deptCardHTML = deptCardHTML;

  /* ---------------------------------------------------------------------
   * Toast (aria-live region lives in index.html)
   * ------------------------------------------------------------------- */
  var toastTimer = null;

  function toast(message) {
    var region = document.getElementById('toast-region');
    if (!region) return;
    region.textContent = message;
    region.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      region.classList.remove('is-visible');
    }, 3600);
  }

  App.toast = toast;

  /* ---------------------------------------------------------------------
   * Generic confirmation dialog
   * ------------------------------------------------------------------- */
  var confirmCallback = null;
  var dialogsReady = false;

  function initDialogs() {
    if (dialogsReady) return;
    dialogsReady = true;

    var confirmDialog = document.getElementById('confirm-dialog');
    var completionDialog = document.getElementById('completion-dialog');
    var completionForm = document.getElementById('completion-form');
    var completionConfirm = document.getElementById('completion-confirm');
    var completionSubmit = document.getElementById('completion-submit');
    var completionError = document.getElementById('completion-error');

    if (confirmDialog) {
      confirmDialog.addEventListener('close', function () {
        var callback = confirmCallback;
        confirmCallback = null;
        if (confirmDialog.returnValue === 'confirm' && typeof callback === 'function') callback();
      });
      confirmDialog.addEventListener('click', function (event) {
        if (event.target === confirmDialog) confirmDialog.close('cancel');
      });
    }

    if (completionDialog) {
      completionDialog.addEventListener('click', function (event) {
        if (event.target === completionDialog) completionDialog.close('cancel');
      });
      completionDialog.addEventListener('close', function () {
        completionContext = null;
        if (completionError) completionError.hidden = true;
      });
    }

    if (completionConfirm) {
      completionConfirm.addEventListener('change', function () {
        if (completionSubmit) completionSubmit.disabled = !completionConfirm.checked;
        if (completionConfirm.checked && completionError) completionError.hidden = true;
      });
    }

    var completionCancel = document.getElementById('completion-cancel');
    if (completionCancel) {
      completionCancel.addEventListener('click', function () {
        if (completionDialog) completionDialog.close('cancel');
      });
    }

    if (completionForm) {
      completionForm.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!completionContext) return;
        if (!completionConfirm.checked) {
          if (completionError) completionError.hidden = false;
          completionConfirm.focus();
          return;
        }
        var project = completionContext.project;
        var callback = completionContext.onDone;
        var evidence = (document.getElementById('completion-evidence').value || '').trim().slice(0, 300);
        var rec = ensureProgress(project.id);
        var now = new Date().toISOString();
        rec.status = 'completed';
        rec.outcomeConfirmed = true;
        rec.completedAt = rec.completedAt || now;
        rec.evidence = evidence;
        rec.updatedAt = now;
        persist();
        completionDialog.close('confirm');
        if (typeof callback === 'function') callback();
        toast('“' + project.title + '” marked as completed.');
      });
    }
  }

  function openConfirm(options) {
    var opts = options || {};
    var dialog = document.getElementById('confirm-dialog');
    if (!dialog || typeof dialog.showModal !== 'function') {
      if (typeof opts.onConfirm === 'function' && window.confirm(opts.title || 'Are you sure?')) opts.onConfirm();
      return;
    }
    confirmCallback = typeof opts.onConfirm === 'function' ? opts.onConfirm : null;
    document.getElementById('confirm-dialog-kicker').textContent = opts.kicker || 'Please confirm';
    document.getElementById('confirm-dialog-title').textContent = opts.title || 'Are you sure?';
    document.getElementById('confirm-dialog-desc').textContent = opts.description || '';
    var ok = document.getElementById('confirm-dialog-ok');
    ok.textContent = opts.confirmLabel || 'Confirm';
    ok.className = 'btn ' + (opts.danger ? 'btn-danger' : 'btn-primary');
    var cancel = document.getElementById('confirm-dialog-cancel');
    cancel.textContent = opts.cancelLabel || 'Cancel';
    if (dialog.open) dialog.close('cancel');
    dialog.returnValue = '';
    dialog.showModal();
  }

  var completionContext = null;

  function openCompletionDialog(project, onDone) {
    var dialog = document.getElementById('completion-dialog');
    if (!dialog || typeof dialog.showModal !== 'function') {
      var rec = ensureProgress(project.id);
      rec.status = 'completed';
      rec.outcomeConfirmed = true;
      rec.completedAt = rec.completedAt || new Date().toISOString();
      rec.updatedAt = new Date().toISOString();
      persist();
      if (typeof onDone === 'function') onDone();
      return;
    }
    if (dialog.open) dialog.close('cancel');
    var current = getProgress(project.id);
    var editing = current.status === 'completed' && current.outcomeConfirmed;
    completionContext = { project: project, onDone: onDone };

    document.getElementById('completion-dialog-title').textContent = editing ? 'Update your completion evidence' : 'Can you demonstrate the outcome?';
    document.getElementById('completion-outcome-text').textContent = project.outcome;
    document.getElementById('completion-checks-list').innerHTML = (project.prompt.checks || []).map(function (check) {
      return '<li>' + esc(check) + '</li>';
    }).join('');
    var evidenceInput = document.getElementById('completion-evidence');
    evidenceInput.value = current.evidence || '';
    var checkbox = document.getElementById('completion-confirm');
    checkbox.checked = editing;
    var submit = document.getElementById('completion-submit');
    submit.disabled = !editing;
    submit.textContent = editing ? 'Update confirmation' : 'Confirm completion';
    document.getElementById('completion-error').hidden = true;
    dialog.showModal();
    checkbox.focus();
  }

  App.initDialogs = initDialogs;
  App.openConfirm = openConfirm;
  App.openCompletionDialog = openCompletionDialog;

  /* ---------------------------------------------------------------------
   * Shared bits used while wiring views
   * ------------------------------------------------------------------- */
  function focusMain(preventScroll) {
    var main = document.getElementById('main-content');
    if (!main) return;
    try { main.focus({ preventScroll: preventScroll !== false }); } catch (err) { main.focus(); }
  }

  function scrollToElement(id, focusTarget) {
    var target = document.getElementById(id);
    if (!target) return;
    var behavior = prefersReducedMotion() ? 'auto' : 'smooth';
    target.scrollIntoView({ behavior: behavior, block: 'start' });
    if (focusTarget) {
      target.setAttribute('tabindex', '-1');
      window.setTimeout(function () {
        try { target.focus({ preventScroll: true }); } catch (err) { target.focus(); }
      }, prefersReducedMotion() ? 0 : 420);
    }
  }

  App.focusMain = focusMain;
  App.scrollToElement = scrollToElement;

  /* Clipboard with a graceful fallback for file:// and older browsers. */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '0';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.focus();
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  App.copyText = copyText;

  /* ---------------------------------------------------------------------
   * Search index (word-prefix matching across project and department data)
   * ------------------------------------------------------------------- */
  var searchIndex = {};
  PROJECTS.forEach(function (project) {
    var dept = deptById[project.deptId] || {};
    var parts = [
      project.title, project.category, project.difficulty, project.duration,
      project.statement, project.outcome, project.goal, project.challenge,
      dept.name, dept.short, dept.description, dept.focus
    ];
    (project.careers || []).forEach(function (c) { parts.push(c); });
    (project.frameworks || []).forEach(function (f) { parts.push(f); });
    (project.tools || []).forEach(function (t) { parts.push(t); });
    (project.concepts || []).forEach(function (c) { parts.push(c.name, c.what); });
    (project.technologies || []).forEach(function (t) { parts.push(t.name, t.what); });
    var tokens = {};
    tokenize(parts.join(' ')).forEach(function (word) { tokens[word] = true; });
    searchIndex[project.id] = Object.keys(tokens);
  });

  function matchesSearch(projectId, query) {
    var queryTokens = tokenize(query);
    if (!queryTokens.length) return true;
    var words = searchIndex[projectId] || [];
    return queryTokens.every(function (q) {
      return words.some(function (word) { return word.indexOf(q) === 0; });
    });
  }

  App.searchIndex = searchIndex;
  App.matchesSearch = matchesSearch;
})();
