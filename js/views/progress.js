/*
 * View: My Progress — overall and department progress, active work, reset
 */
(function () {
  'use strict';

  var App = window.HundredApp;
  var esc = App.esc;
  var ICON = App.ICON;

  function timeOf(iso) {
    var t = new Date(iso).getTime();
    return isNaN(t) ? 0 : t;
  }

  function trackItemHTML(project, kind) {
    var dept = App.deptById[project.deptId];
    var record = App.getProgress(project.id);
    var isCompleted = kind === 'completed';
    var reflection = (record.reflection || '').trim();

    var metaParts = [];
    if (isCompleted) {
      metaParts.push('Completed ' + esc(App.formatDate(record.completedAt) || 'recently'));
    } else {
      metaParts.push('Last updated ' + esc(App.formatDate(record.updatedAt) || 'recently'));
    }

    return '<li class="track-item" style="--accent:' + esc(App.deptAccent(dept)) + '">' +
      '<div class="track-main">' +
        '<div class="track-head">' +
          '<h3 class="track-title"><a href="#/projects/' + esc(project.id) + '">' + esc(project.title) + '</a></h3>' +
          App.statusChipHTML(App.statusOf(project.id)) +
        '</div>' +
        '<p class="track-meta">Project ' + project.number + ' · ' + esc(dept.name) + ' · ' + esc(project.category) + ' · ' + esc(project.difficulty) + '</p>' +
        '<p class="track-dates">' + metaParts.join(' · ') + '</p>' +
        (isCompleted && record.evidence
          ? '<p class="track-evidence"><span class="mini-label">Evidence</span> ' + esc(record.evidence) + '</p>'
          : '') +
        (reflection
          ? '<blockquote class="track-reflection"><span class="mini-label">What I learned</span><p>' + esc(reflection) + '</p></blockquote>'
          : (isCompleted ? '<p class="track-no-reflection">No reflection written yet — you can add one on the project page.</p>' : '')) +
      '</div>' +
      '<div class="track-action">' +
        '<a class="btn btn-outline btn-sm" href="#/projects/' + esc(project.id) + '" aria-label="Open project ' + project.number + ': ' + esc(project.title) + '">Open project ' + ICON.arrow + '</a>' +
      '</div>' +
    '</li>';
  }

  function renderProgress() {
    var overall = App.overallStats();
    var reflectionOnly = App.PROJECTS.filter(function (project) {
      var record = App.getProgress(project.id);
      return record.status === 'not-started' && (record.reflection || '').trim();
    });
    var hasAny = (overall.completed + overall.inProgress) > 0 || reflectionOnly.length > 0;

    var inProgress = App.PROJECTS.filter(function (project) { return App.statusOf(project.id) === 'in-progress'; })
      .sort(function (a, b) {
        return (timeOf(App.getProgress(b.id).updatedAt) - timeOf(App.getProgress(a.id).updatedAt)) || (a.number - b.number);
      });
    var completed = App.PROJECTS.filter(function (project) { return App.statusOf(project.id) === 'completed'; })
      .sort(function (a, b) {
        return (timeOf(App.getProgress(b.id).completedAt) - timeOf(App.getProgress(a.id).completedAt)) || (a.number - b.number);
      });

    var storageNote = App.isStorageAvailable()
      ? ''
      : '<div class="callout callout--warn" role="note"><strong>Browser storage is unavailable.</strong> Progress and reflections on this page will last only until you close or reload the page.</div>';

    var summaryHTML = '<section class="progress-summary" aria-labelledby="summary-title">' +
        '<div class="summary-main">' +
          '<p class="eyebrow" id="summary-title">Overall progress</p>' +
          '<p class="summary-percent"><span class="summary-percent-num">' + overall.percent + '</span><span class="summary-percent-sign">%</span></p>' +
          '<p class="summary-caption">' + overall.completed + ' of ' + overall.total + ' projects completed</p>' +
          App.progressBarHTML(overall.completed, overall.total, 'Overall completion progress', { className: 'progress--lg', valueText: overall.completed + ' of ' + overall.total + ' projects completed' }) +
        '</div>' +
        '<dl class="summary-stats">' +
          '<div class="summary-stat"><dt>Completed</dt><dd>' + overall.completed + '</dd></div>' +
          '<div class="summary-stat"><dt>In progress</dt><dd>' + overall.inProgress + '</dd></div>' +
          '<div class="summary-stat"><dt>Remaining</dt><dd>' + overall.remaining + '</dd></div>' +
          '<div class="summary-stat"><dt>Not started</dt><dd>' + overall.notStarted + '</dd></div>' +
        '</dl>' +
      '</section>' +
      '<p class="footnote">Overall progress = completed projects ÷ 100. <strong>Remaining</strong> counts every project not yet completed (in progress + not started). Progress, reflections and completion confirmations are stored only in this browser.</p>';

    var bodyHTML = '';

    if (!hasAny) {
      bodyHTML += '<div class="empty-state progress-empty">' +
        '<p class="eyebrow">Nothing tracked yet</p>' +
        '<h2 class="empty-title">Your progress will build here</h2>' +
        '<p class="empty-text">Open any project and switch its status to <strong>In progress</strong> to see it on this page. When you can demonstrate a project’s outcome, confirm it to mark it <strong>Completed</strong> and record what you learned.</p>' +
        '<div class="empty-actions">' +
          '<a class="btn btn-primary" href="#/departments">Explore departments ' + ICON.arrow + '</a>' +
          '<a class="btn btn-outline" href="#/projects">Search all projects</a>' +
          '<a class="btn btn-outline" href="#/discover">Discover your domain</a>' +
        '</div>' +
      '</div>';
    } else {
      var breakdownRows = App.DEPARTMENTS.map(function (dept) {
        var s = App.deptStats(dept.id);
        return '<li class="breakdown-row" style="--accent:' + esc(App.deptAccent(dept)) + '">' +
          '<div class="breakdown-name">' +
            '<span class="dept-swatch" aria-hidden="true"></span>' +
            '<span class="breakdown-num">' + App.pad2(dept.index) + '</span>' +
            '<a href="#/departments/' + esc(dept.id) + '">' + esc(dept.name) + '</a>' +
          '</div>' +
          '<div class="breakdown-bar">' +
            App.progressBarHTML(s.completed, s.total, dept.name + ' completion progress', { className: 'progress--accent', valueText: s.completed + ' of ' + s.total + ' projects completed' }) +
          '</div>' +
          '<div class="breakdown-meta">' +
            '<strong>' + s.percent + '%</strong>' +
            '<span>' + s.completed + '/' + s.total + ' completed · ' + s.inProgress + ' in progress</span>' +
          '</div>' +
        '</li>';
      }).join('');

      bodyHTML += '<section class="progress-block" aria-labelledby="breakdown-title">' +
        '<header class="block-head">' +
          '<div><p class="eyebrow">Department by department</p><h2 class="section-title section-title--sm" id="breakdown-title">Progress across ten departments</h2></div>' +
          '<p class="section-note">Each department holds ten projects. Select a name to open the department and continue.</p>' +
        '</header>' +
        '<ul class="breakdown-list">' + breakdownRows + '</ul>' +
      '</section>';

      if (inProgress.length) {
        bodyHTML += '<section class="progress-block" aria-labelledby="active-title">' +
          '<header class="block-head">' +
            '<div><p class="eyebrow">In progress · ' + inProgress.length + '</p><h2 class="section-title section-title--sm" id="active-title">Projects you have started</h2></div>' +
            '<p class="section-note">Pick up where you left off. Your reflection is saved as you type.</p>' +
          '</header>' +
          '<ol class="track-list">' + inProgress.map(function (project) { return trackItemHTML(project, 'in-progress'); }).join('') + '</ol>' +
        '</section>';
      }

      if (completed.length) {
        bodyHTML += '<section class="progress-block" aria-labelledby="completed-title">' +
          '<header class="block-head">' +
            '<div><p class="eyebrow">Completed · ' + completed.length + '</p><h2 class="section-title section-title--sm" id="completed-title">Outcomes you have demonstrated</h2></div>' +
            '<p class="section-note">Each project here was confirmed with a demonstrable outcome and, where written, a reflection.</p>' +
          '</header>' +
          '<ol class="track-list">' + completed.map(function (project) { return trackItemHTML(project, 'completed'); }).join('') + '</ol>' +
        '</section>';
      }

      if (reflectionOnly.length) {
        bodyHTML += '<section class="progress-block" aria-labelledby="notes-title">' +
          '<header class="block-head">' +
            '<div><p class="eyebrow">Reflections saved</p><h2 class="section-title section-title--sm" id="notes-title">Notes on projects not marked as started</h2></div>' +
            '<p class="section-note">These projects still have status “Not started”, but your reflections are kept safe.</p>' +
          '</header>' +
          '<ol class="track-list">' + reflectionOnly.map(function (project) { return trackItemHTML(project, 'note'); }).join('') + '</ol>' +
        '</section>';
      }

      bodyHTML += '<section class="promo-band" aria-labelledby="progress-discover-title">' +
        '<div class="promo-copy">' +
          '<p class="eyebrow eyebrow--light">Discover Your Domain</p>' +
          '<h2 class="promo-title" id="progress-discover-title">Notice a pattern in what you enjoy?</h2>' +
          '<p class="promo-text">Your completed and in-progress projects are a clue, not a verdict. Rate your interest across all ten departments and see which combinations are emerging.</p>' +
        '</div>' +
        '<a class="btn btn-light" href="#/discover">Open self-assessment ' + ICON.arrow + '</a>' +
      '</section>';

      bodyHTML += '<section class="danger-zone" aria-labelledby="reset-title">' +
        '<div class="danger-copy">' +
          '<h2 class="danger-title" id="reset-title">Reset your progress</h2>' +
          '<p class="danger-text">Clears every status, completion confirmation, evidence note and reflection stored in this browser. Your self-assessment on Discover Your Domain is kept. This cannot be undone.</p>' +
        '</div>' +
        '<button type="button" class="btn btn-danger-outline" id="reset-progress-btn">Reset all progress</button>' +
      '</section>';
    }

    return '' +
      '<div class="view view-progress">' +
        '<section class="page-head">' +
          '<div class="container">' +
            App.breadcrumbHTML([{ label: 'Overview', href: '#/overview' }, { label: 'My Progress' }]) +
            '<p class="eyebrow">Your work · Private to this browser</p>' +
            '<h1 class="page-title">My Progress</h1>' +
            '<p class="page-lede">See what you have finished, what is still in motion and what you learned along the way. No account is needed — everything here is saved locally in this browser.</p>' +
          '</div>' +
        '</section>' +
        '<section class="section section--tight-top" aria-label="Progress details">' +
          '<div class="container">' +
            storageNote +
            summaryHTML +
            bodyHTML +
          '</div>' +
        '</section>' +
      '</div>';
  }

  function initProgress() {
    var button = document.getElementById('reset-progress-btn');
    if (!button) return;
    button.addEventListener('click', function () {
      App.openConfirm({
        kicker: 'Reset progress',
        title: 'Clear all progress and reflections?',
        description: 'This removes every status, completion confirmation, evidence note and reflection saved in this browser. It cannot be undone. Your self-assessment on Discover Your Domain is kept.',
        confirmLabel: 'Reset progress',
        cancelLabel: 'Keep my progress',
        danger: true,
        onConfirm: function () {
          App.getState().progress = {};
          App.persist();
          if (typeof App.refreshCurrentView === 'function') App.refreshCurrentView();
          App.toast('All progress and reflections have been reset.');
        }
      });
    });
  }

  App.views.progress = { render: renderProgress, init: initProgress };
})();
