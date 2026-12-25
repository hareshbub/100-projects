/*
 * The ten departments. Each department contains exactly ten projects,
 * registered in the numbered data files inside js/data/.
 */
(function () {
  'use strict';

  const H = window.HundredProjects;

  H.addDepartment({
    id: 'digital',
    name: 'Digital Technologies',
    short: 'Digital',
    accent: '#C8471D',
    description: 'Build confidence with the web, no-code tools and everyday digital systems that shape how people work, learn and communicate.',
    focus: 'digital confidence, web presence and human-centred no-code tools'
  });
  H.addDepartment({
    id: 'data',
    name: 'Data Science & Intelligence',
    short: 'Data',
    accent: '#1E6B5C',
    description: 'Turn raw numbers into clear decisions using spreadsheets, business intelligence dashboards and practical data storytelling.',
    focus: 'data literacy, visual analysis and evidence-led decisions'
  });
  H.addDepartment({
    id: 'ai',
    name: 'Artificial Intelligence & Machine Learning',
    short: 'AI & ML',
    accent: '#4646B5',
    description: 'Train, evaluate and deploy practical machine-learning models that recognise images, text and sound.',
    focus: 'applied machine learning, model evaluation and responsible AI'
  });
  H.addDepartment({
    id: 'agentic',
    name: 'Agentic AI & Autonomous Systems',
    short: 'Agentic AI',
    accent: '#8B376A',
    description: 'Design AI assistants and automated workflows that plan, use tools and act with sensible human oversight.',
    focus: 'tool-using AI, workflow automation and reliable guardrails'
  });
  H.addDepartment({
    id: 'cloud',
    name: 'Cloud Computing & Infrastructure',
    short: 'Cloud',
    accent: '#1F63A8',
    description: 'Deploy real applications and services using containers, serverless functions, CI/CD pipelines and cloud operations.',
    focus: 'reliable deployment, automation and cloud economics'
  });
  H.addDepartment({
    id: 'cyber',
    name: 'Cybersecurity & Digital Trust',
    short: 'Cybersecurity',
    accent: '#6D5A1F',
    description: 'Audit, protect and defend digital systems while learning the habits that build trust and resilience.',
    focus: 'security auditing, threat awareness and defensive controls'
  });
  H.addDepartment({
    id: 'software',
    name: 'Software & Product Engineering',
    short: 'Software',
    accent: '#B03A48',
    description: 'Take digital products from idea to usable release through prototyping, design systems, APIs and feedback loops.',
    focus: 'product thinking, interface craft and shipping usable software'
  });
  H.addDepartment({
    id: 'robotics',
    name: 'Robotics, IoT & Embedded Systems',
    short: 'Robotics & IoT',
    accent: '#2F7A55',
    description: 'Connect sensors, actuators and microcontrollers to build devices that sense, decide and act in the physical world.',
    focus: 'sensing, embedded control and connected physical devices'
  });
  H.addDepartment({
    id: 'enterprise',
    name: 'Enterprise Technology & Integration',
    short: 'Enterprise Tech',
    accent: '#2C6E8F',
    description: 'Connect business platforms, automate cross-team processes and design dependable systems for organisations.',
    focus: 'business platforms, integration patterns and process automation'
  });
  H.addDepartment({
    id: 'emerging',
    name: 'Emerging Technologies & Research',
    short: 'Emerging Tech',
    accent: '#6A4BB0',
    description: 'Explore frontier ideas such as quantum computing, extended reality, space data, synthetic biology and neuromorphic systems.',
    focus: 'frontier technology experiments and evidence-based research'
  });
})();
