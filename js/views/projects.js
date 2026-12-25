/*
 * View: All Projects — search, filters, sort and empty states
 */
(function () {
  'use strict';

  var App = window.HundredApp;
  var esc = App.esc;
  var ICON = App.ICON;

  var DIFFICULTIES = [
    { key: 'all', label: 'All levels' },
    { key: 'beginner', label: 'Beginner' },
    { key: 'intermediate', label: 'Intermediate' },
    { key: 'advanced', label: 'Advanced' }
  ];
  var STATUS_OPTIONS = [
    { key: 'all', label: 'Any status' },
    { key: 'not-started', label: 'Not started' },
    { key: 'in-progress', label: 'In progress' },
    { key: 'completed', label: 'Completed' }
  ];

  function defaultFilters() {
    return { q: '', dept: 'all', difficulty: 'all', status: 'all', sort: 'number' };
  }

  function readQuery(query) {
    var filters = defaultFilters();
    if (!query) return filters;
    var q = (query.get('q') || '').slice(0, 80);
    if (q.trim()) filters.q = q;
    var dept = query.get('dept');
    if (dept && App.deptById[dept]) filters.dept = dept;
    var difficulty = (query.get('difficulty') || '').toLowerCase();
    if (DIFFICULTIES.some(function (d) { return d.key === difficulty; })) filters.difficulty = difficulty;
    var status = query.get('status');
    if (STATUS_OPTIONS.some(function (s) { return s.key === status; })) filters.status = status;
    var sort = query.get('sort');
    if (sort === 'title' || sort === 'difficulty' || sort === 'number') filters.sort = sort;
    return filters;
  }

  function hasActiveFilters(filters) {
    return !!(filters.q.trim() || filters.dept !== 'all' || filters.difficulty !== 'all' || filters.status !== 'all' || filters.sort !== 'number');
  }

  function filterProjects(filters) {
    var list = App.PROJECTS.filter(function (project) {
      if (filters.dept !== 'all' && project.deptId !== filters.dept) return false;
      if (filters.difficulty !== 'all' && project.difficulty.toLowerCase() !== filters.difficulty) return false;
      if (filters.status !== 'all' && App.statusOf(project.id) !== filters.status) return false;
      return App.matchesSearch(project.id, filters.q);
    });
    if (filters.sort === 'title') {
      list.sort(function (a, b) { return a.title.localeCompare(b.title); });
    } else if (filters.sort === 'difficulty') {
      list.sort(function (a, b) {
        return (App.DIFFICULTY_ORDER[a.difficulty] - App.DIFFICULTY_ORDER[b.difficulty]) || (a.number - b.number);
      });
    } else {
      list.sort(function (a, b) { return a.number - b.number; });
    }
    return list;
  }

  function projectItemHTML(project) {
    var dept = App.deptById[project.deptId];
    return '<li class="project-item" style="--accent:' + esc(App.deptAccent(dept)) + '">' +
      '<div class="project-item-num" aria-hidden="true">' + project.number + '</div>' +
      '<div class="project-item-main">' +
        '<div class="project-item-head">' +
          '<h3 class="project-item-title"><a href="#/projects/' + esc(project.id) + '"><span class="sr-only">Project ' + project.number + ': </span>' + esc(project.title) + '</a></h3>' +
          App.statusChipHTML(App.statusOf(project.id)) +
        '</div>' +
        '<p class="project-item-dept">' + esc(dept.name) + ' <span class="dot" aria-hidden="true">·</span> ' + esc(project.category) + '</p>' +
        '<p class="project-item-statement">' + esc(project.statement) + '</p>' +
        '<ul class="project-meta" aria-label="Project details">' +
          '<li class="tag">' + esc(project.difficulty) + '</li>' +
          '<li class="tag">' + esc(project.duration) + '</li>' +
        '</ul>' +
      '</div>' +
      '<div class="project-item-action">' +
        '<a class="btn btn-outline btn-sm" href="#/projects/' + esc(project.id) + '" aria-label="View project ' + project.number + ': ' + esc(project.title) + '">View project ' + ICON.arrow + '</a>' +
      '</div>' +
    '</li>';
  }

  function chipGroupHTML(groupName, label, options, dataAttr, activeKey) {
    var buttons = options.map(function (option) {
      return '<button type="button" class="chip" ' + dataAttr + '="' + esc(option.key) + '" aria-pressed="' + (option.key === activeKey ? 'true' : 'false') + '">' + esc(option.label) + '</button>';
    }).join('');
    return '<div class="filter-field">' +
      '<span class="filter-label" id="filter-' + groupName + '-label">' + esc(label) + '</span>' +
      '<div class="chip-group" role="group" aria-labelledby="filter-' + groupName + '-label">' + buttons + '</div>' +
    '</div>';
  }

  function renderProjects(route) {
    var filters = readQuery(route.query);
    var deptOptions = '<option value="all">All departments</option>' + App.DEPARTMENTS.map(function (dept) {
      return '<option value="' + esc(dept.id) + '"' + (filters.dept === dept.id ? ' selected' : '') + '>' + esc(dept.name) + '</option>';
    }).join('');

    return '' +
      '<div class="view view-projects">' +
        '<section class="page-head">' +
          '<div class="container">' +
            App.breadcrumbHTML([{ label: 'Overview', href: '#/overview' }, { label: 'All Projects' }]) +
            '<p class="eyebrow">Catalogue · 100 projects · 10 departments</p>' +
            '<h1 class="page-title">All Projects</h1>' +
            '<p class="page-lede">Search every brief by project name, department or technology. Filter by level and status, then open a project to see its full brief and AI mentor prompt.</p>' +
          '</div>' +
        '</section>' +
        '<section class="section section--tight-top" aria-label="Project search and results">' +
          '<div class="container">' +
            '<h2 class="sr-only">Search and browse all 100 projects</h2>' +
            '<form class="filters" id="projects-filters" role="search" aria-label="Search and filter projects" novalidate>' +
              '<div class="filter-row filter-row--top">' +
                '<div class="filter-field filter-field--search">' +
                  '<label class="filter-label" for="projects-search">Search projects</label>' +
                  '<div class="search-wrap">' +
                    '<span class="search-icon" aria-hidden="true">' + ICON.search + '</span>' +
                    '<input class="input search-input" id="projects-search" name="q" type="search" value="' + esc(filters.q) + '" placeholder="Try “Python”, “cloud” or “dashboard”" autocomplete="off" spellcheck="false" maxlength="80">' +
                    '<button type="button" class="search-clear" id="search-clear" aria-label="Clear search"' + (filters.q ? '' : ' hidden') + '>' + ICON.close + '</button>' +
                  '</div>' +
                '</div>' +
                '<div class="filter-field">' +
                  '<label class="filter-label" for="filter-dept">Department</label>' +
                  '<select class="select" id="filter-dept" name="dept">' + deptOptions + '</select>' +
                '</div>' +
                '<div class="filter-field">' +
                  '<label class="filter-label" for="filter-sort">Sort by</label>' +
                  '<select class="select" id="filter-sort" name="sort">' +
                    '<option value="number"' + (filters.sort === 'number' ? ' selected' : '') + '>Project number</option>' +
                    '<option value="title"' + (filters.sort === 'title' ? ' selected' : '') + '>Title A–Z</option>' +
                    '<option value="difficulty"' + (filters.sort === 'difficulty' ? ' selected' : '') + '>Difficulty (Beginner first)</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +
              '<div class="filter-row filter-row--chips">' +
                chipGroupHTML('difficulty', 'Difficulty', DIFFICULTIES, 'data-difficulty', filters.difficulty) +
                chipGroupHTML('status', 'Project status', STATUS_OPTIONS, 'data-status-filter', filters.status) +
              '</div>' +
            '</form>' +

            '<div class="results-bar">' +
              '<p class="results-count" id="results-count" role="status" aria-live="polite">Showing 100 of 100 projects</p>' +
              '<button type="button" class="btn-text" data-clear-filters hidden>Clear all filters</button>' +
            '</div>' +

            '<div id="projects-results">' +
              '<ol class="project-items" id="projects-list" aria-label="Projects"></ol>' +
              '<div class="empty-state" id="projects-empty" hidden>' +
                '<p class="eyebrow">No matches</p>' +
                '<h2 class="empty-title">No projects match these filters</h2>' +
                '<p class="empty-text">Try a different keyword, choose a broader department or reset the filters. All 100 projects are still here.</p>' +
                '<div class="empty-actions"><button type="button" class="btn btn-primary" data-clear-filters>Clear all filters</button></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +
      '</div>';
  }

  function initProjects(route) {
    var view = document.querySelector('.view-projects');
    if (!view) return;

    var filters = readQuery(route.query);
    var form = document.getElementById('projects-filters');
    var searchInput = document.getElementById('projects-search');
    var searchClear = document.getElementById('search-clear');
    var deptSelect = document.getElementById('filter-dept');
    var sortSelect = document.getElementById('filter-sort');
    var listEl = document.getElementById('projects-list');
    var emptyEl = document.getElementById('projects-empty');
    var countEl = document.getElementById('results-count');
    var barClear = view.querySelector('.results-bar [data-clear-filters]');

    function paintChipGroup(attribute, activeKey) {
      view.querySelectorAll('[' + attribute + ']').forEach(function (button) {
        var active = button.getAttribute(attribute) === activeKey;
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }

    function syncUrl() {
      var params = new URLSearchParams();
      if (filters.q.trim()) params.set('q', filters.q.trim());
      if (filters.dept !== 'all') params.set('dept', filters.dept);
      if (filters.difficulty !== 'all') params.set('difficulty', filters.difficulty);
      if (filters.status !== 'all') params.set('status', filters.status);
      if (filters.sort !== 'number') params.set('sort', filters.sort);
      var queryString = params.toString();
      var hash = '#/projects' + (queryString ? '?' + queryString : '');
      try {
        window.history.replaceState(null, '', hash);
      } catch (err) {
        /* Some browsers restrict history updates on file://. Filtering still works in memory. */
      }
    }

    function applyFilters() {
      var filtered = filterProjects(filters);
      listEl.innerHTML = filtered.map(projectItemHTML).join('');
      var isEmpty = filtered.length === 0;
      listEl.hidden = isEmpty;
      emptyEl.hidden = !isEmpty;

      var trimmed = filters.q.trim();
      var countText = 'Showing ' + filtered.length + ' of ' + App.PROJECTS.length + ' projects';
      if (trimmed) countText += ' for “' + trimmed + '”';
      countEl.textContent = countText;

      var active = hasActiveFilters(filters);
      if (barClear) barClear.hidden = !(active && filtered.length > 0);
      if (searchClear) searchClear.hidden = !filters.q;
      syncUrl();
    }

    function clearAll() {
      filters = defaultFilters();
      searchInput.value = '';
      deptSelect.value = 'all';
      sortSelect.value = 'number';
      paintChipGroup('data-difficulty', 'all');
      paintChipGroup('data-status-filter', 'all');
      applyFilters();
      searchInput.focus();
    }

    form.addEventListener('submit', function (event) { event.preventDefault(); });

    searchInput.addEventListener('input', function () {
      filters.q = searchInput.value;
      applyFilters();
    });
    searchInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && searchInput.value) {
        event.preventDefault();
        searchInput.value = '';
        filters.q = '';
        applyFilters();
      }
    });
    searchClear.addEventListener('click', function () {
      searchInput.value = '';
      filters.q = '';
      applyFilters();
      searchInput.focus();
    });
    deptSelect.addEventListener('change', function () {
      filters.dept = deptSelect.value;
      applyFilters();
    });
    sortSelect.addEventListener('change', function () {
      filters.sort = sortSelect.value;
      applyFilters();
    });

    view.querySelectorAll('[data-difficulty]').forEach(function (button) {
      button.addEventListener('click', function () {
        filters.difficulty = button.getAttribute('data-difficulty');
        paintChipGroup('data-difficulty', filters.difficulty);
        applyFilters();
      });
    });
    view.querySelectorAll('[data-status-filter]').forEach(function (button) {
      button.addEventListener('click', function () {
        filters.status = button.getAttribute('data-status-filter');
        paintChipGroup('data-status-filter', filters.status);
        applyFilters();
      });
    });
    view.querySelectorAll('[data-clear-filters]').forEach(function (button) {
      button.addEventListener('click', clearAll);
    });

    applyFilters();
  }

  App.views.projects = { render: renderProjects, init: initProjects };
})();
