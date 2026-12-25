/* Department 10 — Emerging Technologies & Research */
(function () {
  'use strict';
  window.HundredProjects.addProjects('emerging', [
    {
      id: 'emerging-01',
      title: 'Quantum Circuit Explorer',
      category: 'Quantum Computing',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Build and compare small quantum circuits that create superposition and entanglement, then explain measured results against theoretical predictions.',
      outcome: 'A set of working circuits in IBM Quantum Composer or Qiskit, a results notebook with histograms and a plain-language explainer on qubits and measurement.',
      goal: 'experiment with real quantum circuits and measurement statistics to understand superposition, entanglement and why quantum results are probabilistic',
      challenge: 'interpreting probabilistic measurement outcomes and separating genuine quantum effects from simulator conventions and hardware noise',
      careers: ['Quantum software developer', 'Research assistant', 'Computational physicist'],
      intro: {
        simple: 'You will use IBM’s free quantum tools to build tiny circuits with one or two qubits, run them many times and interpret the patterns of zeros and ones that come back.',
        problem: 'Quantum computing is often described with hype and metaphors, leaving learners unable to connect gates and measurements to actual evidence.',
        beneficiaries: 'Physics and computer science students, curious developers and anyone who wants a grounded first experience before deeper quantum study.',
        create: 'Circuits for X, H, superposition, interference and a Bell state, run on a simulator and optionally a real IBM quantum computer, with histograms and a written comparison.'
      },
      eli5: [
        'A normal computer bit is like a coin lying flat: heads or tails.',
        'A qubit is like a spinning coin before it lands. It can be heads, tails or a mix of both while it spins.',
        'Two spinning coins can become linked, like a pair of dancers who always end facing the same way when the music stops. That link is called entanglement.',
        'You spin the coins, stop them many times and count how often each result appears. The pattern shows whether your circuit worked as expected.'
      ],
      concepts: [
        C('Superposition', 'A qubit state that combines zero and one amplitudes, described by a state vector with probabilities at measurement.', 'It is the basic resource that makes quantum algorithms different from classical bit operations.', 'Quantum random number generators and algorithm primitives rely on superposition.'),
        C('Entanglement', 'A correlation between qubits where joint measurement outcomes cannot be explained by independent states.', 'Entanglement enables protocols such as teleportation, superdense coding and many quantum algorithms.', 'Quantum communication and quantum computing research centre on entanglement as a resource.'),
        C('Measurement statistics', 'Running a circuit many times (shots) to estimate outcome probabilities, subject to sampling noise.', 'A single measurement destroys superposition, so conclusions come from distributions rather than one run.', 'Real quantum experiments and quantum algorithm testing rely on shot-based statistical estimates.')
      ],
      technologies: [
        C('IBM Quantum Composer', 'A visual drag-and-drop editor for building and simulating quantum circuits.', 'It lets you see gates, run circuits and view measurement histograms without installing anything.', 'Quantum computing courses and researchers use circuit composers for quick experiments.'),
        C('Qiskit', 'IBM’s open-source Python library for building, simulating and running quantum circuits.', 'It enables loops, parameter sweeps and reproducible notebooks beyond visual circuits.', 'Quantum developers use Qiskit to prototype circuits and access IBM quantum hardware.'),
        C('IBM Quantum simulators and hardware', 'Cloud-accessible simulators and real quantum processors accessed through IBM Quantum.', 'They let you compare ideal theory with noisy real-device results.', 'Quantum research and education commonly use IBM’s cloud quantum backends.')
      ],
      frameworks: ['IBM Quantum Composer', 'Qiskit', 'Qiskit Aer simulator', 'Q-sphere and Bloch sphere visualisations'],
      tools: ['IBM Quantum free account', 'IBM Quantum Composer', 'Google Colab for Qiskit notebooks', 'Optional real IBM quantum backend with job quota'],
      scope: {
        startingPoint: 'An IBM Quantum account and one working X-gate circuit showing outcome 1 with probability near 100%.',
        boundary: 'Circuits of one to three qubits and roughly ten gates, run on a simulator and optionally a real backend. No quantum error correction, Shor’s or Grover’s full algorithms, variational training or hardware calibration.',
        completion: 'Five circuits produce histograms that match theoretical expectation within stated shot noise, a Bell-state correlation is demonstrated from the joint outcome table, simulator and real-backend results are compared if hardware is used, and the explainer separates what was demonstrated from common quantum hype.'
      },
      stack: {
        recommended: ['IBM Quantum Composer', 'Qiskit in Google Colab', 'Qiskit Aer simulator', 'Q-sphere visualiser'],
        alternatives: ['Microsoft Quantum Katas with Q#', 'PennyLane for quantum machine learning previews'],
        rationale: 'IBM’s tools are free, well documented and let beginners move from visual circuits to Python notebooks and real hardware in one ecosystem.'
      },
      prompt: {
        analogy: 'spinning coins that can stay in a mix of heads and tails, and two coins that always land matching like linked dancers',
        focus: 'Tie every claim to circuit diagrams and measurement histograms. Explain the difference between theoretical expectation, simulator output and noisy hardware results.',
        checks: ['For each circuit, calculate expected outcome probabilities by hand or with statevector simulation and compare with the shot histogram.', 'Run the Bell-state circuit with 1,000 and 4,000 shots and observe whether deviation from 50/50 shrinks.', 'If using real hardware, compare its error rate with the simulator and list at least two plausible noise sources.'],
        safeguard: 'submitting large numbers of jobs to shared quantum backends, using paid cloud quantum services, or presenting quantum speedups as already practical for everyday problems',
        firstQuestion: 'What is your current maths background, so I can pitch state vectors, amplitudes and probabilities at the right level?',
        next: ['Implement Grover’s search for a two-bit database and verify the amplification.', 'Explore Emerging Technologies project 95 for a different model of unconventional computing.']
      }
    },
    {
      id: 'emerging-02',
      title: 'Tamper-Evident Document Notary',
      category: 'Blockchain & Web3',
      difficulty: 'Intermediate',
      duration: '7–9 hrs',
      statement: 'Deploy a small smart contract on a public test network that records document fingerprints and timestamps, and build a page to verify them.',
      outcome: 'A verified testnet contract with at least five notarised documents, a simple notarise-and-verify web page and a privacy and cost explainer.',
      goal: 'use a public blockchain to prove that a document existed unchanged at a point in time without storing the document itself on-chain',
      challenge: 'designing for privacy and simplicity by hashing documents locally and avoiding the temptation to put sensitive content on a public ledger',
      careers: ['Blockchain developer', 'Web3 security analyst', 'Digital trust architect'],
      intro: {
        simple: 'You will create a digital receipt service that stores a fingerprint of a document on a test blockchain, so anyone can later check whether the document has changed.',
        problem: 'People need to prove a contract, certificate or design existed on a certain date, but publishing the actual document would leak private information.',
        beneficiaries: 'Students protecting project submissions, freelancers timestamping work and organisations verifying certificates or agreements.',
        create: 'A Solidity contract storing document hashes and timestamps, a thirdweb or simple HTML front end, five notarised sample files and a guide explaining that only hashes go on-chain.'
      },
      eli5: [
        'A fingerprint of a document is a special code made from all its letters. If even one letter changes, the code changes completely.',
        'You put only the code and the date in a public notebook that nobody can secretly erase. You never put the actual document there.',
        'Later, someone makes a fingerprint of their copy and checks the notebook. If the codes match, the copy is the same one you stamped.',
        'You practise with pretend certificates on a practice blockchain, so it costs no real money.'
      ],
      concepts: [
        C('Cryptographic hashing', 'A deterministic one-way function like SHA-256 that maps any file to a fixed-size fingerprint.', 'Hashing lets you prove integrity without revealing document contents.', 'File verification, software supply chains and digital evidence use SHA-256 hashes.'),
        C('Smart contracts', 'Programs deployed to a blockchain that execute stored logic and state changes deterministically.', 'A tiny contract can record who notarised which hash and when, with an auditable event log.', 'Token platforms, supply-chain trackers and DAOs run on smart contracts.'),
        C('Public test networks', 'Blockchain networks using valueless test tokens for development and learning.', 'They provide realistic deployment and verification experience without financial risk.', 'Developers deploy and test contracts on Sepolia, Polygon Amoy and similar testnets before mainnet.')
      ],
      technologies: [
        C('Solidity', 'The main programming language for smart contracts on Ethereum-compatible networks.', 'A short contract with a mapping of hashes to timestamps and an event is enough for notarisation.', 'Most Ethereum and Polygon smart contracts are written in Solidity.'),
        C('thirdweb or Remix + ethers.js', 'Tools for writing, deploying and calling contracts from a web page.', 'They handle wallet connection and contract calls so the front end stays small.', 'Web3 developers use Remix and thirdweb to deploy prototypes quickly.'),
        C('Polygon Amoy testnet and Pinata IPFS (optional)', 'A test blockchain and optional decentralised file storage for public sample documents.', 'They provide a safe environment for real transactions and optional public file references.', 'Testnets like Amoy are standard practice grounds for Ethereum-compatible development.')
      ],
      frameworks: ['Solidity', 'Polygon Amoy or Ethereum Sepolia testnet', 'thirdweb or Remix', 'ethers.js', 'SHA-256 in the browser'],
      tools: ['MetaMask or another testnet wallet', 'Test tokens from a public faucet', 'Remix IDE or thirdweb account', 'Five harmless sample PDFs', 'Browser or small static hosting for the verification page'],
      scope: {
        startingPoint: 'A test wallet with testnet tokens and a simple Solidity contract skeleton for storing bytes32 hashes with timestamps.',
        boundary: 'One contract storing hashes, optional titles and timestamps, five test documents up to a few pages and one verify page. No real documents, mainnet deployment, real money, NFTs, token economics or on-chain file storage.',
        completion: 'The contract is verified on the testnet explorer, all five hashes are stored with correct timestamps and transaction hashes, the verify page confirms an unchanged file and rejects a one-character edit, and the explainer clearly states what the system does and does not prove.'
      },
      stack: {
        recommended: ['Solidity + Remix or thirdweb', 'Polygon Amoy testnet', 'Browser SHA-256 via Web Crypto API', 'MetaMask test wallet'],
        alternatives: ['Ethereum Sepolia with Hardhat and ethers.js', 'OpenTimestamps as a non-blockchain comparison for timestamping'],
        rationale: 'Storing only hashes keeps the contract tiny and private, and a testnet gives real transaction evidence with zero financial risk.'
      },
      prompt: {
        analogy: 'stamping only a document’s fingerprint and date in a public notebook that cannot be erased, never the document itself',
        focus: 'Privacy and honesty: hash locally, never upload private files or personal data, use testnets only, and explain that timestamping proves existence, not authorship or truth.',
        checks: ['Run the same file through the browser hashing tool twice and confirm identical SHA-256 values.', 'Notarise a sample file, verify it from a second browser profile and confirm the stored timestamp matches the transaction.', 'Change one character in a file and confirm the verify page rejects it with a clear mismatch message.'],
        safeguard: 'deploying to mainnet, using real money or valuable documents, uploading personal or confidential files to IPFS or any public store, or sharing wallet seed phrases',
        firstQuestion: 'Which document types do you want to practise with, and have you set up a test wallet on a testnet before?',
        next: ['Add multi-file batch notarisation and a shareable verification link.', 'Explore Cybersecurity project 59 for encryption and key-management practices that complement hashing.']
      }
    },
    {
      id: 'emerging-03',
      title: 'Augmented Reality Campus Poster',
      category: 'Extended Reality',
      difficulty: 'Beginner',
      duration: '5–7 hrs',
      statement: 'Turn a printed poster into an augmented reality experience that reveals 3D models, animation and an information panel when scanned with a phone.',
      outcome: 'A printed trigger poster with a working WebAR or Zappar experience, a QR fallback and a five-phone compatibility test report.',
      goal: 'create an accessible marker-based AR experience that adds useful 3D context to a physical poster and works reliably on ordinary phones',
      challenge: 'designing for real lighting, camera shake and varying phone hardware while keeping the 3D content small, purposeful and easy to load',
      careers: ['AR designer', 'Immersive media producer', 'UX designer for spatial interfaces'],
      intro: {
        simple: 'You will design a poster for a place, object or topic, then add a digital layer that appears in 3D when someone points their phone camera at the poster.',
        problem: 'Printed posters are static and crowded with text, while AR demos often fail on real phones or require installing an app.',
        beneficiaries: 'Prospective students on campus tours, museum visitors, event attendees and designers exploring spatial storytelling.',
        create: 'A poster trigger image, a Zappar or Adobe Aero scene with a 3D model, animation and info panel, a QR code to launch the experience and a compatibility test log.'
      },
      eli5: [
        'A poster normally stays flat, like a picture in a book.',
        'With augmented reality, your phone camera sees a special pattern on the poster and puts a 3D object on top of it, like a hologram floating in front of you.',
        'When you move the phone around, the object stays attached to the poster, as if it were really standing there.',
        'You print the poster, scan it with several phones and check that the floating object appears clearly and quickly.'
      ],
      concepts: [
        C('Marker-based tracking', 'Computer vision techniques that locate a known image or code in a camera feed and anchor content to it.', 'Robust tracking keeps digital objects stable on the physical poster as the user moves around.', 'AR packaging, museum guides and interactive print campaigns use image-marker tracking.'),
        C('WebAR', 'Augmented reality delivered in a mobile browser through a link or QR code without an app install.', 'It removes the biggest adoption barrier and works on many phones with a single shareable link.', 'Retailers and event organisers increasingly use WebAR for try-ons and interactive print.'),
        C('3D content optimisation', 'Reducing model polygon counts, texture sizes and animation complexity for smooth mobile rendering.', 'Heavy 3D assets cause slow loading, heat and dropped frames on mid-range phones.', 'Immersive developers optimise assets for mobile AR, VR and games.')
      ],
      technologies: [
        C('Zappar or Adobe Aero', 'Tools for building marker-based AR experiences with 3D models, animations and info panels.', 'They handle tracking and publishing with no-code or low-code workflows and browser playback options.', 'Brands and educators use Zappar and Aero for AR posters, packaging and museum guides.'),
        C('WebAR hosting and QR codes', 'A hosted link to the experience opened after scanning a QR code.', 'It gives users a frictionless entry point and a fallback if AR is unsupported.', 'AR campaigns on posters and product packaging commonly pair an image trigger with a QR launch link.'),
        C('Blender or free 3D model libraries', 'Tools and openly licensed sources for lightweight 3D assets.', 'They provide models you can optimise and import into the AR scene.', 'AR and game designers source or create 3D assets with Blender.')
      ],
      frameworks: ['Zappar (ZapWorks) or Adobe Aero', 'WebAR', '8th Wall (alternative)', 'QR code linking'],
      tools: ['Design tool such as Canva or Figma for the poster', 'Zappar or Adobe Aero account', 'Free openly licensed 3D model or simple modelled object', 'Printer', 'At least three test phones (Android and iPhone)'],
      scope: {
        startingPoint: 'A one-page poster design with a clear title, a strong contrasting trigger image or code and a defined AR moment.',
        boundary: 'One poster, one AR scene with a single 3D model, one short animation or interaction and one info panel. No custom marker-tracking code, app-store build, face filters, multiplayer or large architectural models.',
        completion: 'Scanning the poster launches the AR experience within a few taps on at least three phones, the model remains anchored for ten seconds of gentle movement, the QR link opens a working fallback page, and the test log records load time, lighting issues and browser compatibility.'
      },
      stack: {
        recommended: ['Adobe Aero or Zappar', 'Canva or Figma poster', 'Browser-based QR scan launch', 'Openly licensed low-poly 3D model'],
        alternatives: ['8th Wall with a free trial for WebAR', 'Meta Spark is retired for new AR effects, so avoid it for new projects'],
        rationale: 'Aero and Zappar offer gentle learning curves and browser playback, letting the project focus on spatial design, asset weight and real-device testing.'
      },
      prompt: {
        analogy: 'a flat poster that comes alive like a pop-up book when your phone camera looks at a special picture on it',
        focus: 'Design for real phones in real rooms. Keep the 3D asset under a few megabytes, test outside the editor and always provide a non-AR fallback.',
        checks: ['Scan the printed poster on at least three phones, timing from QR scan to visible 3D object.', 'Move the phone slowly side to side and confirm the model stays anchored without drifting more than expected.', 'Test in bright light and shade, and confirm the fallback link and information panel show the same key facts as the experience.'],
        safeguard: 'using copyrighted 3D models or artwork, scanning in private spaces where bystanders are filmed without consent, or publishing the experience under someone else’s brand',
        firstQuestion: 'What place, object or idea will the poster present, and which 3D moment would make someone understand it better than a flat image?',
        next: ['Add a second trigger and a simple tap interaction that opens a richer detail panel.', 'Explore Emerging Technologies project 97 to pair physical spaces with live digital twins.']
      }
    },
    {
      id: 'emerging-04',
      title: 'Generative Music Prototyping Studio',
      category: 'Generative Media',
      difficulty: 'Beginner',
      duration: '4–6 hrs',
      statement: 'Use a generative music platform to produce and critically compare three short instrumental cues, documenting prompts, iterations and ethical boundaries.',
      outcome: 'Three finished instrumental cues with a prompt and iteration log, a reflection on authorship and a short responsible-use brief.',
      goal: 'explore AI music generation as a design material and evaluate outputs critically rather than treating generated audio as automatically finished work',
      challenge: 'writing musical direction that is specific and original while judging outputs honestly for coherence, repetition and suitability',
      careers: ['Creative technologist', 'Sound designer', 'Generative media researcher'],
      intro: {
        simple: 'You will use an AI music tool to generate short instrumental pieces for three different moods, choose the best versions and explain what you changed and why.',
        problem: 'Generative audio tools make polished music easy to create, but users rarely evaluate quality or consider copyright, consent and artist impact.',
        beneficiaries: 'Student filmmakers, game jammers, content creators and anyone exploring how generative AI changes creative practice.',
        create: 'Three 30–60 second instrumental cues, a prompt and selection log for each, and a one-page brief on responsible use and disclosure.'
      },
      eli5: [
        'Imagine telling a robot musician: make a calm tune for a rainy afternoon, about one minute long, with soft piano and no singing.',
        'The robot plays a few versions. You listen carefully and pick the one that feels right.',
        'If it is almost right, you give clearer instructions: slower, fewer drums, warmer sounds.',
        'You do not pretend you played every note yourself. You write down what you asked for, what the robot made and what you changed.'
      ],
      concepts: [
        C('Prompt direction for music', 'Describing genre, mood, tempo, instrumentation, structure and exclusions clearly enough to shape an output.', 'Vague prompts produce generic results; specific direction lets you compare iterations meaningfully.', 'Sound designers and creative technologists write detailed briefs when working with generative tools.'),
        C('Critical listening', 'Evaluating structure, coherence, repetition, dynamics and fitness for a purpose rather than novelty.', 'Generated audio can sound impressive for ten seconds yet loop awkwardly or lack a clear ending.', 'Audio editors and music supervisors critically review tracks for sync, games and podcasts.'),
        C('Authorship and disclosure', 'Understanding who contributed what when AI tools are used and being transparent with audiences.', 'Trust and professional reputation depend on honest disclosure and respect for artists’ rights.', 'Publishers and creative platforms increasingly require disclosure of AI-generated or AI-assisted content.')
      ],
      technologies: [
        C('Suno or Udio', 'Web-based generative music services that create songs or instrumental tracks from text prompts.', 'They make it possible to iterate on musical ideas quickly without instrumental skill.', 'Creators use generative music platforms for demos, background cues and experimentation.'),
        C('Audacity or CapCut', 'Free audio editors for trimming, fading and normalising generated tracks.', 'They turn raw generations into clean 30–60 second cues with defined starts and endings.', 'Podcasters and video editors routinely use Audacity or CapCut for simple audio finishing.'),
        C('Google Docs or Notion', 'A structured log for prompts, versions, listening notes and final selections.', 'It documents the creative process and supports honest reflection on what was generated versus edited.', 'Creative teams keep iteration logs when working with generative tools.')
      ],
      frameworks: ['Suno or Udio free tier', 'Audacity', 'Critical listening rubric', 'Responsible AI disclosure principles'],
      tools: ['Suno or Udio free account', 'Audacity', 'Headphones or speakers', 'A short video or scene that could use one cue', 'Google Docs for the prompt and ethics log'],
      scope: {
        startingPoint: 'Three clearly described moods or scenes, each with a target duration of 30–60 seconds and a statement of where the cue would be used.',
        boundary: 'Three instrumental cues only, up to about ten generations per cue, light editing and a written ethics brief. No voice cloning, imitation of named living artists, commercial release, monetisation or training a custom music model.',
        completion: 'Three cues export cleanly at consistent loudness with intended lengths, each has at least two documented prompt iterations and a reason for the final selection, the cues are clearly labelled AI-generated, and the brief states at least four ethical or copyright considerations with practical rules for your own use.'
      },
      stack: {
        recommended: ['Suno or Udio free tier', 'Audacity for trimming and loudness', 'Google Docs iteration log'],
        alternatives: ['Stable Audio for instrumental textures', 'Magenta Studio or Sonic Pi for rule-based generative music without hosted AI'],
        rationale: 'Free tiers of hosted generators make the exploration accessible, while Audacity gives enough finishing control to judge final usability honestly.'
      },
      prompt: {
        analogy: 'giving a robot musician clear directions about mood, speed and instruments, then listening closely and choosing the best take',
        focus: 'Do not imitate named artists or clone voices. Keep an honest prompt log, evaluate outputs critically and label AI-generated audio clearly.',
        checks: ['Export each final cue and confirm duration, loudness and that it starts and ends cleanly without abrupt cut-offs.', 'Compare at least two iterations per cue using the listening rubric and record what improved or got worse.', 'Listen to all three cues on phone speakers and headphones and note any mix problems that affect usability.'],
        safeguard: 'uploading copyrighted recordings or voice samples, generating music in the style of a named living artist, or presenting AI-generated tracks as fully human-made',
        firstQuestion: 'What three scenes or moods should the cues serve, and have you used a generative music tool before?',
        next: ['Create a 15-second cut-down for a social video and compare editing effort with the full cue.', 'Explore Artificial Intelligence project 28 to investigate audio classification as a contrasting audio AI task.']
      }
    },
    {
      id: 'emerging-05',
      title: 'Neuromorphic Spiking Neuron Lab',
      category: 'Neuromorphic Computing',
      difficulty: 'Advanced',
      duration: '7–9 hrs',
      statement: 'Simulate a leaky integrate-and-fire neuron in Brian2, explore how input current changes spike timing and explain how spiking differs from ordinary neural networks.',
      outcome: 'A reproducible notebook with LIF simulations, spike raster and voltage plots, a parameter sweep and a research-style explainer on neuromorphic computing.',
      goal: 'build a hands-on simulation of spiking neurons to understand event-driven computation and separate real neuromorphic ideas from marketing claims',
      challenge: 'connecting differential-equation parameters to observable spiking behaviour and interpreting the model’s simplifications honestly',
      careers: ['Computational neuroscientist', 'Neuromorphic hardware researcher', 'Machine learning researcher'],
      intro: {
        simple: 'You will model a simplified neuron that accumulates input and fires a spike when it crosses a threshold, then watch how changing inputs and leakiness changes the spikes.',
        problem: 'Neuromorphic computing is often described only through slogans about brain-like chips, without showing what spiking models actually compute.',
        beneficiaries: 'Students interested in brain-inspired computing, hardware researchers and machine-learning learners wanting a different computational model.',
        create: 'A Brian2 notebook implementing a leaky integrate-and-fire neuron, plots of membrane voltage and spike times, a sweep over input current and a written analysis.'
      },
      eli5: [
        'Imagine a bathtub with a small hole in the bottom. A tap drips water in, and the hole lets water leak out.',
        'When the water reaches the top, the tub tips over, empties and sends one signal: a spike.',
        'If the tap drips faster, the tub fills and tips more often. If the tap drips slowly, the water leaks out before it ever reaches the top.',
        'A spiking neuron works like that. It only sends a message when enough input builds up to cross a threshold.'
      ],
      concepts: [
        C('Leaky integrate-and-fire model', 'A simple neuron model that integrates input over time, leaks charge and emits a spike at a threshold before resetting.', 'It is the simplest model that captures temporal integration and spike timing without complex biology.', 'Computational neuroscience and neuromorphic engineering use LIF models as building blocks.'),
        C('Temporal coding', 'Representing information in the timing and rate of spikes rather than continuous activation values.', 'Spiking systems can process sparse events efficiently and respond to timing patterns that rate-only models miss.', 'Event cameras and some neuromorphic processors exploit spike timing for fast, low-power sensing.'),
        C('Sparse event-driven computation', 'Processing only when and where spikes occur instead of updating every unit on every clock tick.', 'It is the central efficiency motivation behind neuromorphic hardware for edge sensing.', 'Event-based vision sensors and spiking research chips are designed around sparse event processing.')
      ],
      technologies: [
        C('Brian2', 'A Python simulator for spiking neural networks described with simple equations.', 'It lets you build LIF models in a few lines without custom numerical solvers and plots.', 'Neuroscience labs and neuromorphic researchers use Brian2 for spiking simulations.'),
        C('Google Colab', 'A hosted Python notebook for running simulations and sharing reproducible results.', 'It keeps code, equations, plots and interpretation together in one link.', 'Research prototypes and courses use Colab to share reproducible computational experiments.'),
        C('Matplotlib', 'A plotting library for voltage traces, spike rasters and firing-rate curves.', 'Visual evidence is essential for interpreting how parameters change spiking behaviour.', 'Scientific papers and engineering reports routinely use Matplotlib.')
      ],
      frameworks: ['Brian2', 'Google Colab', 'Matplotlib', 'NumPy', 'LIF neuron equations'],
      tools: ['Google Colab', 'Brian2 and Brian2CUDA not required', 'Matplotlib and NumPy', 'A short research brief or paper excerpt on LIF neurons'],
      scope: {
        startingPoint: 'A Colab notebook with a single LIF neuron driven by constant input current and a first voltage trace.',
        boundary: 'One to three LIF neurons, constant and step current inputs, a sweep over input current and leak rate, and plots. No full-scale MNIST classification, hardware deployment, STDP learning or multi-compartment biological models.',
        completion: 'Simulation equations are written out and matched to code, firing rate increases monotonically over a sensible range of input currents, a threshold sweep produces a clear f-I curve, simulation time steps are checked for numerical stability, and the explainer gives two realistic strengths, two limitations and one open research question.'
      },
      stack: {
        recommended: ['Brian2', 'Google Colab', 'Matplotlib'],
        alternatives: ['NEST simulator for larger spiking networks', 'A hand-written Euler LIF simulation in NumPy for deeper understanding'],
        rationale: 'Brian2 lets equations appear almost directly in code, so you can focus on dynamics and parameter meaning rather than numerical implementation.'
      },
      prompt: {
        analogy: 'a leaking bathtub that tips over and sends a signal only when enough water builds up to reach the top',
        focus: 'Ground every claim in equations and plots. Do not call a toy LIF simulation a brain or claim neuromorphic superiority; compare honestly with conventional models.',
        checks: ['Halve the simulation time step and confirm spike counts and f-I curve change by less than five percent.', 'Sweep input current from zero upward and verify firing rate is zero below threshold and rises smoothly above it.', 'Replace constant input with a step and confirm spike latency and adaptation match your written explanation.'],
        safeguard: 'claiming medical or neuroscientific conclusions from a toy model, or presenting simulated results as measured hardware performance',
        firstQuestion: 'How comfortable are you with differential equations and Python, so I can decide how gradually to introduce the LIF equations?',
        next: ['Add a second neuron with an excitatory synapse and explore spike-triggered integration.', 'Explore Artificial Intelligence project 04 to compare spiking dynamics with a standard artificial neural network.']
      }
    },
    {
      id: 'emerging-06',
      title: 'EEG Attention Signal Playground',
      category: 'Neurotechnology',
      difficulty: 'Advanced',
      duration: '7–9 hrs',
      statement: 'Analyse a public EEG dataset to explore alpha-band power changes during eyes-open and eyes-closed conditions, and communicate the findings cautiously.',
      outcome: 'A reproducible notebook with EEG preprocessing, band-power features, a simple condition comparison and an ethics and limitations brief.',
      goal: 'explore non-invasive brain-signal data responsibly and understand how preprocessing and feature choices shape neurotechnology results',
      challenge: 'cleaning noisy EEG recordings and avoiding overclaiming mental states from band-power differences',
      careers: ['Neural data analyst', 'Neurotechnology researcher', 'Biomedical signal processing engineer'],
      intro: {
        simple: 'You will use an open EEG dataset recorded from people with their eyes open and closed, measure alpha-wave power and see whether the expected pattern appears.',
        problem: 'Consumer neurotech marketing often claims to read attention or focus, while real EEG analysis requires careful filtering, artefact handling and modest conclusions.',
        beneficiaries: 'Students interested in brain-computer interfaces, biomedical engineering and evidence-based neurotechnology.',
        create: 'An MNE-Python notebook loading a public EEG dataset, filtering and segmenting the signal, comparing alpha power, plotting spectra and topographic maps, and writing a cautious interpretation.'
      },
      eli5: [
        'Your brain makes tiny electrical waves all the time. Small stickers on your head can listen to them, like a microphone listening to music.',
        'When you close your eyes and relax, a certain rhythm called alpha gets stronger, especially at the back of your head.',
        'The recordings are messy, with blinks and muscle twitches mixed in. So you clean the sound first, like removing clicks from a recording.',
        'Then you compare eyes open and eyes closed. You say what you found, what could confuse it and what you cannot know, like whether someone is concentrating.'
      ],
      concepts: [
        C('EEG frequency bands', 'Rhythmic components of brain signals, including delta, theta, alpha, beta and gamma ranges.', 'Many analyses summarise EEG as power in frequency bands associated with different states, with alpha strongly linked to relaxed wakefulness with eyes closed.', 'Clinical EEG and brain-computer interface research routinely analyse band power.'),
        C('Signal preprocessing artefacts', 'Filtering, re-referencing, epoching and detecting blink, muscle and line-noise contamination.', 'Raw EEG is dominated by non-brain signals; preprocessing choices can create or hide apparent effects.', 'Neuroimaging labs follow documented preprocessing pipelines before statistical analysis.'),
        C('Neuroethics and uncertainty', 'Being transparent about what brain data can and cannot reveal and protecting mental privacy.', 'EEG signals are sensitive and easy to misinterpret; responsible communication avoids reducing people to attention scores.', 'Neuroethics frameworks guide consumer neurotech, research consent and mental-privacy policy.')
      ],
      technologies: [
        C('MNE-Python', 'An open-source Python library for processing and visualising EEG, MEG and related data.', 'It provides standard filtering, epoching, spectral analysis and topographic plotting with well-documented methods.', 'Neuroscience and BCI researchers use MNE-Python as a core analysis toolkit.'),
        C('Public EEG datasets', 'Openly licensed brain-signal datasets such as EEG Eye State or resting-state datasets from OpenNeuro.', 'They allow reproducible analysis without collecting sensitive data from participants.', 'Research groups share de-identified datasets on OpenNeuro and similar repositories.'),
        C('Google Colab and Matplotlib', 'Hosted notebooks and plotting tools for reproducible analysis and communication.', 'They keep preprocessing steps, spectra and interpretation in one shareable document.', 'Neurotech courses and research prototypes frequently use Colab for analysis sharing.')
      ],
      frameworks: ['MNE-Python', 'SciPy', 'scikit-learn (optional classifier)', 'Google Colab', 'OpenNeuro or UCI EEG datasets'],
      tools: ['Google Colab', 'MNE-Python', 'A public eyes-open/eyes-closed EEG dataset with a clear licence', 'Matplotlib', 'A short neuroethics reading'],
      scope: {
        startingPoint: 'A public EEG dataset with labelled eyes-open and eyes-closed segments and at least one participant, loaded and inspected in MNE.',
        boundary: 'One dataset, standard preprocessing, alpha-band comparison and optional simple classifier. No medical diagnosis, live BCI, acquisition from human participants or claims about attention or personality.',
        completion: 'The notebook runs from a clean runtime and documents every preprocessing parameter, channel-level and topographic results are shown, group or condition differences are reported with effect sizes and caveats, and the brief gives three limitations and two ethical constraints.'
      },
      stack: {
        recommended: ['MNE-Python', 'A public resting-state EEG dataset', 'Google Colab', 'Matplotlib'],
        alternatives: ['EEGLAB in MATLAB or Octave', 'Braindecode for deep-learning EEG experiments'],
        rationale: 'MNE-Python is free, heavily documented and exposes preprocessing and spectral steps clearly, which keeps the focus on evidence and interpretation.'
      },
      prompt: {
        analogy: 'cleaning clicks and rustles out of a recording of brain waves, then fairly comparing eyes open with eyes closed without claiming to read thoughts',
        focus: 'Evidence first, humility always. Use only de-identified public data, never give medical or attention-score claims, and show how preprocessing choices affect results.',
        checks: ['Record a baseline alpha comparison, then change one preprocessing choice such as high-pass cut-off or epoch length and compare results.', 'Inspect five epochs for blink or muscle artefacts and document how they were rejected or corrected.', 'Verify every plot and reported value can be regenerated from a fresh Colab runtime without manual edits.'],
        safeguard: 'collecting EEG from people outside an approved protocol, uploading identifiable health data, or making medical, hiring or education decisions from the analysis',
        firstQuestion: 'Which public EEG dataset will you use, and are you more interested in careful signal analysis or in testing a small classifier?',
        next: ['Try a simple time-resolved classifier and evaluate it with participant-wise cross-validation.', 'Explore Artificial Intelligence project 10 to see how model limitations are documented in a model card.']
      }
    },
    {
      id: 'emerging-07',
      title: 'Digital Twin of a Study Room',
      category: 'Digital Twins',
      difficulty: 'Intermediate',
      duration: '7–9 hrs',
      statement: 'Build a live digital twin of a study room using simulated temperature, CO₂ and occupancy sensors, synchronised state and automated comfort rules.',
      outcome: 'A Home Assistant twin with three virtual sensors and a room dashboard, change-triggered rules, scenario tests and a mapping document.',
      goal: 'create a digital twin that mirrors a physical room’s conditions in software so scenarios can be tested before changing the real space',
      challenge: 'defining the right level of abstraction so the twin is useful and stays in sync without becoming a giant simulation project',
      careers: ['Digital twin engineer', 'Smart building analyst', 'IoT solutions architect'],
      intro: {
        simple: 'You will represent a study room as live data in Home Assistant: virtual sensors simulate temperature, CO₂ and whether someone is present, and the dashboard reacts as if it were the real room.',
        problem: 'Testing ventilation or heating changes in a real room is slow and uncomfortable; a digital twin lets you explore scenarios and rules safely first.',
        beneficiaries: 'Smart building learners, facilities teams, students designing study spaces and IoT developers.',
        create: 'A room model document, three to five virtual sensor helpers, simulation inputs, a dashboard and two automation rules that respond to twin state.'
      },
      eli5: [
        'A digital twin is a computer copy of a real thing, like a weather app for your classroom.',
        'In your room, three pretend sensors tell the twin how warm it is, how stuffy the air is and whether someone is sitting inside.',
        'When the pretend CO₂ gets too high and someone is present, the twin dashboard warns you to open a window.',
        'You test what happens with one person, five people and an empty room, and you write down how each pretend sensor maps to a real sensor you would use later.'
      ],
      concepts: [
        C('Digital twin model', 'A virtual representation of a physical asset, its sensors, state and behaviour, kept synchronised with data.', 'It enables monitoring, scenario testing and prediction without experimenting on the real asset.', 'Manufacturers and building operators use digital twins for factories, HVAC systems and city infrastructure.'),
        C('State synchronisation', 'Keeping the twin’s displayed state aligned with incoming sensor updates and timestamps.', 'A twin showing stale values can lead to wrong decisions, so freshness and last-updated times matter.', 'Industrial dashboards show sensor quality and freshness alongside values for this reason.'),
        C('Scenario simulation', 'Feeding realistic synthetic inputs into the twin to compare rules or outcomes before deployment.', 'It reveals threshold problems, such as alerts firing every minute, without disturbing real occupants.', 'Building and robotics teams run what-if simulations to tune controls and energy strategies.')
      ],
      technologies: [
        C('Home Assistant', 'An open-source smart home platform with helpers, dashboards and automations.', 'It supplies virtual sensors, state history and rule engine out of the box for the twin.', 'Home Assistant is widely used for smart homes and building IoT prototypes.'),
        C('Input number, input boolean and template helpers', 'Virtual entities in Home Assistant that simulate sensor values and occupancy state.', 'They let the twin run entirely in software and later be replaced by real devices with minimal rule changes.', 'Simulation helpers are commonly used to develop automations before hardware arrives.'),
        C('ApexCharts card or Node-RED dashboard', 'Visualisation tools for trend charts and room status on the twin dashboard.', 'They show simulated conditions over time and make scenario outcomes easy to compare.', 'Smart home dashboards often use custom chart cards to visualise sensor history.')
      ],
      frameworks: ['Home Assistant', 'Virtual helpers and templates', 'ApexCharts or history explorer', 'Automation rules', 'Scenario test sheet'],
      tools: ['Home Assistant OS, container or demo instance', 'Three virtual sensors (temperature, CO₂, occupancy)', 'Input sliders or Node-RED to drive simulated values', 'Google Docs for room mapping', 'Google Sheets for scenario tests'],
      scope: {
        startingPoint: 'A running Home Assistant instance and a one-page description of a real or imagined study room, its users and what makes it uncomfortable.',
        boundary: 'One room, three to five virtual sensors, sliders or scripts to drive scenarios, two automation rules and a dashboard. No real HVAC or window actuators, 3D modelling, computational fluid dynamics or personal occupant data.',
        completion: 'The dashboard shows live twin state and last-updated times, five scripted scenarios produce the expected warning or normal state, CO₂ alert cooldown prevents repeat spam, and the mapping document links every virtual sensor to a plausible real device and notes twin limitations.'
      },
      stack: {
        recommended: ['Home Assistant', 'Template and input helpers for virtual sensors', 'History Explorer or ApexCharts card', 'Node-RED or input sliders for scenario drivers'],
        alternatives: ['Azure Digital Twins free trial with simulated devices', 'Node-RED + InfluxDB + Grafana self-hosted twin'],
        rationale: 'Home Assistant makes virtual state, history and rule logic immediately visible and keeps the twin entirely local and safe to experiment with.'
      },
      prompt: {
        analogy: 'a live computer copy of your study room with pretend sensors, so you can test what happens when the room gets stuffy before trying it for real',
        focus: 'Keep the twin honest: label simulated values clearly, include timestamps and quality, and document assumptions rather than claiming physical accuracy.',
        checks: ['Set CO₂ above the threshold with occupancy on and confirm exactly one warning after the cooldown; repeat to ensure it does not spam.', 'Clear occupancy and confirm the alert closure or status change behaves as designed.', 'Run all five scenarios from a reset state and verify dashboard values, history graphs and automation logs match the scenario sheet.'],
        safeguard: 'connecting real heaters, windows or ventilation controls, placing simulated data into real safety reports, or collecting occupancy data about real people without consent',
        firstQuestion: 'What room will you model, and which two comfort problems should the twin help you understand?',
        next: ['Replace one virtual sensor with a real ESP32 sensor and compare live readings with simulated behaviour.', 'Explore Robotics & IoT project 02 to build the real sensor node for the twin.']
      }
    },
    {
      id: 'emerging-08',
      title: 'Space Data Explorer',
      category: 'Space Data & Research',
      difficulty: 'Intermediate',
      duration: '5–7 hrs',
      statement: 'Build a small dashboard that pulls live or recent NASA open data about near-Earth objects and presents size, speed and close-approach risk context clearly.',
      outcome: 'A working Streamlit app using NASA open APIs, with date filters, charts, clear units, API-key handling and an honest explanation of what the data does and does not mean.',
      goal: 'turn public space-agency data into an accurate, understandable explorer and practise working with real APIs, units and scientific caveats',
      challenge: 'presenting asteroid size and distance without causing unnecessary alarm, and handling API rate limits and missing values gracefully',
      careers: ['Space data analyst', 'Science communicator', 'Python application developer'],
      intro: {
        simple: 'You will connect to NASA’s public near-Earth object API, retrieve asteroids passing near Earth in a chosen date range and build an interactive app to explore them.',
        problem: 'Space data is public but technical, and sensational headlines often confuse small nearby objects with dangerous ones.',
        beneficiaries: 'Space enthusiasts, science teachers, students learning APIs and anyone who wants calm, accurate context about close approaches.',
        create: 'A Streamlit app with date selection, summary metrics, size-versus-distance scatter chart, sortable table, caching and a short context panel explaining units and uncertainty.'
      },
      eli5: [
        'Space is full of rocks called asteroids. Some pass near Earth, much farther away than the Moon.',
        'NASA keeps a public notebook of these visitors with their size, speed and distance.',
        'You build a webpage that asks NASA for the rocks in a date range and draws them on a chart. A dot’s size can show how big the rock is, and its position shows how far away it passes.',
        'You make sure people understand that close in space still means very far away, and that small rocks usually burn up harmlessly.'
      ],
      concepts: [
        C('Open science APIs', 'Public endpoints such as NASA’s NeoWs that provide structured scientific data with usage limits and key requirements.', 'They let your app work with real observations instead of a static sample.', 'Researchers, educators and app developers use NASA, ESA and NOAA open APIs.'),
        C('Astronomical units and scale', 'Distance and size measures such as kilometres, lunar distances and astronomical units.', 'Clear units prevent scary-sounding but meaningless comparisons between asteroid distance and city streets.', 'Science communication and mission planning rely on consistent, explicit units.'),
        C('Rate limiting and caching', 'Respecting API quotas while reusing recent responses to keep apps responsive.', 'Open APIs limit requests, and caching makes repeated interactions fast and reliable.', 'Data apps commonly use cached API responses and demos keys with careful rate budgeting.')
      ],
      technologies: [
        C('NASA Open APIs (NeoWs)', 'NASA’s public near-Earth object web service with a free API key and demo key limits.', 'It provides real asteroid approach data that is easy to query and richly structured.', 'NASA’s API portal powers many educational apps and data visualisations.'),
        C('Python requests and pandas', 'Libraries for calling APIs and shaping JSON responses into analysis tables.', 'They handle nested JSON, type conversion and filtering with a few readable lines.', 'Data scientists use requests and pandas for API-based data collection.'),
        C('Streamlit', 'A Python framework for building interactive data apps in the browser.', 'It turns your analysis into a shareable app with date pickers, charts and tables without front-end code.', 'Data teams often build prototypes and dashboards with Streamlit.')
      ],
      frameworks: ['NASA Open APIs (NeoWs)', 'Python', 'pandas', 'Streamlit', 'Plotly or Altair'],
      tools: ['NASA API key (free signup) or demo key for limited testing', 'Google Colab or local Python', 'Streamlit Community Cloud or local run', 'Streamlit secrets for the API key'],
      scope: {
        startingPoint: 'A NASA API key or demo key and one successful API call returning near-Earth objects for a seven-day window.',
        boundary: 'One app, date range up to 30 days, standard NeoWs data only, two charts, a table and a context panel. No impact prediction, orbital simulation, real-time alerts or claims of danger.',
        completion: 'The app handles a valid seven-day range and an empty or invalid range gracefully, values use explicit units and lunar-distance context, API key is not committed to code, cached requests avoid repeat calls, and the context panel explains three limitations of the data.'
      },
      stack: {
        recommended: ['NASA NeoWs API', 'Streamlit', 'pandas + Plotly', 'Streamlit Community Cloud'],
        alternatives: ['Gradio with Plotly', 'Google Sheets + Apps Script + Looker Studio for a low-code version'],
        rationale: 'Streamlit keeps the whole project in readable Python, while NeoWs supplies real scientific data with clear fields for size, speed and miss distance.'
      },
      prompt: {
        analogy: 'a calm tour guide for a NASA notebook of space rocks passing by, showing their size and distance with honest labels instead of scary headlines',
        focus: 'Accuracy and calm communication: always state units and context, never imply imminent danger, and protect API keys while respecting rate limits.',
        checks: ['Compare summary counts and closest/farthest object values against the raw API response for one date range.', 'Enter an invalid or very large date range and verify the app shows a helpful message within the API limits.', 'Inspect the repository and Streamlit logs to confirm no API key appears in code or screenshots.'],
        safeguard: 'using a personal NASA key in public code, exceeding demo-key limits, or publishing alarming risk claims that the data does not support',
        firstQuestion: 'Which date range and near-Earth object questions should the explorer answer first?',
        next: ['Add the NASA Astronomy Picture of the Day as a second tab with its own cache policy.', 'Explore Emerging Technologies project 96 to analyse another kind of open scientific dataset.']
      }
    },
    {
      id: 'emerging-09',
      title: 'CRISPR Guide RNA Sequence Explorer',
      category: 'Computational Biology',
      difficulty: 'Advanced',
      duration: '7–9 hrs',
      statement: 'Fetch a public gene sequence and build a notebook that finds candidate CRISPR guide RNAs, compares them by GC content and explains the method’s limits.',
      outcome: 'A reproducible Biopython notebook that scans a real gene sequence for SpCas9 PAM sites, ranks candidate guides and includes a bioethics and limitations brief.',
      goal: 'apply a simple sequence-analysis algorithm to real public DNA data and understand why computational guide prediction is far from a lab-ready design',
      challenge: 'handling sequence orientation, PAM rules and scoring heuristics correctly while communicating uncertainty and ethical responsibility',
      careers: ['Bioinformatics analyst', 'Computational biologist', 'Biotech research assistant'],
      intro: {
        simple: 'You will download a real gene sequence from a public database and write code that looks for short target sites a CRISPR system could recognise, then rank the candidates.',
        problem: 'Designing guide RNAs by hand is slow and error-prone, and simplified tools can create false confidence about efficacy and off-target effects.',
        beneficiaries: 'Biology and computer science students, bioinformatics learners and educators exploring gene editing responsibly.',
        create: 'A Colab notebook using Biopython and requests to fetch a gene sequence, find NGG PAM sites on both strands, score guides by GC content and position, and visualise candidates.'
      },
      eli5: [
        'DNA is a very long recipe book written with only four letters: A, T, C and G.',
        'CRISPR is like a pair of molecular scissors with a small guide. The guide is a short piece of RNA that spells out where to cut: it looks for a matching spot next to a tiny marker called PAM.',
        'Your code reads the recipe and lists all the places where a guide could match next to that marker.',
        'You sort the possible guides by simple rules, like how balanced their letters are, and you write clearly why this is only a first clue and not a real lab design.'
      ],
      concepts: [
        C('DNA sequence orientation', 'The two complementary strands run in opposite directions, and a guide can target either strand.', 'Searching only one strand misses valid PAM sites and produces an incomplete candidate list.', 'Genome browsers and bioinformatics tools always report strand orientation for features.'),
        C('PAM sites and guide rules', 'Short neighbouring motifs such as NGG for SpCas9 that must sit next to the target sequence.', 'The PAM is what lets Cas9 recognise a target, so guide candidates must include the correct adjacent motif and orientation.', 'CRISPR design tools search for PAM motifs when proposing guide RNAs.'),
        C('Heuristic scoring and off-targets', 'Using simple features like GC content, homopolymers and position to rank guides, while recognising they do not predict real efficiency or unintended cuts.', 'Treating a heuristic ranking as experimental proof can mislead research, so limitations must be stated prominently.', 'Real guide design pipelines combine many features and genome-wide off-target searches before laboratory testing.')
      ],
      technologies: [
        C('Biopython', 'A Python library for biological sequences, records and common bioinformatics operations.', 'It parses sequence files, handles reverse complements and makes sequence scanning readable.', 'Bioinformatics scripts routinely use Biopython for sequence handling.'),
        C('NCBI E-utilities', 'Public web services for retrieving gene and nucleotide records from NCBI databases.', 'They give reproducible access to the exact accession and sequence used in your analysis.', 'Researchers fetch reference sequences programmatically through NCBI E-utilities.'),
        C('Google Colab', 'A notebook environment for reproducible analysis and shared plots.', 'It lets you document the accession, code and interpretation in one link.', 'Computational biology courses use notebooks to teach reproducible sequence analysis.')
      ],
      frameworks: ['Biopython', 'NCBI E-utilities', 'pandas', 'Matplotlib', 'Google Colab'],
      tools: ['Google Colab', 'Biopython and requests', 'A public gene sequence accession (for example a short well-annotated human gene)', 'pandas and Matplotlib'],
      scope: {
        startingPoint: 'A chosen NCBI gene accession and a notebook step that downloads and displays the sequence with its length and organism.',
        boundary: 'One short gene sequence, a simple SpCas9 NGG scan on both strands, GC and homopolymer scoring and plots. No genome-wide off-target search, machine-learning efficacy prediction, experimental protocols or ordering of biological materials.',
        completion: 'The accessioned sequence and checksum are recorded, PAM scanning on both strands matches a hand-checked set of ten sites, at least ten candidate guides are ranked with transparent scoring, plots show GC distribution and position, and the brief explains three methodological limits and two ethical considerations.'
      },
      stack: {
        recommended: ['Biopython', 'NCBI E-utilities', 'Google Colab', 'pandas + Matplotlib'],
        alternatives: ['SnapGene or Benchling viewer for manual inspection alongside your code', 'R with Biostrings for analysts who prefer R'],
        rationale: 'Biopython and NCBI E-utilities make the data source and sequence operations transparent, so every candidate can be traced back to an exact public record.'
      },
      prompt: {
        analogy: 'scanning a huge recipe book for short spellings that sit next to a special marker, then sorting the matches as clues rather than final answers',
        focus: 'This is a computational exercise, not wet-lab guidance. Verify PAM logic on both strands, make scoring assumptions explicit and never provide experimental protocols.',
        checks: ['Record the NCBI accession, retrieval date and sequence checksum, then confirm the notebook fetches the same sequence on a fresh run.', 'Manually verify ten PAM sites and their reverse-complement counterparts against the printed sequence.', 'Change the GC weighting in the score and observe how the top-ten ranking changes; report the sensitivity honestly.'],
        safeguard: 'providing laboratory protocols, ordering or synthesising biological sequences, or claiming a guide will work in living cells without experimental validation',
        firstQuestion: 'Do you have a particular public gene or biological question in mind, and what is your current experience with Python and biology?',
        next: ['Add a simple off-target check against a second short sequence you supply.', 'Explore Artificial Intelligence project 10 to see how scientific model limitations are documented.']
      }
    },
    {
      id: 'emerging-10',
      title: 'Synthetic Media Authenticity Brief',
      category: 'Synthetic Media & Trust',
      difficulty: 'Advanced',
      duration: '7–9 hrs',
      statement: 'Evaluate a public AI-image detector on a balanced set of real and synthetic images, test its weak spots and publish a practical authenticity guide.',
      outcome: 'A tested detector demo, an evaluation report with accuracy by category and failure examples, and a public brief on provenance and verification.',
      goal: 'investigate how well an AI-image detector works in realistic conditions and help people make calmer, better-informed decisions about visual evidence',
      challenge: 'evaluating a detector with a small, balanced and legally clean test set without mistaking a demo for a reliable truth machine',
      careers: ['Trust and safety analyst', 'AI evaluation researcher', 'Digital media forensics specialist'],
      intro: {
        simple: 'You will test a public tool that guesses whether an image was AI-generated, try it on carefully chosen sample images and write guidance on how to think about authenticity.',
        problem: 'Synthetic images are now easy to create, and detectors are imperfect, raising the risk of both misplaced trust and false accusations against real photos.',
        beneficiaries: 'Journalists, teachers, students, platforms and anyone who sees viral images and wants to verify them responsibly.',
        create: 'An openly licensed evaluation set of 40–60 images in two classes, a detector runner notebook, a demo with clear caveats and a one-page provenance-focused brief.'
      },
      eli5: [
        'It is getting easy for computers to draw pictures that look like real photos.',
        'Some helpers try to guess if a picture was drawn by a computer. They look for tiny clues, but they sometimes get fooled.',
        'You collect a fair mix of real pictures and AI pictures, ask the helper to guess each one and write down how often it is right or wrong.',
        'Then you teach people to be careful: one helper’s guess is not proof. Look for where the picture came from and who made it.'
      ],
      concepts: [
        C('AI-image detection', 'Models that estimate whether an image is likely AI-generated based on learned visual or statistical patterns.', 'Detectors can assist triage, but they produce probabilities, not proof, and can fail on new generators or edited images.', 'Platforms and newsrooms experiment with detection tools to flag potentially synthetic media.'),
        C('Balanced evaluation', 'Testing with equal, clearly sourced real and synthetic images across varied subjects, resolutions and generators.', 'A detector tested on easy or imbalanced examples gives misleading accuracy that collapses in real use.', 'AI evaluation teams stratify test sets to expose subgroup failures and dataset bias.'),
        C('Content provenance', 'Information about where and how a piece of media was created, such as C2PA credentials and camera signatures.', 'Provenance addresses the origin question more directly than guessing from pixels alone.', 'Publishers, camera makers and platforms are adopting C2PA content credentials to record editing history.')
      ],
      technologies: [
        C('Hugging Face image classification models', 'Publicly hosted detector models accessible through the Transformers pipeline.', 'They let you run authenticity estimates on images with a few lines of code and compare outputs.', 'Researchers and developers use Hugging Face models to prototype and evaluate detection.'),
        C('Google Colab and Gradio', 'Notebook and app tools for running batched evaluations and sharing a transparent demo.', 'They make the test set, metrics and caveats visible next to predictions.', 'AI evaluation prototypes and demos are frequently shared with Colab and Gradio.'),
        C('C2PA and provenance verification tools', 'Standards and viewers for checking content credentials and metadata.', 'They provide complementary evidence about origin and editing rather than relying only on a classifier.', 'News organisations and software vendors use Content Credentials to show how media was captured and edited.')
      ],
      frameworks: ['Hugging Face Transformers', 'Gradio', 'C2PA / Content Credentials concepts', 'Model evaluation best practices'],
      tools: ['Google Colab', 'A public AI-image detector model from Hugging Face', '40–60 openly licensed real and synthetic images', 'Gradio demo and Hugging Face Spaces', 'Google Docs for the brief'],
      scope: {
        startingPoint: 'A chosen public detector model with a model card, and a plan for 40–60 images split evenly between real photos and AI-generated images from at least two sources.',
        boundary: 'One detector, a small balanced test set, categorical analysis and a public brief. No deepfake video, face swapping, claims of forensic certainty, real people’s photos or uploading private images.',
        completion: 'Every test image has a source, licence and class label, the notebook reproduces overall accuracy and accuracy per category, at least five false positives and false negatives are examined, demo predictions include explicit caveats, and the brief explains provenance, detector limits and three practical verification steps.'
      },
      stack: {
        recommended: ['Hugging Face Transformers + a documented AI-image detector model', 'Google Colab for evaluation', 'Gradio on Hugging Face Spaces', 'Openly licensed images from Wikimedia Commons and approved synthetic image sources'],
        alternatives: ['Hive AI or Sightengine free trials for comparison only', 'Illuminarty or Content Credentials verify tools for provenance comparison'],
        rationale: 'An open model allows reproducible batch testing and inspection of the model card, while provenance tools complement detection with origin evidence.'
      },
      prompt: {
        analogy: 'asking a helper to guess which drawings were made by a computer, then fairly testing how often the helper is wrong and teaching people to check where a picture came from',
        focus: 'Evaluate, do not overclaim. Use only openly licensed images of places, objects or generated scenes, keep a balanced set, and present detection as one weak signal alongside provenance.',
        checks: ['Try at least three different prompts with the model to find its input format and image size requirements, then freeze one preprocessing method for all images.', 'Compute precision, recall and accuracy overall and per category, and inspect five false positives and five false negatives for patterns.', 'Have one person try the demo with a licensed test image and confirm the caveat text is visible before or with the prediction.'],
        safeguard: 'uploading photos of real people, using images without clear licences, claiming a detector proves an image is fake, or creating deceptive synthetic media of real people or events',
        firstQuestion: 'Which detector model will we evaluate, and how will you source an equal number of openly licensed real and AI-generated test images?',
        next: ['Add a provenance checklist tab that walks users through C2PA metadata and reverse image search.', 'Explore Artificial Intelligence project 10 for a complementary model-card evaluation workflow.']
      }
    }
  ]);
})();
