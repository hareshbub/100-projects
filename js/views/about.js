/*
 * Views: About and Not Found
 */
(function () {
  'use strict';

  var App = window.HundredApp;
  var ICON = App.ICON;

  function renderAbout() {
    return '' +
      '<div class="view view-about">' +
        '<section class="page-head">' +
          '<div class="container">' +
            App.breadcrumbHTML([{ label: 'Overview', href: '#/overview' }, { label: 'About' }]) +
            '<p class="eyebrow">About 100 Projects</p>' +
            '<h1 class="page-title">A field guide for exploring technology</h1>' +
            '<p class="page-lede">100 Projects is a static, AI-native learning platform: one hundred practical briefs across ten departments, each with a demonstrable outcome and an AI mentor prompt that turns any assistant into a patient project coach.</p>' +
          '</div>' +
        '</section>' +

        '<section class="section" aria-label="About this platform">' +
          '<div class="container">' +
            '<div class="about-body">' +

              '<section class="about-section" aria-labelledby="about-what">' +
                '<p class="eyebrow">01 · What this is</p>' +
                '<h2 class="about-title" id="about-what">One hundred starting points, not one hundred finished apps</h2>' +
                '<p>100 Projects is a catalogue of project briefs and mentor prompts. It does not ship a hundred working software products. Each brief describes something real you can build — a portfolio, a dashboard, a classifier, an agent, a robot, an audit — with a clear problem, a tight scope and a showcase outcome you can demonstrate.</p>' +
                '<p>The platform adds the layer that makes those briefs usable: a unique AI mentor prompt for every project, progress tracking that asks for evidence before calling anything complete, space for reflection, and an optional self-assessment that helps you notice which domains — or combinations of domains — genuinely interest you.</p>' +
              '</section>' +

              '<section class="about-section" aria-labelledby="about-how">' +
                '<p class="eyebrow">02 · How to use it</p>' +
                '<h2 class="about-title" id="about-how">Four moves from curiosity to capability</h2>' +
                '<div class="steps-grid">' +
                  '<div class="step-card"><span class="step-num" aria-hidden="true">01</span><h3 class="step-title">Choose a project</h3><p>Browse by department or search all 100 by name, department or technology. Every brief lists its category, difficulty, estimated time and expected showcase outcome.</p></div>' +
                  '<div class="step-card"><span class="step-num" aria-hidden="true">02</span><h3 class="step-title">Copy the AI mentor prompt</h3><p>Each project page generates a prompt from the same eleven-section mentor template, filled with that project’s brief, learning goals, stack, checks and boundaries. Paste it into any AI assistant to begin.</p></div>' +
                  '<div class="step-card"><span class="step-num" aria-hidden="true">03</span><h3 class="step-title">Build and prove it</h3><p>Let the mentor guide you one step at a time. Run the checks with real evidence. Mark the project Completed only when you can demonstrate the outcome — the platform asks you to confirm it first.</p></div>' +
                  '<div class="step-card"><span class="step-num" aria-hidden="true">04</span><h3 class="step-title">Reflect and discover</h3><p>Write down what you learned. Then rate your interest across the ten departments in Discover Your Domain and explore combinations instead of locking yourself into a single lane.</p></div>' +
                '</div>' +
              '</section>' +

              '<section class="about-section" aria-labelledby="about-inside">' +
                '<p class="eyebrow">03 · Inside every project</p>' +
                '<h2 class="about-title" id="about-inside">Seven sections on the page, eleven in the prompt</h2>' +
                '<div class="split-grid">' +
                  '<div class="split-card">' +
                    '<h3 class="split-title">On every project page</h3>' +
                    '<ul class="parts-list">' +
                      '<li><strong>A · Introduction</strong> — the simple explanation, the problem, who benefits and what you will create.</li>' +
                      '<li><strong>B · Explain Like I’m Five</strong> — the whole idea in four plain-language steps.</li>' +
                      '<li><strong>C · What will you learn?</strong> — concepts, technologies, frameworks and tools, with why each matters and where it is used in real life.</li>' +
                      '<li><strong>D · Why does this project matter?</strong> — six transferable capabilities, grounded in the brief.</li>' +
                      '<li><strong>E · Expected outcome</strong> — starting point, scope boundary, completion condition and showcase.</li>' +
                      '<li><strong>F · Technology stack</strong> — recommended tools, alternatives and the reasoning.</li>' +
                      '<li><strong>G · Your AI mentor prompt</strong> — your unique, copyable prompt.</li>' +
                    '</ul>' +
                  '</div>' +
                  '<div class="split-card">' +
                    '<h3 class="split-title">Inside every AI mentor prompt</h3>' +
                    '<ol class="parts-list parts-list--numbered">' +
                      '<li>Plain-language explanation</li>' +
                      '<li>What we are building</li>' +
                      '<li>What I will learn</li>' +
                      '<li>Why this project matters</li>' +
                      '<li>Technology stack selection</li>' +
                      '<li>Step-by-step roadmap</li>' +
                      '<li>Your role as my agentic mentor</li>' +
                      '<li>Practical teaching approach</li>' +
                      '<li>Testing, validation and safeguards</li>' +
                      '<li>Final showcase</li>' +
                      '<li>Completion criteria</li>' +
                    '</ol>' +
                  '</div>' +
                '</div>' +
                '<p class="about-note">The template is the same for every project; the content is not. Each prompt is built at runtime from its project’s own statement, outcomes, concepts, technologies, scope, checks, safeguards and next steps.</p>' +
              '</section>' +

              '<section class="about-section" aria-labelledby="about-data">' +
                '<p class="eyebrow">04 · Your data</p>' +
                '<h2 class="about-title" id="about-data">Your progress stays in your browser</h2>' +
                '<p>There are no accounts, no servers and no analytics. Project statuses, completion confirmations, evidence notes, reflections and interest ratings are saved in this browser’s <code>localStorage</code> under the key <code>hundred-projects:v1</code>.</p>' +
                '<ul class="dot-list">' +
                  '<li>Nothing you type leaves your device.</li>' +
                  '<li>Clearing this site’s data in your browser settings erases everything, including progress.</li>' +
                  '<li><strong>My Progress</strong> has a reset button for statuses and reflections; <strong>Discover Your Domain</strong> has a separate button for ratings.</li>' +
                  '<li>If browser storage is unavailable, the platform still works for the session but warns you that changes will not survive a reload.</li>' +
                '</ul>' +
              '</section>' +

              '<section class="about-section" aria-labelledby="about-built">' +
                '<p class="eyebrow">05 · Built simply, on purpose</p>' +
                '<h2 class="about-title" id="about-built">No frameworks, no build step, no external requests</h2>' +
                '<p>The platform is made of semantic HTML5, hand-written CSS3 and plain JavaScript (ES6+), split into readable files. The 100 project records live in local data files as plain JavaScript objects; the prompts are generated from them in the browser. There are no third-party libraries, fonts or trackers to load.</p>' +
                '<p>That means 100 Projects works from a static host, a school intranet or even directly from the files on your computer. The briefs are estimates: difficulty and duration are guides, not rules. Adapt a project to your context, keep its scope honest and let the evidence decide when it is done.</p>' +
              '</section>' +

              '<div class="about-cta">' +
                '<a class="btn btn-primary" href="#/departments">Explore departments ' + ICON.arrow + '</a>' +
                '<a class="btn btn-outline" href="#/projects">Search all 100 projects</a>' +
                '<a class="btn btn-outline" href="#/discover">Discover your domain</a>' +
              '</div>' +

            '</div>' +
          '</div>' +
        '</section>' +
      '</div>';
  }

  function renderNotFound() {
    return '' +
      '<div class="view view-notfound">' +
        '<section class="section notfound">' +
          '<div class="container notfound-inner">' +
            '<p class="eyebrow">Error 404</p>' +
            '<h1 class="page-title">This page isn’t in the field guide.</h1>' +
            '<p class="page-lede">The address may be mistyped, or the page may have moved. Every department and all 100 project briefs are reachable from the overview.</p>' +
            '<div class="empty-actions">' +
              '<a class="btn btn-primary" href="#/overview">Back to overview ' + ICON.arrow + '</a>' +
              '<a class="btn btn-outline" href="#/departments">Browse departments</a>' +
              '<a class="btn btn-outline" href="#/projects">All projects</a>' +
            '</div>' +
          '</div>' +
        '</section>' +
      '</div>';
  }

  App.views.about = { render: renderAbout };
  App.views['not-found'] = { render: renderNotFound };
})();
