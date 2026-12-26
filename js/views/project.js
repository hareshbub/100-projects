/*
 * View: Project workspace — brief (A–F), AI mentor chat (G) and tracking panel
 */
(function () {
  'use strict';

  var App = window.HundredApp;
  var esc = App.esc;
  var ICON = App.ICON;
  var pad2 = App.pad2;

  /* ---------------------------------------------------------------------
   * Content builders
   * ------------------------------------------------------------------- */
  function statusHint(status) {
    if (status === 'in-progress') return 'In progress. Mark complete only when you can demonstrate the outcome for this project.';
    if (status === 'completed') return 'Completed. You can reopen this project at any time if your evidence or plans change.';
    return 'Not started yet. Switch to In progress when you begin — your reflection saves on its own.';
  }

  function completionSummaryHTML(record) {
    return '<div class="work-confirmed-head">' +
        '<span class="mini-label">Outcome confirmed</span>' +
        '<span class="work-confirmed-date">' + esc(App.formatDate(record.completedAt)) + '</span>' +
      '</div>' +
      (record.evidence
        ? '<p class="work-confirmed-text"><span class="work-confirmed-key">Evidence:</span> ' + esc(record.evidence) + '</p>'
        : '<p class="work-confirmed-text">You confirmed that you can demonstrate the showcase outcome.</p>') +
      '<button type="button" class="btn-text" data-edit-completion>Edit confirmation</button>';
  }

  function learnCardHTML(item) {
    return '<article class="learn-card">' +
      '<h4 class="learn-name">' + esc(item.name) + '</h4>' +
      '<p class="learn-what">' + esc(item.what) + '</p>' +
      '<dl class="learn-dl">' +
        '<div><dt>Why it matters</dt><dd>' + esc(item.why) + '</dd></div>' +
        '<div><dt>In the real world</dt><dd>' + esc(item.realWorld) + '</dd></div>' +
      '</dl>' +
    '</article>';
  }

  /* Six transferable capabilities, each grounded in the project's own data. */
  function capabilities(project) {
    var techNames = project.technologies.map(function (t) { return t.name; });
    var checks = project.prompt.checks || [];
    var careers = project.careers || [];
    return [
      {
        title: 'Problem framing',
        text: 'You practise reading a real situation — ' + App.lowerFirst(App.stripEnd(project.intro.problem)) + ' — and deciding what a useful solution must actually achieve.'
      },
      {
        title: 'Applied technical fluency',
        text: 'You get hands-on with ' + App.joinAnd(techNames.slice(0, 2)) + ' and learn to ' + App.stripEnd(project.goal) + '.'
      },
      {
        title: 'Systems thinking',
        text: 'You learn to hold the whole picture together while working through ' + App.stripEnd(project.challenge) + '.'
      },
      {
        title: 'Evidence-based judgement',
        text: 'You do not stop at “it seems to work”. You prove quality against explicit checks, for example: ' + App.sentence(checks[0])
      },
      {
        title: 'Communicating value',
        text: 'You learn to show what you made and why it matters: ' + App.sentence(project.outcome)
      },
      {
        title: 'Responsible practice',
        text: 'You learn where good practice draws the line — you avoid ' + App.stripEnd(project.prompt.safeguard) + ' — and how that mindset carries into roles such as ' + (careers[0] || 'project lead') + ' or ' + (careers[1] || 'technical consultant') + '.'
      }
    ];
  }

  function H_PromptInfo(project) {
    var dept = App.deptById[project.deptId];
    var prompt = App.H.buildPrompt(project, dept);
    var words = App.H.promptWordCount ? App.H.promptWordCount(project) : prompt.trim().split(/\s+/).length;
    return { prompt: prompt, words: words };
  }

  function mastheadMotifHTML() {
    return '<svg class="masthead-motif" viewBox="0 0 420 320" aria-hidden="true" focusable="false">' +
      '<g fill="none" stroke="#F7F5F0" stroke-opacity=".2" stroke-width="1.2">' +
        '<circle cx="300" cy="170" r="126"/>' +
        '<circle cx="300" cy="170" r="84"/>' +
        '<path d="M300 24v292M154 170h292"/>' +
        '<path d="M212 82 388 258M388 82 212 258" stroke-opacity=".4"/>' +
      '</g>' +
      '<g fill="none" stroke="#D4AF37" stroke-width="1.4" stroke-linecap="round">' +
        '<path d="M140 212a88 88 0 0 1 176 0"/>' +
        '<path d="M80 212h340M140 234h220M180 256h140"/>' +
        '<path d="M300 84 319 151 386 170 319 189 300 256 281 189 214 170 281 151Z" fill="#D4AF37" fill-opacity=".12"/>' +
      '</g>' +
      '<circle cx="300" cy="170" r="5" fill="#F7F5F0"/>' +
    '</svg>';
  }

  /* ---------------------------------------------------------------------
   * Render: AI mentor chat panel (Section G)
   * ------------------------------------------------------------------- */
  function renderPromptSectionHTML(project, info) {
    var checks = (project.prompt.checks || []).map(function (check) {
      return '<li>' + esc(check) + '</li>';
    }).join('');

    return '<section class="prompt-section mentor-chat" id="ai-mentor-prompt" aria-labelledby="sec-prompt-title">' +
      '<header class="chat-head">' +
        '<span class="chat-avatar" aria-hidden="true">M</span>' +
        '<div class="prompt-copy">' +
          '<p class="eyebrow">Section G · AI mentor</p>' +
          '<h2 class="sec-title" id="sec-prompt-title">Your AI mentor prompt</h2>' +
        '</div>' +
        '<span class="prompt-meta">' + info.words + ' words · 11 sections</span>' +
      '</header>' +
      '<p class="prompt-lede">This prompt is generated from the 100 Projects eleven-section mentor template and blended with this project’s brief, roadmap, checks and boundaries. Copy it into any AI assistant and start with the first question it asks you.</p>' +
      '<div class="chat-thread" id="chat-thread">' +
        '<div class="chat-day"><span>Mentor session · Project ' + project.number + ' of 100</span></div>' +
        '<div class="msg msg--user">' +
          '<div class="msg-head"><span class="msg-role">You</span><span class="msg-time">Paste this as your first message</span></div>' +
          '<pre class="prompt-box" id="prompt-text" tabindex="0" aria-label="AI mentor prompt for ' + esc(project.title) + '">' + esc(info.prompt) + '</pre>' +
        '</div>' +
        '<div class="msg msg--mentor">' +
          '<span class="msg-avatar" aria-hidden="true">M</span>' +
          '<div class="msg-bubble">' +
            '<div class="msg-head"><span class="msg-role">Mentor preview</span><span class="msg-badge">How your AI will begin</span></div>' +
            '<p class="msg-text">I’ll coach you through <strong>' + esc(project.title) + '</strong> one step at a time — explaining first, asking you to build, and checking your evidence before anything is marked complete.</p>' +
            '<p class="msg-text">First question: “' + esc(project.prompt.firstQuestion) + '”</p>' +
            '<div class="msg-checks-wrap">' +
              '<span class="mini-label">You will be asked to show</span>' +
              '<ul class="msg-checks">' + checks + '</ul>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="chat-composer">' +
        '<div class="composer-copy">' +
          '<span class="composer-title">Start your mentor session</span>' +
          '<span class="composer-sub">Copy the prompt, then paste it into your AI assistant.</span>' +
        '</div>' +
        '<div class="composer-actions">' +
          '<a class="btn btn-outline btn-sm composer-open" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer" data-open-ai>Open ChatGPT ' + ICON.external + '</a>' +
          '<a class="btn btn-outline btn-sm composer-open" href="https://claude.ai/new" target="_blank" rel="noopener noreferrer" data-open-ai>Open Claude ' + ICON.external + '</a>' +
          '<button type="button" class="btn btn-gold" id="copy-prompt-btn" data-copy-prompt>' + ICON.copy + '<span data-copy-label>Copy prompt</span></button>' +
        '</div>' +
      '</div>' +
      '<p class="prompt-foot">Plain text, ready for any AI assistant. If the button cannot reach your clipboard, click inside the prompt and press Ctrl/Cmd + A, then Ctrl/Cmd + C.</p>' +
    '</section>';
  }

  /* ---------------------------------------------------------------------
   * Render: project workspace
   * ------------------------------------------------------------------- */
  function renderProject(route) {
    var project = App.projectById[route.params.id];
    var dept = App.deptById[project.deptId];
    var record = App.getProgress(project.id);
    var status = record.status;
    var info = H_PromptInfo(project);
    var caps = capabilities(project);

    var intro = project.intro;
    var scope = project.scope;
    var stack = project.stack;

    var eli5 = project.eli5.map(function (line) { return '<li>' + esc(line) + '</li>'; }).join('');
    var conceptCards = project.concepts.map(learnCardHTML).join('');
    var techCards = project.technologies.map(learnCardHTML).join('');
    var frameworks = project.frameworks.map(function (item) { return '<li class="tag">' + esc(item) + '</li>'; }).join('');
    var tools = project.tools.map(function (item) { return '<li class="tag">' + esc(item) + '</li>'; }).join('');
    var capCards = caps.map(function (cap, index) {
      return '<article class="cap-card">' +
        '<span class="cap-index" aria-hidden="true">' + pad2(index + 1) + '</span>' +
        '<div><h3 class="cap-title">' + esc(cap.title) + '</h3><p class="cap-text">' + esc(cap.text) + '</p></div>' +
      '</article>';
    }).join('');

    var recommended = stack.recommended.map(function (item) { return '<li>' + esc(item) + '</li>'; }).join('');
    var alternatives = stack.alternatives.map(function (item) { return '<li>' + esc(item) + '</li>'; }).join('');

    var index = App.projectIndex[project.id];
    var prev = index > 0 ? App.PROJECTS[index - 1] : null;
    var next = index < App.PROJECTS.length - 1 ? App.PROJECTS[index + 1] : null;

    var pager = '<nav class="pager" aria-label="Project navigation">' +
      (prev
        ? '<a class="pager-link" href="#/projects/' + esc(prev.id) + '"><span class="pager-label">' + ICON.arrowLeft + ' Previous project · ' + prev.number + '</span><span class="pager-title">' + esc(prev.title) + '</span></a>'
        : '<span class="pager-spacer" aria-hidden="true"></span>') +
      (next
        ? '<a class="pager-link pager-link--next" href="#/projects/' + esc(next.id) + '"><span class="pager-label">Next project · ' + next.number + ' ' + ICON.arrow + '</span><span class="pager-title">' + esc(next.title) + '</span></a>'
        : '') +
    '</nav>';

    return '' +
      '<div class="view view-project" style="--accent:' + esc(App.deptAccent(dept)) + '">' +
        '<section class="hero-head project-hero" aria-labelledby="project-title">' +
          '<div class="container">' +
            App.breadcrumbHTML([
              { label: 'Overview', href: '#/overview' },
              { label: 'All Projects', href: '#/projects' },
              { label: project.title }
            ]) +
            '<div class="project-head-main">' +
              '<p class="eyebrow eyebrow--light"><span class="dept-swatch" aria-hidden="true"></span><span class="eyebrow-text">Project ' + project.number + ' of 100 · <a class="eyebrow-link" href="#/departments/' + esc(dept.id) + '">' + esc(dept.name) + '</a></span></p>' +
              '<h1 class="page-title project-title" id="project-title">' + esc(project.title) + '</h1>' +
              '<p class="page-lede">' + esc(project.statement) + '</p>' +
              '<ul class="project-facts" aria-label="Project facts">' +
                '<li><span class="fact-key">Category</span><span class="fact-val">' + esc(project.category) + '</span></li>' +
                '<li><span class="fact-key">Difficulty</span><span class="fact-val">' + esc(project.difficulty) + '</span></li>' +
                '<li><span class="fact-key">Duration</span><span class="fact-val">' + esc(project.duration) + '</span></li>' +
                '<li><span class="fact-key">Status</span><span class="fact-val">' + App.statusChipHTML(status, ' data-status-chip') + '</span></li>' +
              '</ul>' +
            '</div>' +
            mastheadMotifHTML() +
          '</div>' +
        '</section>' +

        '<div class="container">' +
          '<div class="project-layout">' +
            '<div class="project-main">' +
              '<nav class="ws-tabs" aria-label="Jump within this project">' +
                '<button type="button" class="ws-tab" data-jump-target="brief-start">' +
                  '<span class="ws-tab-dot ws-tab-dot--brief" aria-hidden="true"></span>' +
                  '<span class="ws-tab-text">Project brief</span><small>Sections A–F</small>' +
                '</button>' +
                '<button type="button" class="ws-tab" data-jump-target="ai-mentor-prompt">' +
                  '<span class="ws-tab-dot ws-tab-dot--mentor" aria-hidden="true"></span>' +
                  '<span class="ws-tab-text">AI mentor</span><small>Section G · chat</small>' +
                '</button>' +
              '</nav>' +

              '<article class="project-body" id="brief-start" aria-label="Project brief">' +

                  '<section class="content-section" id="section-introduction" aria-labelledby="sec-intro-title">' +
                    '<header class="sec-head"><span class="sec-letter" aria-hidden="true">A</span><div><p class="eyebrow">Section A</p><h2 class="sec-title" id="sec-intro-title">Introduction</h2></div></header>' +
                    '<p class="lead">' + esc(intro.simple) + '</p>' +
                    '<div class="intro-grid">' +
                      '<div class="info-block"><h3 class="info-title">The problem</h3><p>' + esc(intro.problem) + '</p></div>' +
                      '<div class="info-block"><h3 class="info-title">Who benefits</h3><p>' + esc(intro.beneficiaries) + '</p></div>' +
                      '<div class="info-block"><h3 class="info-title">What you will create</h3><p>' + esc(intro.create) + '</p></div>' +
                    '</div>' +
                  '</section>' +

                  '<section class="content-section" id="section-eli5" aria-labelledby="sec-eli5-title">' +
                    '<header class="sec-head"><span class="sec-letter" aria-hidden="true">B</span><div><p class="eyebrow">Section B</p><h2 class="sec-title" id="sec-eli5-title">Explain Like I’m Five</h2></div></header>' +
                    '<div class="eli5-box"><ol class="eli5-list">' + eli5 + '</ol></div>' +
                  '</section>' +

                  '<section class="content-section" id="section-learn" aria-labelledby="sec-learn-title">' +
                    '<header class="sec-head"><span class="sec-letter" aria-hidden="true">C</span><div><p class="eyebrow">Section C</p><h2 class="sec-title" id="sec-learn-title">What will you learn?</h2></div></header>' +
                    '<p class="sec-lede">By the end of this project, you will be able to ' + esc(project.goal) + '.</p>' +
                    '<h3 class="subhead"><span>Core concepts</span></h3>' +
                    '<div class="learn-grid">' + conceptCards + '</div>' +
                    '<h3 class="subhead"><span>Technologies you will use</span></h3>' +
                    '<div class="learn-grid">' + techCards + '</div>' +
                    '<div class="kit-grid">' +
                      '<div class="kit-block"><h3 class="kit-title">Frameworks &amp; platforms</h3><p class="kit-note">The structures you will work inside while building.</p><ul class="tag-list">' + frameworks + '</ul></div>' +
                      '<div class="kit-block"><h3 class="kit-title">Tools</h3><p class="kit-note">Everyday instruments for making, testing and presenting the work.</p><ul class="tag-list">' + tools + '</ul></div>' +
                    '</div>' +
                  '</section>' +

                  '<section class="content-section" id="section-matters" aria-labelledby="sec-matters-title">' +
                    '<header class="sec-head"><span class="sec-letter" aria-hidden="true">D</span><div><p class="eyebrow">Section D</p><h2 class="sec-title" id="sec-matters-title">Why does this project matter?</h2></div></header>' +
                    '<p class="sec-lede">Beyond the deliverable, this project builds six capabilities that transfer to any technology career.</p>' +
                    '<div class="cap-grid">' + capCards + '</div>' +
                  '</section>' +

                  '<section class="content-section" id="section-outcome" aria-labelledby="sec-outcome-title">' +
                    '<header class="sec-head"><span class="sec-letter" aria-hidden="true">E</span><div><p class="eyebrow">Section E</p><h2 class="sec-title" id="sec-outcome-title">Expected outcome</h2></div></header>' +
                    '<p class="sec-lede">A clear starting point, a tight scope, a testable finish line and a showcase you can present with confidence.</p>' +
                    '<div class="outcome-grid">' +
                      '<div class="outcome-cell"><span class="outcome-label">01 · Starting point</span><h3 class="outcome-title">Where you begin</h3><p>' + esc(scope.startingPoint) + '</p></div>' +
                      '<div class="outcome-cell"><span class="outcome-label">02 · Scope</span><h3 class="outcome-title">What stays inside the boundary</h3><p>' + esc(scope.boundary) + '</p></div>' +
                      '<div class="outcome-cell"><span class="outcome-label">03 · Completion condition</span><h3 class="outcome-title">How you know it is done</h3><p>' + esc(scope.completion) + '</p></div>' +
                      '<div class="outcome-cell outcome-cell--highlight"><span class="outcome-label">04 · Showcase</span><h3 class="outcome-title">What you will be able to show</h3><p>' + esc(project.outcome) + '</p></div>' +
                    '</div>' +
                  '</section>' +

                  '<section class="content-section" id="section-stack" aria-labelledby="sec-stack-title">' +
                    '<header class="sec-head"><span class="sec-letter" aria-hidden="true">F</span><div><p class="eyebrow">Section F</p><h2 class="sec-title" id="sec-stack-title">Technology stack</h2></div></header>' +
                    '<p class="sec-lede">The recommended route, sensible alternatives and why they fit this brief.</p>' +
                    '<div class="stack-grid">' +
                      '<div class="stack-card stack-card--recommended"><h3 class="stack-title">Recommended stack</h3><ul class="stack-list stack-list--check">' + recommended + '</ul></div>' +
                      '<div class="stack-card"><h3 class="stack-title">Alternatives</h3><ul class="stack-list">' + alternatives + '</ul></div>' +
                      '<div class="stack-card stack-card--why"><h3 class="stack-title">Why this stack</h3><p>' + esc(stack.rationale) + '</p></div>' +
                    '</div>' +
                  '</section>' +

              '</article>' +

              renderPromptSectionHTML(project, info) +
            '</div>' +

            '<aside class="work-panel" aria-labelledby="work-title">' +
              '<p class="eyebrow">Your work</p>' +
              '<h2 class="work-title" id="work-title">Track this project</h2>' +
              '<div class="status-control" role="group" aria-label="Project status">' +
                '<button type="button" class="status-option" data-status-btn="not-started" aria-pressed="' + (status === 'not-started' ? 'true' : 'false') + '">Not started</button>' +
                '<button type="button" class="status-option" data-status-btn="in-progress" aria-pressed="' + (status === 'in-progress' ? 'true' : 'false') + '">In progress</button>' +
                '<button type="button" class="status-option" data-status-btn="completed" aria-pressed="' + (status === 'completed' ? 'true' : 'false') + '">Completed</button>' +
              '</div>' +
              '<p class="work-hint" data-status-hint>' + statusHint(status) + '</p>' +
              '<div class="work-confirmed" data-completion-summary' + (status === 'completed' ? '' : ' hidden') + '>' +
                (status === 'completed' ? completionSummaryHTML(record) : '') +
              '</div>' +
              '<div class="reflection">' +
                '<label class="field-label" for="reflection-input">What did you learn from this project?</label>' +
                '<textarea id="reflection-input" class="textarea" rows="5" maxlength="2000" placeholder="A sentence or two is enough. What clicked, what surprised you, what would you do differently?">' + esc(record.reflection || '') + '</textarea>' +
                '<p class="field-note" data-reflection-status>Saved automatically in this browser.</p>' +
              '</div>' +
              '<button type="button" class="work-jump" data-jump-prompt>Jump to your AI mentor prompt ' + ICON.arrowDown + '</button>' +
              '<p class="sr-only" role="status" data-status-announcer></p>' +
            '</aside>' +
          '</div>' +

          pager +
        '</div>' +
      '</div>';
  }

  /* ---------------------------------------------------------------------
   * Interactions
   * ------------------------------------------------------------------- */
  function initProject(route) {
    var project = App.projectById[route.params.id];
    var view = document.querySelector('.view-project');
    if (!project || !view) return;

    var info = H_PromptInfo(project);
    var summaryEl = view.querySelector('[data-completion-summary]');
    var hintEl = view.querySelector('[data-status-hint]');
    var announcer = view.querySelector('[data-status-announcer]');
    var statusButtons = Array.prototype.slice.call(view.querySelectorAll('[data-status-btn]'));

    /* Quick-jump pills: the brief (A–F) and the AI mentor chat (G) are both
       always in the page, so nothing is hidden behind a tab. */
    view.querySelectorAll('[data-jump-target]').forEach(function (button) {
      button.addEventListener('click', function () {
        App.scrollToElement(button.getAttribute('data-jump-target'), true);
      });
    });

    function paintChips(status) {
      view.querySelectorAll('[data-status-chip]').forEach(function (chip) {
        chip.className = 'status-chip status-' + status;
        chip.textContent = App.STATUS[status].label;
      });
    }

    function syncUI(options) {
      var opts = options || {};
      var record = App.getProgress(project.id);
      var status = record.status;
      statusButtons.forEach(function (button) {
        button.setAttribute('aria-pressed', button.getAttribute('data-status-btn') === status ? 'true' : 'false');
      });
      paintChips(status);
      if (hintEl) hintEl.textContent = statusHint(status);
      if (summaryEl) {
        if (status === 'completed') {
          summaryEl.hidden = false;
          summaryEl.innerHTML = completionSummaryHTML(record);
        } else {
          summaryEl.hidden = true;
          summaryEl.innerHTML = '';
        }
      }
      if (opts.announce && announcer) announcer.textContent = opts.announce;
    }

    statusButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        var next = button.getAttribute('data-status-btn');
        if (next === 'completed') {
          App.openCompletionDialog(project, function () {
            syncUI({ announce: 'Status changed to Completed.' });
          });
          return;
        }
        var record = App.ensureProgress(project.id);
        if (record.status === next) return;
        record.status = next;
        record.outcomeConfirmed = false;
        record.completedAt = null;
        if (next === 'not-started') {
          record.evidence = '';
          App.cleanupProgress(project.id);
        }
        record.updatedAt = new Date().toISOString();
        App.persist();
        syncUI({ announce: 'Status changed to ' + App.STATUS[next].label + '.' });
        App.toast('Status updated to ' + App.STATUS[next].label + '.');
      });
    });

    view.addEventListener('click', function (event) {
      var editButton = event.target.closest ? event.target.closest('[data-edit-completion]') : null;
      if (editButton) {
        App.openCompletionDialog(project, function () {
          syncUI({ announce: 'Completion confirmation updated.' });
        });
      }
    });

    /* Copy the prompt (also when opening ChatGPT / Claude: copy first, then let the link open). */
    var copyButton = view.querySelector('#copy-prompt-btn');
    var copyTimer = null;
    if (copyButton) {
      copyButton.addEventListener('click', function () {
        if (copyButton.disabled) return;
        copyButton.disabled = true;
        App.copyText(info.prompt).then(function (ok) {
          copyButton.disabled = false;
          if (ok) {
            copyButton.classList.add('is-copied');
            copyButton.innerHTML = ICON.check + '<span data-copy-label>Copied</span>';
            App.toast('Prompt copied to clipboard · ' + info.words + ' words.');
            window.clearTimeout(copyTimer);
            copyTimer = window.setTimeout(function () {
              copyButton.classList.remove('is-copied');
              copyButton.innerHTML = ICON.copy + '<span data-copy-label>Copy prompt</span>';
            }, 2400);
          } else {
            App.toast('Could not copy automatically. The prompt text is selected — press Ctrl/Cmd + C.');
            var box = document.getElementById('prompt-text');
            if (box) {
              var range = document.createRange();
              range.selectNodeContents(box);
              var selection = window.getSelection();
              selection.removeAllRanges();
              selection.addRange(range);
              box.focus();
            }
          }
        });
      });
    }

    view.querySelectorAll('[data-open-ai]').forEach(function (link) {
      link.addEventListener('click', function () {
        App.copyText(info.prompt).then(function (ok) {
          if (ok) App.toast('Prompt copied — paste it into your AI chat to begin.');
        });
      });
    });

    /* Reflection autosave */
    var reflection = view.querySelector('#reflection-input');
    var reflectionNote = view.querySelector('[data-reflection-status]');
    var reflectionTimer = null;

    function setReflectionNote(text) {
      if (reflectionNote) reflectionNote.textContent = text;
    }

    if (reflection) {
      setReflectionNote(App.isStorageAvailable()
        ? 'Saved automatically in this browser.'
        : 'Browser storage is unavailable — notes last for this session only.');

      reflection.addEventListener('input', function () {
        var record = App.ensureProgress(project.id);
        record.reflection = reflection.value.slice(0, 2000);
        record.reflectionUpdatedAt = new Date().toISOString();
        if (record.status === 'not-started' && !record.reflection) App.cleanupProgress(project.id);
        var saved = App.persist();
        setReflectionNote(saved ? 'Saving…' : 'Saved for this session only.');
        window.clearTimeout(reflectionTimer);
        reflectionTimer = window.setTimeout(function () {
          setReflectionNote(App.isStorageAvailable()
            ? 'Saved automatically in this browser.'
            : 'Saved for this session only.');
        }, 350);
      });

      reflection.addEventListener('blur', function () {
        window.clearTimeout(reflectionTimer);
        setReflectionNote(App.isStorageAvailable()
          ? 'Saved automatically in this browser.'
          : 'Saved for this session only.');
      });
    }

    /* Jump from the tracker straight to the AI mentor chat. */
    view.querySelectorAll('[data-jump-prompt]').forEach(function (button) {
      button.addEventListener('click', function () {
        App.scrollToElement('ai-mentor-prompt', true);
      });
    });

    syncUI();
  }

  App.views.project = { render: renderProject, init: initProject };
})();
