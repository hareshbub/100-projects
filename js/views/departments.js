/*
 * Views: Departments directory and one department page
 */
(function () {
  'use strict';

  var App = window.HundredApp;
  var esc = App.esc;
  var ICON = App.ICON;
  var pad2 = App.pad2;

  function renderDepartments() {
    var cards = App.DEPARTMENTS.map(function (dept) { return App.deptCardHTML(dept, 'index'); }).join('');

    return '' +
      '<div class="view view-departments">' +
        '<section class="page-head">' +
          '<div class="container">' +
            App.breadcrumbHTML([{ label: 'Overview', href: '#/overview' }, { label: 'Departments' }]) +
            '<p class="eyebrow">Directory · 10 departments · 100 projects</p>' +
            '<h1 class="page-title">Departments</h1>' +
            '<p class="page-lede">Ten fields of technology, ten projects each. Start anywhere — every department is self-contained, and combining interests across several departments is a strength, not a detour.</p>' +
          '</div>' +
        '</section>' +
        '<section class="section" aria-labelledby="dept-index-title">' +
          '<div class="container">' +
            '<header class="section-head">' +
              '<div>' +
                '<p class="eyebrow">01–10</p>' +
                '<h2 class="section-title" id="dept-index-title">Choose a department to explore</h2>' +
              '</div>' +
              '<p class="section-note">Each card shows the department’s focus and your completion progress. Open a department to read all ten project briefs.</p>' +
            '</header>' +
            '<div class="dept-grid dept-grid--index">' + cards + '</div>' +
            '<div class="section-foot">' +
              '<a class="link-arrow" href="#/projects">Or search all 100 projects ' + ICON.arrow + '</a>' +
            '</div>' +
          '</div>' +
        '</section>' +
      '</div>';
  }

  function renderProjectRow(project, dept) {
    return '<li class="project-row" style="--accent:' + esc(App.deptAccent(dept)) + '">' +
      '<div class="project-num" aria-hidden="true">' +
        '<span class="project-num-label">Project</span>' +
        '<span class="project-num-value">' + project.number + '</span>' +
      '</div>' +
      '<div class="project-row-main">' +
        '<div class="project-row-head">' +
          '<h3 class="project-row-title"><a href="#/projects/' + esc(project.id) + '"><span class="sr-only">Project ' + project.number + ': </span>' + esc(project.title) + '</a></h3>' +
          App.statusChipHTML(App.statusOf(project.id)) +
        '</div>' +
        '<p class="project-row-statement">' + esc(project.statement) + '</p>' +
        '<p class="project-row-outcome"><span class="mini-label">Showcase outcome</span> ' + esc(project.outcome) + '</p>' +
        '<ul class="project-meta" aria-label="Project details">' +
          '<li class="tag">' + esc(project.category) + '</li>' +
          '<li class="tag">' + esc(project.difficulty) + '</li>' +
          '<li class="tag">' + esc(project.duration) + '</li>' +
        '</ul>' +
      '</div>' +
      '<div class="project-row-action">' +
        '<a class="btn btn-outline btn-sm" href="#/projects/' + esc(project.id) + '" aria-label="View project ' + project.number + ': ' + esc(project.title) + '">View Project ' + ICON.arrow + '</a>' +
      '</div>' +
    '</li>';
  }

  function renderDepartment(route) {
    var dept = App.deptById[route.params.id];
    var projects = App.projectsByDept[dept.id] || [];
    var stats = App.deptStats(dept.id);
    var list = projects.map(function (project) { return renderProjectRow(project, dept); }).join('');

    var index = App.DEPARTMENTS.indexOf(dept);
    var prevDept = index > 0 ? App.DEPARTMENTS[index - 1] : null;
    var nextDept = index < App.DEPARTMENTS.length - 1 ? App.DEPARTMENTS[index + 1] : null;
    var pager = '<nav class="pager" aria-label="Department navigation">' +
      (prevDept
        ? '<a class="pager-link" href="#/departments/' + esc(prevDept.id) + '"><span class="pager-label">' + ICON.arrowLeft + ' Previous department</span><span class="pager-title">' + esc(prevDept.name) + '</span></a>'
        : '<span class="pager-spacer" aria-hidden="true"></span>') +
      (nextDept
        ? '<a class="pager-link pager-link--next" href="#/departments/' + esc(nextDept.id) + '"><span class="pager-label">Next department ' + ICON.arrow + '</span><span class="pager-title">' + esc(nextDept.name) + '</span></a>'
        : '') +
    '</nav>';

    return '' +
      '<div class="view view-department" style="--accent:' + esc(App.deptAccent(dept)) + '">' +
        '<section class="hero-head dept-hero" aria-labelledby="dept-title">' +
          '<div class="container">' +
            App.breadcrumbHTML([
              { label: 'Overview', href: '#/overview' },
              { label: 'Departments', href: '#/departments' },
              { label: dept.name }
            ]) +
            '<div class="hero-head-grid">' +
              '<div class="hero-head-main">' +
                '<p class="eyebrow"><span class="dept-swatch" aria-hidden="true"></span> Department ' + pad2(dept.index) + ' · 10 projects</p>' +
                '<h1 class="page-title" id="dept-title">' + esc(dept.name) + '</h1>' +
                '<p class="page-lede">' + esc(dept.description) + '</p>' +
                '<p class="dept-focus"><span class="mini-label mini-label--accent">Focus</span> ' + esc(dept.focus) + '</p>' +
              '</div>' +
              '<aside class="dept-summary" aria-label="Your progress in ' + esc(dept.name) + '">' +
                '<p class="eyebrow">Your progress here</p>' +
                '<p class="dept-summary-percent">' + stats.percent + '<span>%</span></p>' +
                '<p class="dept-summary-caption">' + stats.completed + ' of ' + stats.total + ' projects completed</p>' +
                App.progressBarHTML(stats.completed, stats.total, dept.name + ' completion progress', { className: 'progress--accent progress--lg', valueText: stats.completed + ' of ' + stats.total + ' projects completed' }) +
                '<dl class="dept-summary-list">' +
                  '<div><dt>Completed</dt><dd>' + stats.completed + '</dd></div>' +
                  '<div><dt>In progress</dt><dd>' + stats.inProgress + '</dd></div>' +
                  '<div><dt>Not started</dt><dd>' + stats.notStarted + '</dd></div>' +
                '</dl>' +
                '<a class="btn btn-outline btn-sm dept-summary-link" href="#/projects?dept=' + esc(dept.id) + '">Search projects in this department</a>' +
              '</aside>' +
            '</div>' +
          '</div>' +
        '</section>' +
        '<section class="section" aria-labelledby="dept-projects-title">' +
          '<div class="container">' +
            '<header class="section-head section-head--tight">' +
              '<div>' +
                '<p class="eyebrow">Ten project briefs</p>' +
                '<h2 class="section-title" id="dept-projects-title">Projects in ' + esc(dept.name) + '</h2>' +
              '</div>' +
              '<p class="section-note">Open any project for the full brief, its learning outcomes, expected showcase and a ready-to-copy AI mentor prompt.</p>' +
            '</header>' +
            '<ol class="project-list" aria-label="Projects in ' + esc(dept.name) + '">' + list + '</ol>' +
            pager +
          '</div>' +
        '</section>' +
      '</div>';
  }

  App.views.departments = { render: renderDepartments };
  App.views.department = { render: renderDepartment };
})();
