/*
 * View: Overview (landing page)
 */
(function () {
  'use strict';

  var App = window.HundredApp;
  var ICON = App.ICON;

  var ICON_PRECISION =
    '<svg viewBox="0 0 40 40" width="34" height="34" fill="none" aria-hidden="true" focusable="false">' +
      '<circle cx="20" cy="20" r="14.5" stroke="currentColor" stroke-width="1.5"/>' +
      '<circle cx="20" cy="20" r="8.5" stroke="currentColor" stroke-width="1" opacity=".4"/>' +
      '<path d="m24.6 15.4-2.4 6.8-6.8 2.4 2.4-6.8z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<circle cx="20" cy="20" r="1.8" fill="#D4AF37"/>' +
    '</svg>';
  var ICON_GROWTH =
    '<svg viewBox="0 0 40 40" width="34" height="34" fill="none" aria-hidden="true" focusable="false">' +
      '<path d="M9 31V24M15.5 31V20M22 31V16M28.5 31V11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M8 21c5-6 11-9 21-11" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M25 9.5c3.5-.7 6.4.2 8 3.2-3.6 1.2-6.4.5-8-3.2Z" fill="#D4AF37"/>' +
    '</svg>';
  var ICON_ILLUMINATION =
    '<svg viewBox="0 0 40 40" width="34" height="34" fill="none" aria-hidden="true" focusable="false">' +
      '<path d="M20 6c1.4 8.6 4 11.2 13 14-9 2.8-11.6 5.4-13 14-1.4-8.6-4-11.2-13-14 9-2.8 11.6-5.4 13-14Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<path d="M31 6v6M28 9h6" stroke="#D4AF37" stroke-width="1.5" stroke-linecap="round"/>' +
    '</svg>';

  var HERO_ART =
    '<svg class="hero-art-svg" viewBox="0 0 560 460" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Geometric horizon, sun and compass motif">' +
      '<defs>' +
        '<pattern id="hero-grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">' +
          '<path d="M40 0H0V40" fill="none" stroke="#F7F5F0" stroke-opacity=".07" stroke-width="1"/>' +
        '</pattern>' +
      '</defs>' +
      '<rect width="560" height="460" fill="url(#hero-grid-pattern)"/>' +
      '<text x="40" y="56" fill="#F7F5F0" fill-opacity=".5" font-family="Inter, Helvetica, Arial, sans-serif" font-size="10" letter-spacing="3.2">PRECISION · GROWTH · ILLUMINATION</text>' +
      /* Sun rising over the horizon */
      '<g fill="none" stroke="#D4AF37" stroke-width="1.6" stroke-linecap="round">' +
        '<path d="M84 300a116 116 0 0 1 232 0"/>' +
        '<path d="M200 128v-20M124 158l-15-15M276 158l15-15M66 230l-22-8M334 230l22-8"/>' +
      '</g>' +
      '<g fill="none" stroke="#D4AF37" stroke-width="1.5" stroke-linecap="round">' +
        '<path d="M36 300h330"/>' +
      '</g>' +
      '<g fill="none" stroke="#F7F5F0" stroke-linecap="round" stroke-opacity=".32" stroke-width="1.3">' +
        '<path d="M70 320h260M106 340h190M146 360h110M186 380h30"/>' +
      '</g>' +
      /* Compass motif */
      '<g transform="translate(436 300)">' +
        '<g fill="none" stroke="#F7F5F0" stroke-width="1.4">' +
          '<circle r="78" stroke-opacity=".85"/>' +
          '<circle r="56" stroke-opacity=".35"/>' +
          '<path d="M0-94V94M-94 0H94" stroke-opacity=".4"/>' +
          '<path d="M-55-55 55 55M55-55-55 55" stroke-opacity=".18"/>' +
        '</g>' +
        '<circle r="31" fill="none" stroke="#D4AF37" stroke-width="1.4" stroke-opacity=".9"/>' +
        '<path d="M0-62 14-14 62 0 14 14 0 62-14 14-62 0-14-14Z" fill="#D4AF37" fill-opacity=".16" stroke="#D4AF37" stroke-width="1.5" stroke-linejoin="round"/>' +
        '<circle r="4.5" fill="#F7F5F0"/>' +
      '</g>' +
      /* Illumination spark */
      '<g transform="translate(478 94)" fill="none" stroke="#D4AF37" stroke-width="1.5" stroke-linecap="round">' +
        '<path d="M0-26V26M-26 0H26"/>' +
        '<path d="M-13-13 13 13M13-13-13 13" stroke-opacity=".55"/>' +
      '</g>' +
      /* Fine arc linking horizon and compass */
      '<path d="M40 132c92-42 190-42 262 2" fill="none" stroke="#F7F5F0" stroke-opacity=".28" stroke-width="1.2" stroke-dasharray="2 8" stroke-linecap="round"/>' +
    '</svg>';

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
        '<a class="btn btn-light dept-tile-link" href="#/departments">Browse departments ' + ICON.arrow + '</a>' +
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

    return '' +
      '<div class="view view-overview">' +
        '<section class="hero" aria-labelledby="hero-title">' +
          '<div class="container">' +
            '<div class="hero-grid">' +
              '<div class="hero-main">' +
                '<p class="eyebrow hero-eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>Issue 01 · A technology field guide</p>' +
                '<h1 class="hero-title" id="hero-title"><span class="hero-title-num">100</span> <span class="hero-title-word">Projects</span></h1>' +
                '<p class="hero-subtitle">Explore technology. Build real things. Discover your domain.</p>' +
                '<p class="hero-lede">One hundred practical project briefs across ten departments — from a first portfolio page to agentic AI, cloud infrastructure, robotics and emerging research. Every project has a real outcome, a clear finish line and its own AI mentor prompt.</p>' +
                '<div class="hero-actions">' +
                  '<a class="btn btn-primary btn-lg" href="#/departments">Explore Departments ' + ICON.arrow + '</a>' +
                  '<a class="btn btn-outline btn-lg" href="#/projects">Browse all 100 projects</a>' +
                '</div>' +
              '</div>' +
              '<div class="hero-art">' +
                '<div class="hero-art-frame">' + HERO_ART + '</div>' +
                '<div class="hero-art-note">' +
                  '<span class="hero-art-badge" aria-hidden="true">' + ICON_ILLUMINATION + '</span>' +
                  '<div><p class="hero-art-title">Mastery, one brief at a time</p><p class="hero-art-text">Every project ends with something you can show.</p></div>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="hero-meta">' +
              '<ul class="stats" aria-label="100 Projects at a glance">' +
                '<li class="stat"><strong class="stat-num">100</strong> <span class="stat-label">Projects</span></li>' +
                '<li class="stat"><strong class="stat-num">10</strong> <span class="stat-label">Departments</span></li>' +
                '<li class="stat"><strong class="stat-num">10</strong> <span class="stat-label">Projects per Department</span></li>' +
              '</ul>' +
              '<div class="hero-foot">' + footHTML + '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section class="method" aria-labelledby="method-title">' +
          '<div class="container">' +
            '<h2 class="sr-only" id="method-title">How 100 Projects works</h2>' +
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
          '</div>' +
        '</section>' +

        '<section class="section departments-section" aria-labelledby="departments-title">' +
          '<div class="container">' +
            '<header class="section-head">' +
              '<div>' +
                '<p class="eyebrow">Departments · 01–10</p>' +
                '<h2 class="section-title" id="departments-title">Ten departments. One hundred starting points.</h2>' +
              '</div>' +
              '<p class="section-note">Start anywhere. Each department holds ten project briefs with a clear outcome, and interests that cross departments are encouraged.</p>' +
            '</header>' +
            '<div class="dept-grid dept-grid--home">' + cardsHTML + '</div>' +
            '<div class="section-foot">' +
              '<a class="link-arrow" href="#/departments">See all ten departments in detail ' + ICON.arrow + '</a>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section class="cta-band" aria-labelledby="home-cta-title">' +
          '<div class="container cta-inner">' +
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
        '</section>' +
      '</div>';
  }

  App.views.overview = { render: renderOverview };
})();
