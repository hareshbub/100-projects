/*
 * View: Overview — one-page Swiss + glass workspace.
 * A centred editorial intro opens the page; below it the rest of the view
 * behaves like a full dashboard (KPIs, department modules, workflow, access).
 */
(function () {
  'use strict';

  var App = window.HundredApp;
  var ICON = App.ICON;

  var ICON_PRECISION =
    '<svg viewBox="0 0 40 40" width="30" height="30" fill="none" aria-hidden="true" focusable="false">' +
      '<circle cx="20" cy="20" r="14.5" stroke="currentColor" stroke-width="1.5"/>' +
      '<circle cx="20" cy="20" r="8.5" stroke="currentColor" stroke-width="1" opacity=".4"/>' +
      '<path d="m24.6 15.4-2.4 6.8-6.8 2.4 2.4-6.8z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<circle cx="20" cy="20" r="1.8" fill="#D4AF37"/>' +
    '</svg>';
  var ICON_GROWTH =
    '<svg viewBox="0 0 40 40" width="30" height="30" fill="none" aria-hidden="true" focusable="false">' +
      '<path d="M9 31V24M15.5 31V20M22 31V16M28.5 31V11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M8 21c5-6 11-9 21-11" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M25 9.5c3.5-.7 6.4.2 8 3.2-3.6 1.2-6.4.5-8-3.2Z" fill="#D4AF37"/>' +
    '</svg>';
  var ICON_ILLUMINATION =
    '<svg viewBox="0 0 40 40" width="30" height="30" fill="none" aria-hidden="true" focusable="false">' +
      '<path d="M20 6c1.4 8.6 4 11.2 13 14-9 2.8-11.6 5.4-13 14-1.4-8.6-4-11.2-13-14 9-2.8 11.6-5.4 13-14Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<path d="M31 6v6M28 9h6" stroke="#D4AF37" stroke-width="1.5" stroke-linecap="round"/>' +
    '</svg>';

  var ORBIT =
    '<div class="hero-orbit" aria-hidden="true">' +
      '<span class="hero-orbit-ring hero-orbit-ring--a"></span>' +
      '<span class="hero-orbit-ring hero-orbit-ring--b"></span>' +
      '<span class="hero-orbit-ring hero-orbit-ring--c"></span>' +
      '<span class="hero-orbit-axis hero-orbit-axis--x"></span>' +
      '<span class="hero-orbit-axis hero-orbit-axis--y"></span>' +
      '<span class="hero-orbit-dot hero-orbit-dot--1"></span>' +
      '<span class="hero-orbit-dot hero-orbit-dot--2"></span>' +
    '</div>';

  function renderOverview() {
    var departments = App.DEPARTMENTS;
    var stats = App.overallStats();
    var started = stats.completed + stats.inProgress;
    var anyNotes = App.PROJECTS.some(function (p) { return App.isTouched(p.id); });

    var footHTML;
    if (started > 0) {
      footHTML =
        '<span class="hero-foot-stat"><strong>' + stats.completed + '</strong> of 100 completed</span>' +
        '<span class="hero-foot-sep" aria-hidden="true"></span>' +
        '<span><strong>' + stats.inProgress + '</strong> in progress</span>' +
        '<span class="hero-foot-sep" aria-hidden="true"></span>' +
        '<span><strong>' + stats.percent + '%</strong> overall</span>' +
        '<a class="link-arrow hero-foot-link" href="#/progress">View my progress ' + ICON.arrow + '</a>';
    } else if (anyNotes) {
      footHTML =
        '<span>Reflections saved — mark a project in progress to start tracking it.</span>' +
        '<a class="link-arrow hero-foot-link" href="#/progress">View my progress ' + ICON.arrow + '</a>';
    } else {
      footHTML =
        '<span>Nothing tracked yet — your progress stays private in this browser.</span>' +
        '<a class="link-arrow hero-foot-link" href="#/discover">Not sure where to start? Discover your domain ' + ICON.arrow + '</a>';
    }

    var tilesHTML =
      '<article class="dept-tile dept-tile--ink">' +
        '<p class="eyebrow eyebrow--light">Full directory</p>' +
        '<h3 class="dept-tile-title">Every department in detail</h3>' +
        '<p class="dept-tile-text">Focus areas, ten briefs each and your progress side by side.</p>' +
        '<a class="btn btn-glass btn-sm dept-tile-link" href="#/departments">Browse departments ' + ICON.arrow + '</a>' +
        '<svg class="dept-tile-motif" viewBox="0 0 120 80" aria-hidden="true" focusable="false">' +
          '<g fill="none" stroke="#D4AF37" stroke-width="1.2" stroke-linecap="round">' +
            '<path d="M22 52a38 38 0 0 1 76 0"/>' +
            '<path d="M6 52h108M22 63h76M36 74h48"/>' +
            '<path d="M60 6v8M32 15l5 5M88 15l-5 5"/>' +
          '</g>' +
        '</svg>' +
      '</article>' +
      '<article class="dept-tile dept-tile--plain">' +
        '<p class="eyebrow">Optional self-assessment</p>' +
        '<h3 class="dept-tile-title">Not sure where you fit?</h3>' +
        '<p class="dept-tile-text">Rate four simple signals per department and see which combinations light up.</p>' +
        '<a class="link-arrow dept-tile-link" href="#/discover">Discover your domain ' + ICON.arrow + '</a>' +
      '</article>';

    var cardsHTML = departments.map(function (dept) { return App.deptCardHTML(dept); }).join('') + tilesHTML;

    var kpiHTML =
      '<div class="kpi-grid">' +
        '<article class="kpi-card kpi-card--accent">' +
          '<p class="kpi-label"><span class="kpi-dot" aria-hidden="true"></span>Overall progress</p>' +
          '<p class="kpi-value">' + stats.percent + '<span class="kpi-unit">%</span></p>' +
          App.progressBarHTML(stats.completed, 100, 'Overall progress', { className: 'progress--kpi', valueText: stats.completed + ' of 100 projects completed' }) +
          '<p class="kpi-note"><strong>' + stats.completed + '</strong> of 100 projects completed</p>' +
        '</article>' +
        '<article class="kpi-card">' +
          '<p class="kpi-label">Completed</p>' +
          '<p class="kpi-value">' + stats.completed + '<span class="kpi-unit">/ 100</span></p>' +
          '<p class="kpi-note">Outcomes demonstrated and confirmed.</p>' +
          '<a class="link-arrow kpi-link" href="#/progress">Review outcomes ' + ICON.arrow + '</a>' +
        '</article>' +
        '<article class="kpi-card">' +
          '<p class="kpi-label">In progress</p>' +
          '<p class="kpi-value">' + stats.inProgress + '<span class="kpi-unit">active</span></p>' +
          '<p class="kpi-note">Briefs currently in motion.</p>' +
          '<a class="link-arrow kpi-link" href="#/progress">Open workspace ' + ICON.arrow + '</a>' +
        '</article>' +
        '<article class="kpi-card">' +
          '<p class="kpi-label">Remaining</p>' +
          '<p class="kpi-value">' + stats.remaining + '<span class="kpi-unit">to go</span></p>' +
          '<p class="kpi-note">Everything not yet completed.</p>' +
          '<a class="link-arrow kpi-link" href="#/projects">Find a brief ' + ICON.arrow + '</a>' +
        '</article>' +
      '</div>';

    return '' +
      '<div class="view view-overview">' +

        /* ---------- Centred intro ---------- */
        '<section class="hero hero--center" aria-labelledby="hero-title">' +
          ORBIT +
          '<div class="hero-aura" aria-hidden="true"></div>' +
          '<div class="container hero-center">' +
            '<p class="hero-eyebrow"><span class="hero-eyebrow-dot" aria-hidden="true"></span>Issue 01 · A technology field guide</p>' +
            '<h1 class="hero-title" id="hero-title"><span class="hero-title-num">100</span> <span class="hero-title-word">Projects</span></h1>' +
            '<p class="hero-subtitle">Explore technology. Build real things. Discover your domain.</p>' +
            '<p class="hero-lede">One hundred practical project briefs across ten departments — from a first portfolio page to agentic AI, cloud infrastructure, robotics and emerging research. Every project has a real outcome, a clear finish line and its own AI mentor prompt.</p>' +
            '<div class="hero-actions">' +
              '<a class="btn btn-gold btn-lg" href="#/departments">Explore Departments ' + ICON.arrow + '</a>' +
              '<a class="btn btn-glass btn-lg" href="#/projects">Browse all 100 projects</a>' +
            '</div>' +
            '<div class="hero-glass">' +
              '<ul class="stats" aria-label="100 Projects at a glance">' +
                '<li class="stat"><strong class="stat-num">100</strong><span class="stat-label">Projects</span></li>' +
                '<li class="stat"><strong class="stat-num">10</strong><span class="stat-label">Departments</span></li>' +
                '<li class="stat"><strong class="stat-num">10</strong><span class="stat-label">Projects per Department</span></li>' +
              '</ul>' +
              '<div class="hero-foot">' + footHTML + '</div>' +
            '</div>' +
            '<p class="hero-scroll" aria-hidden="true"><span>Scroll to workspace</span><span class="hero-scroll-line"></span></p>' +
          '</div>' +
        '</section>' +

        /* ---------- Dashboard body ---------- */
        '<section class="dash-section" aria-labelledby="dash-title">' +
          '<div class="container">' +
            '<header class="dash-head">' +
              '<div class="dash-head-copy">' +
                '<p class="eyebrow">Workspace dashboard · 01 / 10</p>' +
                '<h2 class="section-title" id="dash-title">One page. Every brief and your next move.</h2>' +
                '<p class="section-note">This is the working dashboard: your live totals, ten department modules, the three-step workflow and quick access to every workspace.</p>' +
              '</div>' +
              '<div class="dash-head-actions">' +
                '<a class="btn btn-primary btn-sm" href="#/projects">Search 100 projects ' + ICON.search + '</a>' +
                '<a class="link-arrow" href="#/progress">Open My Progress ' + ICON.arrow + '</a>' +
              '</div>' +
            '</header>' +

            kpiHTML +

            '<div class="dash-layout">' +
              '<section class="dash-panel departments-section" aria-labelledby="departments-title">' +
                '<header class="dash-panel-head">' +
                  '<div>' +
                    '<p class="eyebrow">Departments · 01–10</p>' +
                    '<h2 class="section-title section-title--sm" id="departments-title">Ten department modules</h2>' +
                  '</div>' +
                  '<p class="section-note">Start anywhere. Each department holds ten project briefs with a clear outcome, and interests that cross departments are encouraged.</p>' +
                '</header>' +
                '<div class="dept-grid dept-grid--home">' + cardsHTML + '</div>' +
                '<div class="section-foot">' +
                  '<a class="link-arrow" href="#/departments">See all ten departments in detail ' + ICON.arrow + '</a>' +
                '</div>' +
              '</section>' +

              '<aside class="dash-rail" aria-label="Workspace panels">' +
                '<section class="dash-panel method" aria-labelledby="method-title">' +
                  '<header class="dash-panel-head dash-panel-head--stack">' +
                    '<p class="eyebrow">Workflow · How it works</p>' +
                    '<h2 class="section-title section-title--sm" id="method-title">From brief to proof in three moves</h2>' +
                  '</header>' +
                  '<ol class="method-grid">' +
                    '<li class="method-item">' +
                      '<div class="method-top"><span class="method-icon" aria-hidden="true">' + ICON_PRECISION + '</span><span class="method-num" aria-hidden="true">01</span></div>' +
                      '<h3 class="method-title">Choose a real brief</h3>' +
                      '<p class="method-text">Pick a project that pulls you in. Every brief states the problem, the outcome, the scope and the skills you will practise.</p>' +
                    '</li>' +
                    '<li class="method-item">' +
                      '<div class="method-top"><span class="method-icon" aria-hidden="true">' + ICON_GROWTH + '</span><span class="method-num" aria-hidden="true">02</span></div>' +
                      '<h3 class="method-title">Copy your AI mentor prompt</h3>' +
                      '<p class="method-text">Each prompt blends an eleven-section mentor template with the project’s own content, so any AI assistant can coach you step by step without taking over.</p>' +
                    '</li>' +
                    '<li class="method-item">' +
                      '<div class="method-top"><span class="method-icon" aria-hidden="true">' + ICON_ILLUMINATION + '</span><span class="method-num" aria-hidden="true">03</span></div>' +
                      '<h3 class="method-title">Build, reflect, discover</h3>' +
                      '<p class="method-text">Work at your own pace. Mark a project complete only when you can demonstrate the outcome, record what you learned and notice which departments hold your interest.</p>' +
                    '</li>' +
                  '</ol>' +
                '</section>' +

                '<section class="dash-panel quick-panel" aria-labelledby="quick-title">' +
                  '<p class="eyebrow">Quick access</p>' +
                  '<h2 class="section-title section-title--sm" id="quick-title">Jump straight in</h2>' +
                  '<div class="quick-grid">' +
                    '<a class="quick-tile" href="#/projects"><span class="quick-kicker">Catalogue</span><span class="quick-name">All 100 projects</span>' + ICON.arrow + '</a>' +
                    '<a class="quick-tile" href="#/progress"><span class="quick-kicker">Tracker</span><span class="quick-name">My Progress</span>' + ICON.arrow + '</a>' +
                    '<a class="quick-tile" href="#/discover"><span class="quick-kicker">Self-assessment</span><span class="quick-name">Discover Your Domain</span>' + ICON.arrow + '</a>' +
                    '<a class="quick-tile" href="#/about"><span class="quick-kicker">Field guide</span><span class="quick-name">How it works</span>' + ICON.arrow + '</a>' +
                  '</div>' +
                '</section>' +
              '</aside>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section class="cta-band" aria-labelledby="home-cta-title">' +
          '<div class="container">' +
            '<div class="cta-inner">' +
              '<div class="cta-copy">' +
                '<p class="eyebrow eyebrow--light">Optional self-assessment</p>' +
                '<h2 class="cta-title" id="home-cta-title">Not sure which domain fits you?</h2>' +
                '<p class="cta-text">Rate your enjoyment, confidence, understanding and curiosity across the ten departments. See where your interests cluster — and explore combinations instead of choosing one lane too early.</p>' +
              '</div>' +
              '<div class="cta-actions">' +
                '<a class="btn btn-gold btn-lg" href="#/discover">Discover your domain ' + ICON.arrow + '</a>' +
                '<a class="link-light" href="#/about">How this platform works</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +
      '</div>';
  }

  App.views.overview = { render: renderOverview };
})();
