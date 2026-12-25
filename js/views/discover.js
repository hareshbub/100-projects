/*
 * View: Discover Your Domain — optional self-assessment and interdisciplinary paths
 */
(function () {
  'use strict';

  var App = window.HundredApp;
  var esc = App.esc;
  var ICON = App.ICON;
  var pad2 = App.pad2;

  /* ---------------------------------------------------------------------
   * Interest overview and "your blend"
   * ------------------------------------------------------------------- */
  function blendHTML() {
    var ranked = App.ratedDepartments();
    var html = '<div class="blend-box"><p class="eyebrow">Your blend</p>';

    if (!ranked.length) {
      html += '<p class="blend-text">Once you rate a few departments, this box will name your strongest signals and show how they could combine. Nothing is locked in — it is a snapshot, not a label.</p></div>';
      return html;
    }

    var top = ranked[0];
    var second = ranked[1] || null;

    if (!second) {
      html += '<p class="blend-lead"><strong>' + esc(top.dept.name) + '</strong> is your clearest signal so far <span class="blend-score">' + top.avg.toFixed(1) + ' / 5</span></p>' +
        '<p class="blend-text">Explore it freely, then rate a second department to see how your interests could combine.</p>';
    } else {
      var pathway = App.pathwayForPair(top.dept.id, second.dept.id);
      html += '<p class="blend-lead">Your strongest signals right now: <strong>' + esc(top.dept.name) + '</strong> <span class="blend-score">' + top.avg.toFixed(1) + '</span> and <strong>' + esc(second.dept.name) + '</strong> <span class="blend-score">' + second.avg.toFixed(1) + '</span></p>';
      if (pathway) {
        html += '<p class="blend-text">Together they point to the <strong>' + esc(pathway.label) + '</strong> combination — a natural way to pursue both interests at once.</p>' +
          '<div class="blend-links"><button type="button" class="link-arrow" data-scroll-to="pathway-' + esc(pathway.id) + '">See the ' + esc(pathway.label) + ' pathway ' + ICON.arrowDown + '</button></div>';
      } else {
        var projectA = (App.projectsByDept[top.dept.id] || [])[0];
        var projectB = (App.projectsByDept[second.dept.id] || [])[0];
        html += '<p class="blend-text">That is a genuine cross-department combination — <strong>' + esc(top.dept.short) + ' × ' + esc(second.dept.short) + '</strong>. Follow both rather than choosing early: try a project from each and notice which problems keep pulling you back.</p>' +
          '<div class="blend-links"><span class="mini-label">Try starting with</span> ' +
          (projectA ? '<a href="#/projects/' + esc(projectA.id) + '">#' + projectA.number + ' ' + esc(projectA.title) + '</a>' : '') +
          (projectA && projectB ? ' or ' : '') +
          (projectB ? '<a href="#/projects/' + esc(projectB.id) + '">#' + projectB.number + ' ' + esc(projectB.title) + '</a>' : '') +
          '</div>';
      }
    }

    html += '<p class="blend-foot">A snapshot, not a verdict. Change or clear any rating whenever you like.</p></div>';
    return html;
  }

  function overviewHTML() {
    var rows = App.DEPARTMENTS.map(function (dept) {
      var info = App.deptInterest(dept.id);
      var barHTML = App.progressBarHTML(info.avg, 5, dept.name + ' average interest', {
        className: 'progress--accent',
        valueText: info.rated ? info.avg.toFixed(1) + ' out of 5 from ' + info.rated + ' of 4 signals' : 'Not rated yet'
      });
      return '<div class="overview-row" style="--accent:' + esc(App.deptAccent(dept)) + '">' +
        '<div class="overview-head">' +
          '<a class="overview-name" href="#/departments/' + esc(dept.id) + '"><span class="dept-swatch" aria-hidden="true"></span>' + esc(dept.name) + '</a>' +
          '<span class="overview-score">' + (info.rated ? info.avg.toFixed(1) + ' / 5' : '—') + '</span>' +
        '</div>' +
        barHTML +
        '<p class="overview-sub">' + (info.rated ? info.rated + ' of 4 signals rated' : 'Not rated yet') + '</p>' +
      '</div>';
    }).join('');
    return '<div class="overview-list">' + rows + '</div>' + blendHTML();
  }

  /* ---------------------------------------------------------------------
   * Self-assessment cards
   * ------------------------------------------------------------------- */
  function assessCardHTML(dept) {
    var info = App.deptInterest(dept.id);
    var values = info.values || {};

    var rows = App.DIMENSIONS.map(function (dim) {
      var value = Number(values[dim.key]) || 0;
      var labelId = 'dim-' + dept.id + '-' + dim.key;
      var buttons = [1, 2, 3, 4, 5].map(function (n) {
        var classes = 'scale-btn' + (n <= value ? ' is-filled' : '') + (n === value ? ' is-selected' : '');
        return '<button type="button" class="' + classes + '" data-rate-dept="' + esc(dept.id) + '" data-rate-dim="' + dim.key + '" data-rate-value="' + n + '" aria-pressed="' + (n === value ? 'true' : 'false') + '" aria-label="' + n + ' out of 5">' + n + '</button>';
      }).join('');

      return '<div class="assess-row" role="group" aria-labelledby="' + labelId + '">' +
        '<div class="assess-row-label">' +
          '<span class="assess-dim" id="' + labelId + '">' + esc(dim.label) + '</span>' +
          '<span class="assess-hint">' + esc(dim.hint) + '</span>' +
        '</div>' +
        '<div class="scale">' +
          '<div class="scale-buttons">' + buttons + '</div>' +
          '<span class="scale-caption" data-caption-dept="' + esc(dept.id) + '" data-caption-dim="' + dim.key + '">' + (value ? 'Rated ' + value + ' of 5' : 'Not rated') + '</span>' +
        '</div>' +
      '</div>';
    }).join('');

    return '<article class="assess-card" style="--accent:' + esc(App.deptAccent(dept)) + '" data-assess-card="' + esc(dept.id) + '">' +
      '<header class="assess-head">' +
        '<div class="assess-title-wrap">' +
          '<span class="dept-num">' + pad2(dept.index) + '</span>' +
          '<div>' +
            '<h3 class="assess-name"><a href="#/departments/' + esc(dept.id) + '">' + esc(dept.name) + '</a></h3>' +
            '<p class="assess-focus">' + esc(dept.focus) + '</p>' +
          '</div>' +
        '</div>' +
        '<p class="assess-score" data-assess-score="' + esc(dept.id) + '" aria-live="polite">' + (info.rated ? info.avg.toFixed(1) + ' / 5' : 'Not rated yet') + '</p>' +
      '</header>' +
      '<div class="assess-rows">' + rows + '</div>' +
      '<footer class="assess-foot">' +
        '<a class="link-arrow" href="#/departments/' + esc(dept.id) + '">Explore ' + esc(dept.name) + ' ' + ICON.arrow + '</a>' +
        '<button type="button" class="btn-text" data-clear-dept="' + esc(dept.id) + '"' + (info.rated ? '' : ' hidden') + '>Clear ratings</button>' +
      '</footer>' +
    '</article>';
  }

  /* ---------------------------------------------------------------------
   * Interdisciplinary pathways
   * ------------------------------------------------------------------- */
  function pathwayCardHTML(pathway, index) {
    var deptA = App.deptById[pathway.pair[0]];
    var deptB = App.deptById[pathway.pair[1]];
    var starters = pathway.starters.map(function (id) { return App.projectById[id]; }).filter(Boolean);
    var starterItems = starters.map(function (project) {
      return '<li><a href="#/projects/' + esc(project.id) + '"><span class="starter-num">#' + project.number + '</span> ' + esc(project.title) + '</a></li>';
    }).join('');

    return '<article class="pathway-card" id="pathway-' + esc(pathway.id) + '" data-pathway="' + esc(pathway.id) + '" style="--accent-a:' + esc(App.deptAccent(deptA)) + ';--accent-b:' + esc(App.deptAccent(deptB)) + '">' +
      '<div class="pathway-top">' +
        '<span class="pathway-kicker">' +
          '<span class="combo-dot" style="background:' + esc(App.deptAccent(deptA)) + '" aria-hidden="true"></span>' +
          '<span class="combo-dot" style="background:' + esc(App.deptAccent(deptB)) + '" aria-hidden="true"></span>' +
          'Combination ' + pad2(index + 1) +
        '</span>' +
        '<span class="pathway-fit" data-pathway-fit="' + esc(pathway.id) + '" hidden>Matches your top two signals</span>' +
      '</div>' +
      '<h3 class="pathway-title">' + esc(pathway.label) + '</h3>' +
      '<p class="pathway-depts"><a href="#/departments/' + esc(deptA.id) + '">' + esc(deptA.name) + '</a> <span aria-hidden="true">×</span> <a href="#/departments/' + esc(deptB.id) + '">' + esc(deptB.name) + '</a></p>' +
      '<p class="pathway-desc">' + esc(pathway.description) + '</p>' +
      '<div class="pathway-starters">' +
        '<span class="mini-label">Start with</span>' +
        '<ul>' + starterItems + '</ul>' +
      '</div>' +
    '</article>';
  }

  /* ---------------------------------------------------------------------
   * Render
   * ------------------------------------------------------------------- */
  function renderDiscover() {
    var hasRatings = App.hasAnyInterest();
    var cards = App.DEPARTMENTS.map(assessCardHTML).join('');
    var pathways = App.PATHWAYS.map(pathwayCardHTML).join('');

    return '' +
      '<div class="view view-discover">' +
        '<section class="page-head">' +
          '<div class="container">' +
            App.breadcrumbHTML([{ label: 'Overview', href: '#/overview' }, { label: 'Discover Your Domain' }]) +
            '<p class="eyebrow">Optional self-assessment · No wrong answers</p>' +
            '<h1 class="page-title">Discover Your Domain</h1>' +
            '<p class="page-lede">Technology is too broad to pick one lane on day one. Rate how each department feels to you right now across four simple signals, watch where your interests cluster, and explore combinations instead of forcing a single specialisation.</p>' +
            '<p class="page-note">Every rating is optional. Select a number from 1 to 5 to set a signal, or select the same number again to clear it. Ratings save automatically in this browser and you can change them at any time.</p>' +
          '</div>' +
        '</section>' +

        '<section class="section section--tight-top" aria-label="Self-assessment and interest overview">' +
          '<div class="container">' +
            '<div class="discover-grid">' +
              '<aside class="interest-panel" aria-labelledby="overview-title">' +
                '<div class="interest-head">' +
                  '<div><p class="eyebrow">Live overview</p><h2 class="interest-title" id="overview-title">Your interest signals</h2></div>' +
                  '<span class="interest-saved">Saved automatically</span>' +
                '</div>' +
                '<p class="overview-note">Average of the signals you have rated for each department, on a 0–5 scale. Unrated departments stay at zero.</p>' +
                '<div class="interest-overview" id="interest-overview">' + overviewHTML() + '</div>' +
                '<div class="interest-actions">' +
                  '<button type="button" class="btn btn-outline btn-sm" id="clear-interests-btn"' + (hasRatings ? '' : ' disabled') + '>Clear self-assessment</button>' +
                '</div>' +
              '</aside>' +

              '<div class="assess-list" id="assess-list">' +
                '<header class="section-head section-head--tight">' +
                  '<div><p class="eyebrow">Self-assessment</p><h2 class="section-title">Rate the ten departments</h2></div>' +
                  '<p class="section-note">Go with your first honest reaction. “Not sure yet” is a fine answer — skip any row.</p>' +
                '</header>' +
                cards +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section class="section pathways-section" aria-labelledby="pathways-title">' +
          '<div class="container">' +
            '<header class="section-head">' +
              '<div>' +
                '<p class="eyebrow">Interdisciplinary paths</p>' +
                '<h2 class="section-title" id="pathways-title">Combine interests instead of choosing one</h2>' +
              '</div>' +
              '<p class="section-note">Some of the most interesting work lives between departments. These four combinations are starting points, not tracks — mix them freely or invent your own.</p>' +
            '</header>' +
            '<div class="pathway-grid">' + pathways + '</div>' +
          '</div>' +
        '</section>' +
      '</div>';
  }

  /* ---------------------------------------------------------------------
   * Interactions
   * ------------------------------------------------------------------- */
  function initDiscover() {
    var view = document.querySelector('.view-discover');
    if (!view) return;

    var list = document.getElementById('assess-list');
    var overview = document.getElementById('interest-overview');
    var clearAllButton = document.getElementById('clear-interests-btn');

    function syncPathwayFit() {
      var ranked = App.ratedDepartments();
      var pathway = ranked.length >= 2 ? App.pathwayForPair(ranked[0].dept.id, ranked[1].dept.id) : null;
      view.querySelectorAll('[data-pathway-fit]').forEach(function (tag) {
        var card = tag.closest ? tag.closest('.pathway-card') : null;
        var match = !!pathway && tag.getAttribute('data-pathway-fit') === pathway.id;
        tag.hidden = !match;
        if (card) card.classList.toggle('is-matched', match);
      });
    }

    function refreshOverview() {
      if (overview) overview.innerHTML = overviewHTML();
      if (clearAllButton) clearAllButton.disabled = !App.hasAnyInterest();
      syncPathwayFit();
    }

    function syncCard(deptId) {
      var card = view.querySelector('[data-assess-card="' + deptId + '"]');
      if (!card) return;
      var info = App.deptInterest(deptId);
      var scoreEl = card.querySelector('[data-assess-score]');
      if (scoreEl) scoreEl.textContent = info.rated ? info.avg.toFixed(1) + ' / 5' : 'Not rated yet';
      var clearButton = card.querySelector('[data-clear-dept]');
      if (clearButton) clearButton.hidden = !info.rated;
    }

    function syncRow(deptId, dimKey, value) {
      var card = view.querySelector('[data-assess-card="' + deptId + '"]');
      if (!card) return;
      card.querySelectorAll('[data-rate-dim="' + dimKey + '"]').forEach(function (button) {
        var n = Number(button.getAttribute('data-rate-value'));
        var selected = n === value;
        button.classList.toggle('is-filled', value > 0 && n <= value);
        button.classList.toggle('is-selected', selected);
        button.setAttribute('aria-pressed', selected ? 'true' : 'false');
      });
      var caption = card.querySelector('[data-caption-dim="' + dimKey + '"]');
      if (caption) caption.textContent = value ? 'Rated ' + value + ' of 5' : 'Not rated';
    }

    if (list) {
      list.addEventListener('click', function (event) {
        var target = event.target;
        if (!target || !target.closest) return;

        var rateButton = target.closest('[data-rate-dept]');
        if (rateButton) {
          var deptId = rateButton.getAttribute('data-rate-dept');
          var dimKey = rateButton.getAttribute('data-rate-dim');
          var value = Number(rateButton.getAttribute('data-rate-value'));
          var state = App.getState();
          var record = state.interests[deptId] || { enjoyment: 0, confidence: 0, understanding: 0, desire: 0 };
          var next = Number(record[dimKey]) === value ? 0 : value;
          record[dimKey] = next;
          if (App.DIMENSIONS.some(function (dim) { return record[dim.key] > 0; })) {
            state.interests[deptId] = record;
          } else {
            delete state.interests[deptId];
          }
          App.persist();
          syncRow(deptId, dimKey, next);
          syncCard(deptId);
          refreshOverview();
          return;
        }

        var clearButton = target.closest('[data-clear-dept]');
        if (clearButton) {
          var id = clearButton.getAttribute('data-clear-dept');
          var st = App.getState();
          delete st.interests[id];
          App.persist();
          App.DIMENSIONS.forEach(function (dim) { syncRow(id, dim.key, 0); });
          syncCard(id);
          refreshOverview();
          var dept = App.deptById[id];
          App.toast((dept ? dept.name : 'Department') + ' ratings cleared.');
          var card = view.querySelector('[data-assess-card="' + id + '"]');
          var focusTarget = card ? card.querySelector('.assess-name a') : null;
          if (focusTarget) {
            try { focusTarget.focus({ preventScroll: true }); } catch (err) { focusTarget.focus(); }
          }
        }
      });
    }

    if (clearAllButton) {
      clearAllButton.addEventListener('click', function () {
        if (!App.hasAnyInterest()) {
          App.toast('No ratings to clear yet.');
          return;
        }
        App.openConfirm({
          kicker: 'Self-assessment',
          title: 'Clear your self-assessment?',
          description: 'This removes all of your department ratings from Discover Your Domain. Your project progress, completion confirmations and reflections are kept.',
          confirmLabel: 'Clear ratings',
          cancelLabel: 'Keep my ratings',
          danger: true,
          onConfirm: function () {
            App.getState().interests = {};
            App.persist();
            if (typeof App.refreshCurrentView === 'function') App.refreshCurrentView({ preserveScroll: true });
            App.toast('Self-assessment cleared.');
          }
        });
      });
    }

    syncPathwayFit();
  }

  App.views.discover = { render: renderDiscover, init: initDiscover };
})();
