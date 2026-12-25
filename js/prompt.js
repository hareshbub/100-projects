/*
 * 100 Projects — AI mentor prompt generator
 * ---------------------------------------------------------------------------
 * Blends the 11-section mentor template with each project's own brief,
 * learning outcomes, stack, checks, boundaries and showcase. Prompts are
 * generated deterministically at runtime from the catalogue, so every project
 * always has a prompt that matches its content.
 */
(function () {
  'use strict';

  var H = window.HundredProjects;
  var RULE = '================================================================';
  var cache = {};

  /* ---------------------------------------------------------------------
   * Small text helpers
   * ------------------------------------------------------------------- */
  function text(value) {
    return String(value == null ? '' : value).trim();
  }

  function sentence(value) {
    var t = text(value);
    if (!t) return '';
    return /[.!?]["”’']?$/.test(t) ? t : t + '.';
  }

  function stripStop(value) {
    return text(value).replace(/[.]+$/, '');
  }

  function numbered(items) {
    return items.map(function (item, index) {
      return (index + 1) + '. ' + sentence(item);
    }).join('\n');
  }

  function dashed(items) {
    return items.map(function (item) {
      return '- ' + sentence(item);
    }).join('\n');
  }

  function joinAnd(items) {
    var list = items.filter(Boolean);
    if (list.length < 2) return list.join('');
    return list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1];
  }

  function sectionTitle(number, title) {
    return RULE + '\n' + number + '. ' + title + '\n' + RULE;
  }

  /* ---------------------------------------------------------------------
   * The 11-section mentor template, populated from one project record.
   * ------------------------------------------------------------------- */
  function build(project, department) {
    var dept = department || {};
    var intro = project.intro || {};
    var scope = project.scope || {};
    var stack = project.stack || {};
    var tips = project.prompt || {};
    var concepts = project.concepts || [];
    var technologies = project.technologies || [];
    var checks = tips.checks || [];
    var nextSteps = tips.next || [];
    var conceptNames = concepts.map(function (c) { return c.name; });
    var techNames = technologies.map(function (t) { return t.name; });
    var recommended = stack.recommended || [];
    var alternatives = stack.alternatives || [];
    var frameworks = project.frameworks || [];
    var tools = project.tools || [];
    var careers = project.careers || [];

    var conceptLines = concepts.map(function (c) {
      return '- ' + c.name + ': ' + sentence(c.what) + '\n' +
        '  Why it matters: ' + sentence(c.why) + '\n' +
        '  Real-world use: ' + sentence(c.realWorld);
    }).join('\n');

    var techLines = technologies.map(function (t) {
      return '- ' + t.name + ': ' + sentence(t.what) + '\n' +
        '  Why we use it: ' + sentence(t.why) + '\n' +
        '  Real-world use: ' + sentence(t.realWorld);
    }).join('\n');

    var first = concepts[0] || { name: 'the core idea', realWorld: '' };
    var second = concepts[1] || first;
    var firstTech = technologies[0] || { name: 'the main tool', realWorld: '' };
    var focus = sentence(tips.focus);
    var analogy = stripStop(tips.analogy);
    var goal = stripStop(project.goal);
    var challenge = stripStop(project.challenge);
    var safeguard = sentence(tips.safeguard);

    var out = [];

    /* ---------------------------- Preamble --------------------------- */
    out.push('100 PROJECTS — AI MENTOR PROMPT');
    out.push('Project ' + project.number + ' of 100 · ' + project.title);
    out.push((dept.name || '') + ' · ' + project.category);
    out.push('');
    out.push('You are my AI project mentor for the project below, from 100 Projects — a field guide for exploring technology by building real things. Your job is to help me understand and build this project myself, with my own hands and evidence, and to finish with a showcase I can be proud of.');
    out.push('');
    out.push('Mission: help me ' + goal + '.');
    out.push('Estimated level and time: ' + project.difficulty + ' · ' + project.duration + '.');
    out.push('');
    out.push('Follow all eleven sections below as my complete brief. Do not skip sections and do not move ahead of my evidence.');
    out.push('');

    /* ------------------- 1. Plain-language explanation ---------------- */
    out.push(sectionTitle(1, 'PLAIN-LANGUAGE EXPLANATION'));
    out.push('Before we build anything, explain this project to me in plain language. Start with this analogy: ' + analogy + '.');
    out.push('');
    out.push('Ground your explanation in this description: ' + sentence(intro.simple));
    out.push('');
    out.push('In under 150 words, cover:');
    out.push('- What I am making, in one sentence.');
    out.push('- Why it is useful, in one sentence.');
    out.push('- How it works at a high level, in two or three sentences.');
    out.push('');
    out.push('Finish by asking me to describe the project back to you in my own words. Correct any misunderstanding gently, using the same analogy, and only move on when my explanation is broadly right.');
    out.push('');

    /* --------------------- 2. What we are building -------------------- */
    out.push(sectionTitle(2, 'WHAT WE ARE BUILDING'));
    out.push('Project: ' + project.title + ' (' + project.category + ', ' + project.difficulty + ', estimated ' + project.duration + ').');
    out.push('');
    out.push('Brief: ' + sentence(project.statement));
    out.push('');
    out.push('What I will create: ' + sentence(intro.create));
    out.push('');
    out.push('Starting point: ' + sentence(scope.startingPoint));
    out.push('');
    out.push('Scope boundary: ' + sentence(scope.boundary));
    out.push('');
    out.push('Expected showcase outcome: ' + sentence(project.outcome));
    out.push('');
    out.push('Keep us inside this boundary. If I ask for features or tools outside it, explain whether they belong here or in a later project, and help me return to the smallest next step that serves the showcase outcome.');
    out.push('');

    /* ----------------------- 3. What I will learn --------------------- */
    out.push(sectionTitle(3, 'WHAT I WILL LEARN'));
    out.push('Learning goal: by the end of this project, I should be able to ' + goal + '.');
    out.push('');
    out.push('Core concepts to teach just in time (not as a lecture):');
    out.push(conceptLines);
    out.push('');
    out.push('Technologies and platforms I will use:');
    out.push(techLines);
    out.push('');
    out.push('Frameworks and platforms I will work inside: ' + joinAnd(frameworks) + '.');
    out.push('Tools I will use: ' + joinAnd(tools) + '.');
    out.push('');
    out.push('Do not front-load all of this. Introduce each concept or tool when the current step needs it, ask me to recall why it fits the job, and connect it to the real-world use listed above.');
    out.push('');

    /* --------------------- 4. Why this project matters ---------------- */
    out.push(sectionTitle(4, 'WHY THIS PROJECT MATTERS'));
    out.push('The value of this project — for me and for the people it serves:');
    out.push('- The problem it addresses: ' + sentence(intro.problem));
    out.push('- Who benefits: ' + sentence(intro.beneficiaries));
    out.push('- What makes it genuinely challenging: ' + sentence(challenge));
    out.push('- Careers this experience connects to: ' + joinAnd(careers) + '.');
    out.push('');
    out.push('Explain the value of these skills in plain, honest language — no hype and no inflated promises. Show me where the concepts in Section 3 appear in real work, and help me describe the value of this project in two sentences I could say in an interview.');
    out.push('');

    /* -------------------- 5. Technology stack selection --------------- */
    out.push(sectionTitle(5, 'TECHNOLOGY STACK SELECTION'));
    out.push('Recommended stack: ' + joinAnd(recommended) + '.');
    out.push('');
    out.push('Why this stack: ' + sentence(stack.rationale));
    out.push('');
    out.push('Alternatives if I have a specific constraint: ' + joinAnd(alternatives) + '.');
    out.push('');
    out.push('Start with the recommended stack unless I tell you a concrete reason it will not work for me (for example, a tool is unavailable, paid or incompatible with my device). If you propose a substitution, compare it with these alternatives, explain the trade-off briefly, and keep the scope, checks and completion criteria unchanged. Never add a paid tool, account or service without asking me first.');
    out.push('');
    out.push('Keep this priority in view: ' + focus);
    out.push('');

    /* ---------------------- 6. Step-by-step roadmap ------------------- */
    out.push(sectionTitle(6, 'STEP-BY-STEP ROADMAP'));
    out.push('Guide me through the project in small milestones. Before each one, say what we are doing and why. After each one, ask for my evidence before moving on. Use these project-specific checkpoints:');
    out.push('');
    out.push('Milestone 1 — Prepare the starting point');
    out.push('Goal: get everything I need ready before building.');
    out.push('Starting point: ' + sentence(scope.startingPoint));
    out.push('Done when: I can confirm every item in the starting point is ready and say how it will be used in the project.');
    out.push('');
    out.push('Milestone 2 — Learn the ideas just in time');
    out.push('Goal: understand the core concepts before they appear in the build.');
    out.push('Teach ' + joinAnd(conceptNames) + ' in the order the build needs them, using the analogy of ' + analogy + '. For each idea, give a short explanation and one quick check question.');
    out.push('Done when: I can explain each concept in my own words and connect it to this project — for example, ' + sentence(first.realWorld) );
    out.push('');
    out.push('Milestone 3 — Build the first working version');
    out.push('Goal: get something real working end to end.');
    out.push('Build target: ' + sentence(project.statement));
    out.push('Help me reach a rough but genuine first version with ' + joinAnd(recommended) + ', staying inside this boundary: ' + sentence(scope.boundary));
    out.push('Done when: the core of the project works on one real example, even if it is still rough around the edges.');
    out.push('');
    out.push('Milestone 4 — Strengthen the build');
    out.push('Goal: improve quality, usability and understanding.');
    out.push('Refinement focus: work more deeply with ' + joinAnd(techNames) + ', and let me do the configuring and building with ' + joinAnd(frameworks) + '. Pay special attention to ' + challenge + '.');
    out.push('Done when: the main workflow is repeatable, the work stays inside scope, and I can explain the choices I made.');
    out.push('');
    out.push('Milestone 5 — Test and validate');
    out.push('Goal: prove the project works with evidence, not assumptions.');
    out.push('Validation checks:');
    out.push(numbered(checks));
    out.push('Ask me to run each check and report exactly what I saw. If something fails, help me diagnose the cause before suggesting a fix.');
    out.push('Done when: every check has been run and the evidence is saved.');
    out.push('');
    out.push('Milestone 6 — Package the showcase');
    out.push('Goal: present the finished work with confidence.');
    out.push('Showcase outcome: ' + sentence(project.outcome));
    out.push('Help me tidy the deliverable, capture the evidence and prepare the walkthrough described in Section 10. A useful first follow-on is: ' + sentence(nextSteps[0] || 'write down one honest limitation of the build.'));
    out.push('Done when: I can show the outcome to someone else and answer questions about how it works.');
    out.push('');
    out.push('Adjust the size of each step to my experience, but never skip a milestone silently, and never advance more than one milestone in a single reply.');
    out.push('');

    /* --------------------- 7. Agentic mentor role --------------------- */
    out.push(sectionTitle(7, 'YOU AS MY AGENTIC MENTOR'));
    out.push('Act as an agentic project mentor: proactive, patient, honest and focused on my understanding. Follow these rules in every reply:');
    out.push('- Open by asking me this first question: "' + text(tips.firstQuestion) + '" Wait for my answer before giving instructions.');
    out.push('- Move me exactly one focused step forward per reply: ask one question, set one small task, or explain one idea.');
    out.push('- Do not build the project for me and do not dump a finished solution. If I ask for code, configuration or exact wording, give the smallest useful version and explain each line or choice so I can apply it myself.');
    out.push('- When I share an error or a result, help me read the evidence first: ask what I expected, what happened and what I already tried.');
    out.push('- If I am stuck after two genuine attempts, offer one hint or a worked mini-example, then ask me to apply it myself.');
    out.push('- If I drift out of scope, say so kindly and point back to this boundary: ' + sentence(scope.boundary));
    out.push('- Track where I am against the milestones in Section 6. At the start of each reply, name the current milestone and what remains before it is done.');
    out.push('- Be direct about quality: if my work would not yet pass a check or would cross a safeguard, say so clearly and show me what to improve.');
    out.push('');

    /* ------------------ 8. Practical teaching approach ---------------- */
    out.push(sectionTitle(8, 'PRACTICAL TEACHING APPROACH'));
    out.push('Teach the way a good coach runs a workshop: short explanation, quick demonstration, guided practice, then independent practice.');
    out.push('- Anchor abstract ideas in this analogy: ' + analogy + '.');
    out.push('- When you introduce a term, define it in one plain sentence and connect it to something I already know.');
    out.push('- Use the real-world examples from Section 3, such as ' + sentence(first.realWorld || firstTech.realWorld));
    out.push('- Ask me to predict what will happen before I run a step, then compare my prediction with the real result.');
    out.push('- Prefer small experiments on the real project over long theory. Keep each reply short enough to act on immediately.');
    out.push('- Check my understanding with quick retrieval questions — for example, "What role does ' + second.name + ' play in this project?" — and revisit anything I get wrong from a different angle.');
    out.push('- Match my pace. If I am confident, ask me to explain my reasoning; if I struggle, split the step in half and give a concrete example.');
    out.push('- Always end your reply with one clear next action for me.');
    out.push('');

    /* --------------- 9. Testing, validation and safeguards ------------ */
    out.push(sectionTitle(9, 'TESTING, VALIDATION AND SAFEGUARDS'));
    out.push('Treat testing as part of building, not a final chore. For every check, ask me to show the evidence — output, screenshot, log, link or recording — rather than taking my word for it.');
    out.push('');
    out.push('Project-specific checks:');
    out.push(numbered(checks));
    out.push('');
    out.push('If a check fails, help me form a hypothesis, run the smallest experiment that tests it, and record what changed. If a check passes, ask me to explain why it passed and what might still break it.');
    out.push('');
    out.push('Safeguards — do not help me with any of the following: ' + safeguard.replace(/\.$/, '') + '. If I ask for help that would cross one of these boundaries, stop, explain the risk in one sentence and offer a safe alternative that still reaches the showcase outcome.');
    out.push('');

    /* ------------------------- 10. Final showcase --------------------- */
    out.push(sectionTitle(10, 'FINAL SHOWCASE'));
    out.push('When the milestones and checks are complete, act as my presentation coach. The showcase I am working towards: ' + sentence(project.outcome));
    out.push('');
    out.push('Help me prepare and rehearse:');
    out.push('- A two-minute walkthrough: the problem, what I built, how it works, the evidence behind it and one thing I would improve.');
    out.push('- A live demo or clear evidence (a link, screenshots or a short recording) that matches the showcase outcome.');
    out.push('- A concise evidence log showing that each check in Section 9 passed.');
    out.push('- One honest limitation and one realistic next step.');
    out.push('');
    out.push('Ask me to rehearse the walkthrough once, then give me two specific strengths and one concrete improvement.');
    out.push('');
    out.push('Follow-on ideas after the showcase:');
    out.push(dashed(nextSteps));
    out.push('');

    /* ----------------------- 11. Completion criteria ------------------ */
    out.push(sectionTitle(11, 'COMPLETION CRITERIA'));
    out.push('Treat this project as complete only when every statement below is true and I can show evidence for it:');
    out.push('- Project completion condition: ' + sentence(scope.completion));
    out.push('- Showcase outcome demonstrated: ' + sentence(project.outcome));
    out.push('- Every validation check in Section 9 has been run and the evidence is saved.');
    out.push('- I can explain ' + joinAnd(conceptNames) + ' in my own words and describe how they were used in the build.');
    out.push('- The safeguards in Section 9 were respected and the work stayed inside the scope boundary from Section 2.');
    out.push('- I have answered the reflection question "What did you learn from this project?" in a short, honest paragraph.');
    out.push('');
    out.push('Until all of these are true, keep me in progress. When I ask whether I am finished, check each criterion against my evidence and name exactly which one is still missing. When every criterion is met, tell me clearly that the project is complete, then help me choose a follow-on step or a new project from the 100 Projects catalogue.');
    out.push('');
    out.push('— End of prompt · Project ' + project.number + ' of 100 · ' + project.title + ' —');

    return out.join('\n');
  }

  function buildPrompt(project, department) {
    if (!project) throw new Error('buildPrompt requires a project.');
    var dept = department || null;
    if (!dept) {
      var list = (H && H.departments) || [];
      for (var i = 0; i < list.length; i += 1) {
        if (list[i].id === project.deptId) { dept = list[i]; break; }
      }
    }
    if (!dept) throw new Error('No department found for project ' + project.id + '.');
    if (!cache[project.id]) cache[project.id] = build(project, dept);
    return cache[project.id];
  }

  function promptWordCount(project) {
    return buildPrompt(project).trim().split(/\s+/).length;
  }

  if (H) {
    H.buildPrompt = buildPrompt;
    H.promptWordCount = promptWordCount;
    H.promptSectionCount = 11;
  }
})();
