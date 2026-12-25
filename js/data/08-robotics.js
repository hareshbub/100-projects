/* Department 08 — Robotics, IoT & Embedded Systems */
(function () {
  'use strict';
  window.HundredProjects.addProjects('robotics', [
    {
      id: 'robotics-01',
      title: 'Smart Plant Watering Monitor',
      category: 'Connected Devices',
      difficulty: 'Beginner',
      duration: '5–7 hrs',
      statement: 'Build a device that measures soil moisture and switches a small pump or indicator when a plant needs water, with readings visible remotely.',
      outcome: 'A working plant monitor with calibrated moisture thresholds, a pump or LED output, a dashboard and a log of five watering tests.',
      goal: 'build a connected plant monitor that senses soil moisture reliably and waters only when the plant actually needs it',
      challenge: 'calibrating an inexpensive sensor so readings correspond to real dry and wet soil instead of arbitrary numbers',
      careers: ['IoT developer', 'Embedded systems technician', 'Smart agriculture technologist'],
      intro: {
        simple: 'You will connect a soil moisture sensor to a microcontroller, decide when a plant is thirsty and turn on a small pump or warning light automatically.',
        problem: 'Plants are over-watered as often as under-watered, and cheap sensors give noisy numbers that are meaningless without calibration.',
        beneficiaries: 'Students, home gardeners and anyone learning to build their first sensor-driven device.',
        create: 'An ESP32 or Arduino circuit with a soil sensor and relay or LED, calibration code, a Blynk or Home Assistant dashboard and a log of dry, normal and wet tests.'
      },
      eli5: [
        'A plant drinks water from the soil, just like you drink from a cup. When the soil gets dry, the plant is thirsty.',
        'A little probe in the soil feels how wet it is, like dipping your finger in sand.',
        'The microcontroller reads the probe. If the soil is too dry, it turns on a tiny water pump. If it is wet enough, the pump stays off.',
        'You test it in dry soil, damp soil and very wet soil, and write down the numbers so the plant does not get a flood or a drought.'
      ],
      concepts: [
        C('Analog sensor reading', 'Converting a changing voltage from a sensor into a number the microcontroller can compare with thresholds.', 'It is the basic input path for almost every environmental device.', 'Thermostats, light sensors and battery monitors convert physical signals the same way.'),
        C('Calibration', 'Recording sensor readings in known conditions and choosing meaningful thresholds from that evidence.', 'Cheap moisture probes vary with soil type and degrade over time, so uncalibrated thresholds either flood or starve plants.', 'Industrial sensors are calibrated against reference instruments before deployment.'),
        C('Actuation with hysteresis', 'Turning an output on below one threshold and off only above a higher threshold.', 'Hysteresis stops a pump rapidly switching on and off when moisture sits near the boundary.', 'Furnaces, air conditioners and battery chargers all use hysteresis to protect equipment.')
      ],
      technologies: [
        C('ESP32 or Arduino Nano', 'Microcontrollers with digital and analog pins, Wi-Fi on ESP32 and a simple programming environment.', 'They read the sensor, run threshold logic and control a relay or LED with very little power.', 'Microcontrollers are inside smart plugs, thermostats, toys and industrial sensors.'),
        C('Capacitive soil moisture sensor', 'A probe that measures how soil moisture changes its capacitance.', 'It avoids corroding metal contacts and gives a repeatable signal after calibration.', 'Capacitive probes are widely used in irrigation controllers and greenhouse monitors.'),
        C('Blynk or Home Assistant', 'A dashboard platform for viewing sensor values and controlling devices remotely.', 'It gives your prototype a real user interface for monitoring and manual override.', 'Smart home and IoT products expose readings and controls through dashboards and mobile apps.')
      ],
      frameworks: ['Arduino IDE or PlatformIO', 'ESP32 / Arduino', 'Blynk or Home Assistant', 'Optional: 5V relay and mini pump'],
      tools: ['ESP32 or Arduino board', 'Capacitive soil moisture sensor', 'Jumper wires and breadboard', 'LED or relay with small pump', 'Three pots or cups of dry, damp and wet soil'],
      scope: {
        startingPoint: 'A working blink sketch on your board and a moisture sensor reading values in a serial monitor.',
        boundary: 'One plant, one sensor and one output (LED indicator or pump), calibrated thresholds with hysteresis and a remote dashboard. No outdoor weatherproof enclosure, fertiliser dosing, camera or multi-plant scheduling.',
        completion: 'Readings are recorded in dry, damp and wet soil, the output turns on and off at the chosen hysteresis thresholds, the dashboard shows live moisture and pump state, and five manual watering tests produce no rapid switching.'
      },
      stack: {
        recommended: ['ESP32 + Arduino IDE', 'Capacitive soil moisture sensor', 'Blynk free prototype or Home Assistant with ESPHome', 'LED first, then relay and pump'],
        alternatives: ['Raspberry Pi Pico W with MicroPython', 'micro:bit with a moisture sensor and relay board'],
        rationale: 'Starting with an LED lets you verify logic before switching a pump, and ESP32 offers Wi-Fi dashboards within a beginner-friendly circuit.'
      },
      prompt: {
        analogy: 'a tiny gardener who dips a finger into the soil and only turns on the tap when it is properly dry',
        focus: 'Calibrate before automating. Keep the pump on a safe low-voltage circuit and always prove the logic with an LED or serial output first.',
        checks: ['Record raw readings in three soil conditions and document the chosen wet and dry thresholds.', 'Watch the output during a slow transition from wet to dry and confirm it switches once at each threshold.', 'Add water and confirm the pump switches off and the dashboard state matches the physical output within five seconds.'],
        safeguard: 'mains-voltage pumps or heaters, leaving water next to live electronics, or running a pump unattended for long periods',
        firstQuestion: 'Which board and output do you have, and what kind of plant and pot will you monitor?',
        next: ['Log moisture readings over a week and chart them in a dashboard.', 'Explore Robotics & IoT project 79 to build a multi-sensor environmental monitor.']
      }
    },
    {
      id: 'robotics-02',
      title: 'Wi-Fi Environmental Sensor Dashboard',
      category: 'IoT Telemetry',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Build a sensor node that publishes temperature, humidity and pressure over MQTT to a live dashboard and records a day of readings.',
      outcome: 'An ESP32 sensor node and Node-RED or Home Assistant dashboard showing live readings, a 24-hour chart and a tested threshold alert.',
      goal: 'create a reliable IoT telemetry pipeline from physical sensor to broker to live dashboard and alert',
      challenge: 'keeping Wi-Fi and MQTT connections stable while publishing structured readings and handling sensor failures cleanly',
      careers: ['IoT engineer', 'Building automation technician', 'Data engineer for sensor networks'],
      intro: {
        simple: 'You will connect a small environmental sensor to a microcontroller, send its readings over Wi-Fi using MQTT and display them on a live dashboard.',
        problem: 'Indoor air and comfort are invisible, and simple sensor projects often fail after a few hours because connections drop or data formats are inconsistent.',
        beneficiaries: 'Students monitoring study spaces, small offices, greenhouses and anyone learning industrial-style telemetry.',
        create: 'An ESP32 + BME280 node, an MQTT broker such as Mosquitto or HiveMQ, a Node-RED dashboard or Home Assistant view, and a CSV log plus threshold alert.'
      },
      eli5: [
        'A tiny weather station sits in your room. It can feel how warm it is, how wet the air is and how heavy the air presses down.',
        'Every few seconds it sends a small labelled message, like a note in a bottle, to a post office on the internet called a broker.',
        'The dashboard is a noticeboard that collects those notes and draws lines so you can see the room change over the day.',
        'If it gets too hot, the noticeboard rings a bell to tell you.'
      ],
      concepts: [
        C('MQTT publish and subscribe', 'A lightweight messaging pattern where devices publish messages to topics and dashboards subscribe to them.', 'It decouples the sensor from the dashboard and works well over unreliable networks with small messages.', 'Building management, manufacturing and smart homes use MQTT for telemetry.'),
        C('Telemetry schema', 'A consistent structure for messages, including device ID, timestamp, readings and units.', 'Clear schemas prevent silent unit mistakes and make stored data easy to chart and compare.', 'IoT platforms define device models and JSON schemas for every sensor type.'),
        C('Connection resilience', 'Handling Wi-Fi drops, broker disconnects and sensor read errors without crashing or publishing false zeros.', 'A telemetry device is only useful if it recovers automatically and marks missing data honestly.', 'Production IoT devices use watchdogs, reconnect backoff and error counters to stay reliable.')
      ],
      technologies: [
        C('ESP32 and BME280', 'A Wi-Fi microcontroller paired with a sensor measuring temperature, humidity and pressure.', 'They provide a complete sensing and publishing node with widely available libraries.', 'Environmental monitoring products commonly combine ESP32-class chips with BME-series sensors.'),
        C('MQTT broker (Mosquitto or HiveMQ)', 'A server that receives published messages and delivers them to subscribers.', 'It is the central message bus connecting the device to dashboards and logging tools.', 'Factories and smart buildings run MQTT brokers to connect thousands of sensors.'),
        C('Node-RED or Home Assistant', 'Visual automation and dashboard tools that subscribe to MQTT topics.', 'They display live charts, store readings and trigger alerts without custom front-end code.', 'Automation engineers use Node-RED and Home Assistant for sensor dashboards and rules.')
      ],
      frameworks: ['Arduino / ESP32', 'MQTT', 'Node-RED or Home Assistant', 'BME280 library', 'Mosquitto broker'],
      tools: ['ESP32 and BME280 module', 'Breadboard and wires', 'Computer or Raspberry Pi for Mosquitto and Node-RED', 'MQTT Explorer for debugging', 'Google Sheets or InfluxDB for logging'],
      scope: {
        startingPoint: 'A blink sketch running on the ESP32 and a computer with Docker or Node-RED installed on the same local network.',
        boundary: 'One sensor node publishing three measurements every 30 seconds to one MQTT broker, a dashboard with live values and a 24-hour chart, and one alert rule. No cloud fleet management, TLS client certificates, multi-room deployment or long-term historical database.',
        completion: 'At least 40 readings appear on the dashboard with correct timestamps, the 24-hour chart renders without gaps caused by malformed JSON, an alert fires when a threshold is held for two consecutive messages, and unplugging and reconnecting the sensor resumes publishing automatically.'
      },
      stack: {
        recommended: ['ESP32 + BME280', 'Mosquitto broker', 'Node-RED dashboard with a file or InfluxDB log'],
        alternatives: ['Home Assistant with ESPHome and MQTT', 'HiveMQ Cloud free tier + Grafana Cloud'],
        rationale: 'Local MQTT keeps latency low and data private, while Node-RED makes topics, charts and threshold logic visible enough to learn and debug.'
      },
      prompt: {
        analogy: 'a tiny weather station sending labelled notes to a post office, which puts them on a live noticeboard for you',
        focus: 'Treat missing or failed readings as missing, never as zero. Validate units and timestamps, and test reconnection rather than only the happy path.',
        checks: ['Compare dashboard readings with a second thermometer or the sensor’s serial output over at least ten minutes.', 'Unplug the sensor for two minutes, reconnect it and confirm messages resume without restarting the dashboard.', 'Disconnect the MQTT broker briefly and verify the device retries and the dashboard shows a gap instead of fabricated values.'],
        safeguard: 'exposing the MQTT broker or dashboard to the public internet without authentication, using mains-powered sensors near water, or collecting data in shared spaces without consent',
        firstQuestion: 'Where will the sensor live, and do you prefer a Node-RED dashboard or Home Assistant for the visualisation?',
        next: ['Store readings in InfluxDB and add weekly aggregates.', 'Explore Robotics & IoT project 80 to add edge telemetry from a moving rover.']
      }
    },
    {
      id: 'robotics-03',
      title: 'Line-Following Robot',
      category: 'Mobile Robotics',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Build or program a small robot that follows a black line, tune its steering and document how speed and sensor placement affect reliability.',
      outcome: 'A line-following robot completing a track with at least two curves, plus a tuning log and three timed trials.',
      goal: 'program a robot to follow a line smoothly and use structured testing to tune sensor thresholds and steering control',
      challenge: 'reacting smoothly to curves and gaps without oscillating wildly or losing the line at speed',
      careers: ['Robotics technician', 'Mechatronics engineer', 'Control systems learner'],
      intro: {
        simple: 'You will build or use an educational robot with two or more line sensors and motors, program it to stay on a black line and tune it until it completes the track reliably.',
        problem: 'A robot that only works on a straight line at slow speed teaches little; curves, lighting and speed reveal how sensing and control interact.',
        beneficiaries: 'Robotics clubs, mechatronics students and makers learning feedback control through physical behaviour.',
        create: 'A working robot on a simple track (for example an mBot, Arduino car or LEGO SPIKE Prime), a program with threshold logic or proportional steering and a test report with videos and timing.'
      },
      eli5: [
        'Imagine walking along a painted line on the playground while looking down at your shoes.',
        'If the line moves under your left foot, you turn a little left. If it moves under your right foot, you turn a little right.',
        'A robot uses small light sensors to see whether it is on the black line or the white floor and turns its wheels to stay on track.',
        'You test it on curves and straight parts, change one setting at a time and write down what made it faster or wobblier.'
      ],
      concepts: [
        C('Sensor thresholds', 'Deciding from reflected-light readings whether the robot is over the dark line or light surface.', 'Threshold values must suit the track material and lighting, and changing them transforms robot behaviour.', 'Optical sensors and edge detectors convert noisy physical measurements into binary decisions using thresholds.'),
        C('Feedback control', 'Using continuous sensor error to adjust motor speed, such as proportional steering, instead of only on-off switching.', 'Proportional control makes movement smoother and faster on curves than hard left-right corrections.', 'Cruise control, drones and industrial robots rely on feedback controllers.'),
        C('Systematic tuning', 'Changing one parameter at a time and measuring its effect across repeated trials.', 'Robot performance is noisy, and only structured experiments reveal which settings genuinely help.', 'Engineering teams tune control parameters with repeatable test protocols and logs.')
      ],
      technologies: [
        C('Arduino robot kit or mBot', 'Educational robot platforms with motor drivers and line sensors that are easy to program.', 'They provide reliable hardware and beginner-friendly libraries so the learning stays on sensing and control.', 'Schools and maker spaces use mBot and Arduino kits for robotics courses.'),
        C('LEGO SPIKE Prime or EV3', 'Robotics kits with block or Python programming and built-in line-following components.', 'They offer robust parts and a visual environment that is fast to iterate and test.', 'Competitions such as FIRST LEGO League use these platforms.'),
        C('Arduino IDE or block editor', 'Programming environments for writing and uploading robot logic.', 'They let you adjust thresholds and steering gains quickly between trials.', 'Robotics learners and prototypers use these tools daily.')
      ],
      frameworks: ['Arduino C++ or MakeCode', 'Proportional line following', 'LEGO SPIKE / EV3 (alternative)'],
      tools: ['mBot, Arduino robot car or LEGO SPIKE Prime', 'Black electrical tape and white poster board', 'Stopwatch or phone timer', 'Phone camera for trial videos', 'Google Sheets for the tuning log'],
      scope: {
        startingPoint: 'A working robot that can drive forward and read each line sensor through serial output or the block editor.',
        boundary: 'One robot on a tabletop track with two curves, one gap or intersection, calibration and at least one tuning parameter. No camera vision, path planning, wireless teleoperation or high-speed competition chassis.',
        completion: 'The robot completes the track in at least three of five consecutive runs, the tuning log records at least four parameter changes and their effects, and a short analysis explains remaining failure modes such as lighting changes or sharp corners.'
      },
      stack: {
        recommended: ['mBot or Arduino robot car', 'Arduino IDE or MakeCode', 'Proportional steering after basic threshold logic works'],
        alternatives: ['LEGO SPIKE Prime with Python', 'A simulator such as Webots or Virtual Robotics Toolkit if no hardware is available'],
        rationale: 'These kits provide safe, repairable hardware and quick upload cycles, letting you test multiple tuning ideas in one session.'
      },
      prompt: {
        analogy: 'walking along a painted playground line while looking at your shoes, turning a little each time the line moves under one foot',
        focus: 'Tune one variable at a time and record every trial. Start slow with reliable on-off logic before introducing proportional steering.',
        checks: ['Run the robot five times on the same track and record completion, time and where it left the line.', 'Change only one parameter, repeat the five runs and compare before and after.', 'Dim or brighten the room lights and observe whether the chosen thresholds still hold.'],
        safeguard: 'running motors on a raised table without a barrier, using lithium batteries unsafely, or testing the robot near stairs or roads',
        firstQuestion: 'Which robot platform do you have access to, and have you already confirmed that it can read each line sensor?',
        next: ['Add a short PID controller and compare smoothness with proportional steering.', 'Explore Robotics & IoT project 78 to try autonomous maze navigation in simulation.']
      }
    },
    {
      id: 'robotics-04',
      title: 'Gesture-Controlled Robotic Arm',
      category: 'Human-Robot Interaction',
      difficulty: 'Intermediate',
      duration: '8–10 hrs',
      statement: 'Control a small servo arm with three hand gestures recognised from a camera, with smooth motion, angle limits and an emergency stop.',
      outcome: 'A tabletop arm that responds reliably to three webcam gestures, with a calibration sheet, angle limits and a demonstrated safety stop.',
      goal: 'connect vision-based gesture recognition to physical servo motion safely so a human can control a robot with simple hand signals',
      challenge: 'mapping noisy gesture detections to smooth, bounded servo movement without jitter or sudden jumps',
      careers: ['Robotics software engineer', 'Computer vision prototyper', 'Human-robot interaction designer'],
      intro: {
        simple: 'You will build or assemble a small arm with two or three servo motors so that raising one finger, two fingers or a fist makes it move in defined ways.',
        problem: 'Controlling robots naturally is hard: raw camera detections are noisy and unconstrained servo commands can damage the arm or surprise the user.',
        beneficiaries: 'Makers, students with motor impairments exploring alternative control and robotics learners studying human-machine interfaces.',
        create: 'A pan-tilt or three-servo arm, a Python script using MediaPipe hand landmarks and a microcontroller or servo controller, angle limits, smoothing and an on-screen emergency stop.'
      },
      eli5: [
        'Your hand is like a remote control. One finger means move left, two fingers mean move right and a closed fist means stop.',
        'A camera watches your hand like a friendly referee. A helper program counts how many fingers it sees.',
        'The computer sends a small message to the robot arm, and tiny motors called servos turn to the right angle. The arm only moves in small safe steps.',
        'If something goes wrong, pressing the stop button or showing a fist immediately stops the motors.'
      ],
      concepts: [
        C('Hand landmark detection', 'Locating key points on the hand in a camera image and inferring finger positions and gestures.', 'It lets a webcam act as a touchless controller without wearing sensors.', 'Gesture interfaces appear in AR headsets, accessibility tools and presentation remotes.'),
        C('Servo control and limits', 'Sending pulse-width signals to position servos between minimum and maximum angles.', 'Mechanical arms have physical limits, and clamping commands protects gears and people nearby.', 'Robot joints, camera gimbals and RC vehicles use hobby servos with angle constraints.'),
        C('Signal smoothing', 'Filtering noisy input over time, for example with a moving average or deadband, before moving actuators.', 'Raw gesture inputs jitter; smoothing prevents twitchy motion and reduces mechanical wear.', 'Industrial robot controllers smooth trajectories and ignore sensor noise within a deadband.')
      ],
      technologies: [
        C('MediaPipe Hands', 'A Google library that detects hand landmarks in real time from a webcam feed.', 'It makes gesture recognition accessible with a few lines of Python and no model training.', 'Gesture controls, physiotherapy prototypes and interactive installations use MediaPipe Hands.'),
        C('Arduino or Raspberry Pi Pico', 'A microcontroller that sends PWM signals to servo motors.', 'It handles real-time motor pulses reliably and isolates physical actuators from the computer.', 'Hobby arms, animatronics and small robots use microcontrollers to drive servos.')
      ],
      frameworks: ['Python', 'MediaPipe Hands', 'OpenCV', 'PySerial', 'Arduino servo library'],
      tools: ['Webcam', 'Arduino or Raspberry Pi Pico', 'Two or three hobby servos with a small arm frame', 'External 5V power supply for servos', 'Emergency stop key or on-screen button'],
      scope: {
        startingPoint: 'A tested circuit where one servo sweeps between two safe fixed angles from a simple sketch, powered separately from the computer.',
        boundary: 'One arm with up to three servos and three gestures, local webcam processing and angle limits. No inverse kinematics, heavy payloads, wireless control or machine-learning training.',
        completion: 'All three gestures trigger the intended bounded motion without jitter, losing sight of the hand stops movement within one second, the emergency stop works in two different states, and a calibration table records minimum, maximum and neutral angles for each joint.'
      },
      stack: {
        recommended: ['Python + MediaPipe Hands', 'Arduino with three hobby servos', 'External 5V servo power', 'PySerial for commands'],
        alternatives: ['Raspberry Pi Pico W with a webcam on the same PC', 'LEGO SPIKE Prime with hub-to-PC Bluetooth control'],
        rationale: 'MediaPipe avoids training a model, the Arduino guarantees stable servo pulses, and keeping gestures on the PC makes debugging far easier for a first human-robot interface.'
      },
      prompt: {
        analogy: 'using your fingers as a remote control while a careful helper moves the robot arm in small, safe steps',
        focus: 'Safety first: clamp angles in code, use a separate servo power supply and test every motion without the arm attached before adding the frame.',
        checks: ['Test each gesture ten times and record recognition reliability and any accidental triggers.', 'Send extreme values directly from a test command and confirm clamping keeps servos inside safe limits.', 'Trigger each gesture and then hide your hand or press the emergency stop; confirm motion stops within one second.'],
        safeguard: 'powering servos from the microcontroller’s 5V pin, allowing angles beyond mechanical limits, or operating the arm near people or fragile objects',
        firstQuestion: 'Which arm hardware do you have or can assemble, and which three gestures would be safest and easiest to perform?',
        next: ['Add a second control mode using keyboard input and compare reliability.', 'Explore Artificial Intelligence project 08 to connect voice commands to the same arm.']
      }
    },
    {
      id: 'robotics-05',
      title: 'RFID Attendance Logger',
      category: 'Embedded Systems',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Build a tap-to-log attendance station that records authorised card IDs with timestamps and rejects unknown cards without exposing personal data.',
      outcome: 'A working RFID reader that logs authorised taps to a sheet or local store, shows acceptance feedback and passes a ten-tap test plan.',
      goal: 'create a reliable embedded check-in device that logs only authorised tags and handles duplicates and connectivity loss sensibly',
      challenge: 'designing card-ID storage, duplicate-tap prevention and offline behaviour without turning a simple prototype into a privacy risk',
      careers: ['Embedded developer', 'IoT solutions technician', 'Access control specialist'],
      intro: {
        simple: 'You will connect an RFID reader to a microcontroller so that tapping a registered card records a name or ID and time in a log, while unknown cards get a red light.',
        problem: 'Paper registers are slow and easy to lose, but naive tap systems double-count people and often store more personal data than necessary.',
        beneficiaries: 'Clubs, labs, classrooms and small events that want simple check-in counts with clear privacy boundaries.',
        create: 'An ESP32 or Arduino with an RC522 reader, authorised card list using pseudonymous IDs, LED/buzzer feedback and logging to Google Sheets via a webhook or local SD card.'
      },
      eli5: [
        'Each card has a secret number that the reader can see when the card touches it, like reading a name tag.',
        'When you tap, the microcontroller checks the list: is this a card we know?',
        'If yes, it beeps and writes the card’s nickname and the time in the attendance book. If no, it shows a red light and writes nothing.',
        'If you tap twice quickly, it only counts you once for that session.'
      ],
      concepts: [
        C('RFID identification', 'Reading a unique identifier from a tag using radio waves without physical contact.', 'It gives each card or key fob a machine-readable ID that can be matched against an allow-list.', 'Access badges, library books and transit cards use RFID and NFC identification.'),
        C('Event deduplication', 'Preventing repeated reads of the same card within a short window from creating multiple attendance records.', 'RFID readers re-read cards while they remain in range, so deduplication is essential for accurate logs.', 'Ticketing and access systems define cooldown windows and session rules for repeat scans.'),
        C('Data minimisation', 'Storing only the identifiers needed for the task, such as a pseudonymous card alias instead of names where possible.', 'Attendance logs are personal data; collecting less reduces harm if the sheet or device is exposed.', 'Privacy-by-design principles guide how access-control and attendance systems store identifiers.')
      ],
      technologies: [
        C('RC522 RFID reader and cards', 'A low-cost 13.56 MHz reader module with compatible tags.', 'It reads card UIDs over SPI and is well supported on Arduino and ESP32.', 'Makers and small access-control prototypes commonly use RC522 modules.'),
        C('ESP32 with Wi-Fi or local SD logging', 'A microcontroller that can post records to a webhook or store them offline.', 'It enables central attendance logs when online and resilient local capture when the network is unreliable.', 'Attendance terminals and IoT loggers commonly buffer records locally before syncing.'),
        C('Google Sheets + Make webhook or SD card', 'A simple log destination and optional automation trigger.', 'It gives staff an instant view of attendance without building a back end.', 'Small organisations run many logs and approval flows through Sheets and webhooks.')
      ],
      frameworks: ['Arduino / ESP32', 'RC522 library', 'Google Sheets + Make webhook or local SD logging'],
      tools: ['ESP32 or Arduino Uno', 'RC522 RFID module and three tags', 'LEDs and buzzer', 'Breadboard and wires', 'A test Google Sheet with a Make webhook (optional)'],
      scope: {
        startingPoint: 'A wired RC522 reader showing card UIDs in the serial monitor and an empty log with columns for alias, card UID hash or ID, timestamp and session.',
        boundary: 'One reader, up to ten authorised tags, three feedback states (accepted, unknown, duplicate) and one log target. No door locks, payment cards, phone NFC cloning, real student names or permanent installation.',
        completion: 'Three authorised tags log correctly and unknown tags are rejected with no record, ten rapid repeat taps create one record per tag per cooldown window, timestamps are correct, a network failure buffers records locally, and the privacy note explains what is stored and why.'
      },
      stack: {
        recommended: ['ESP32 + RC522', 'Arduino IDE', 'Google Sheets via Make webhook with local fallback notes'],
        alternatives: ['Raspberry Pi Pico + RC522 with SD card logging', 'micro:bit with an NFC/RFID add-on board'],
        rationale: 'The RC522 is inexpensive and widely documented, while Sheets gives immediate feedback during testing without requiring a custom server.'
      },
      prompt: {
        analogy: 'a club secretary who checks your name tag at the door, beeps once for known members and ignores repeated waves of the same hand',
        focus: 'Accuracy and privacy: use pseudonymous aliases, deduplicate repeated reads and never log more personal data than the attendance count requires.',
        checks: ['Tap each authorised tag once and confirm exactly one row per tag with correct timestamp.', 'Tap one authorised tag five times quickly and confirm only one record is created in the cooldown window.', 'Tap an unknown tag and confirm a rejection signal with no row written; then disconnect Wi-Fi and verify a tap is buffered without crashing.'],
        safeguard: 'reading real student ID cards or bank cards, connecting a door lock or barrier, or publishing a public sheet containing attendance data',
        firstQuestion: 'Which board and card reader do you have, and is this logging for a real group or a practice scenario?',
        next: ['Add an admin mode that registers new cards with a master tag.', 'Explore Enterprise Technology to connect attendance events to a reporting dashboard.']
      }
    },
    {
      id: 'robotics-06',
      title: 'Computer Vision Sorting Conveyor',
      category: 'Vision-Guided Robotics',
      difficulty: 'Advanced',
      duration: '8–10 hrs',
      statement: 'Build a mini conveyor or simulator that uses a camera classifier to sort small objects into two or three bins with a servo diverter.',
      outcome: 'A sorting rig or simulation with a trained classifier, servo diversion, a count log and measured sorting accuracy over 20 objects.',
      goal: 'connect a camera-based classifier to a physical sorting action and measure end-to-end accuracy rather than model accuracy alone',
      challenge: 'coordinating detection timing with object movement so the diverter fires at the right moment and misclassifications are visible',
      careers: ['Robotics engineer', 'Machine vision technician', 'Automation engineer'],
      intro: {
        simple: 'You will place a small conveyor or moving belt under a camera, classify passing objects and trigger a servo arm to push each object into the right bin.',
        problem: 'Factory sorting needs vision and motion to work together; a model that is accurate on still photos can still fail when objects move and timing is tight.',
        beneficiaries: 'Manufacturing learners, robotics students and makers exploring industrial automation.',
        create: 'A conveyor rig (or Webots simulation), a camera with a Teachable Machine or TensorFlow Lite classifier, an Arduino or Pico controlling a servo, and a test log of 20+ passes.'
      },
      eli5: [
        'Imagine a tiny airport baggage belt. Suitcases move past a camera, and a helper looks at each one.',
        'If it sees a red block, it pushes it into the red bin. If it sees a blue block, it pushes it into the blue bin.',
        'The helper has to decide at the right moment, not too early and not too late.',
        'You send twenty blocks down the belt and count how many land in the correct bin. That count is the real test.'
      ],
      concepts: [
        C('End-to-end accuracy', 'Measuring correct sorting outcomes from detection through actuation, not just classification accuracy on still images.', 'Motion blur, timing errors and mechanical misses all reduce real performance, so only the full pipeline can be evaluated.', 'Manufacturing quality teams measure first-pass yield of the complete process.'),
        C('Trigger timing', 'Matching the moment of classification with the object’s position at the diverter.', 'Even a correct prediction sorts into the wrong bin if the servo fires too early or late.', 'Industrial vision systems use encoders and photo-eyes to synchronise actuators with moving parts.'),
        C('Latency budgeting', 'Adding up camera capture, inference and actuator response time against belt speed and spacing.', 'It sets a safe maximum belt speed and tells you where to optimise.', 'Robotics teams budget compute, network and actuation latency for real-time control.')
      ],
      technologies: [
        C('Raspberry Pi and Camera Module', 'A small computer with a camera that can run lightweight vision models locally.', 'It captures frames and runs the classifier near the conveyor without relying on a cloud connection.', 'Vision-guided robots and smart cameras often use Raspberry Pi-class hardware.'),
        C('Teachable Machine or TensorFlow Lite', 'Tools for training and running image classifiers on a small set of objects.', 'They let you build a reliable classifier for coloured blocks or simple shapes in under an hour.', 'Edge AI prototypes commonly use TensorFlow Lite models on embedded devices.'),
        C('Arduino or servo diverter', 'A microcontroller and servo that push the object into the appropriate lane.', 'It turns the classification decision into a physical sorting action at a controlled position.', 'Conveyor diverters and robotic arms use servo or pneumatic actuators for sorting.')
      ],
      frameworks: ['Raspberry Pi OS', 'Python', 'Teachable Machine or TensorFlow Lite', 'Arduino / servo PWM', 'Webots simulation (alternative)'],
      tools: ['Raspberry Pi 4 or better with camera', 'Small conveyor belt kit or a DIY belt with a motor', 'Micro servo and diverter paddle', '20+ coloured blocks or safe small objects', 'Or a Webots conveyor simulation if hardware is unavailable'],
      scope: {
        startingPoint: 'A classifier trained on two or three clearly different objects, and a conveyor or simulation that moves objects past a fixed camera position.',
        boundary: 'Two or three classes, one diverter and one bin per class, at least 20 test runs. No industrial PLC integration, multi-arm coordination, high-speed belts or unsafe objects.',
        completion: 'The system sorts at least 16 of 20 objects correctly end to end, the log records prediction, confidence and actual bin, the timing offset is tuned from test evidence, and the report distinguishes classifier errors from timing or mechanical failures.'
      },
      stack: {
        recommended: ['Raspberry Pi + camera', 'Teachable Machine or TensorFlow Lite classifier', 'Arduino or GPIO-driven servo diverter', 'Simple belt kit'],
        alternatives: ['Webots conveyor simulation with Python', 'LEGO SPIKE Prime with a colour sensor and hub camera for a simpler build'],
        rationale: 'Training the classifier in Teachable Machine keeps the AI step quick, so most effort goes into the timing and physical reliability that define a real sorting system.'
      },
      prompt: {
        analogy: 'a tiny airport baggage belt where a camera spots each suitcase and a helper pushes it into the right chute at exactly the right moment',
        focus: 'Measure the whole pipeline, not the model alone. Start with the belt stopped, then slow it down and tune timing with evidence.',
        checks: ['Run 20 objects with the belt stopped and record classifier accuracy separately.', 'Run 20 objects at normal speed and compare end-to-end sorting accuracy, logging timing misses separately.', 'Change only the trigger delay, rerun 20 objects and record whether end-to-end accuracy improves.'],
        safeguard: 'mains-voltage motors or exposed moving belts without guarding, fingers near nip points, or sorting sharp, hot or hazardous objects',
        firstQuestion: 'Do you have conveyor hardware, or should we design this in the Webots simulator first?',
        next: ['Add a small dashboard showing counts per bin and confidence trends.', 'Explore Artificial Intelligence project 02 to improve the classifier with more varied training photos.']
      }
    },
    {
      id: 'robotics-07',
      title: 'ESPHome Voice Satellite for Home Assistant',
      category: 'Voice Interfaces',
      difficulty: 'Advanced',
      duration: '8–10 hrs',
      statement: 'Build or configure a voice satellite that sends wake-word audio to Home Assistant Assist, controls three virtual devices and confirms risky actions.',
      outcome: 'A working local voice pipeline controlling three simulated devices, with wake-word tests, intent fallback and a safety confirmation log.',
      goal: 'assemble a local voice assistant pipeline and learn how wake word, speech-to-text, intent handling and text-to-speech work together',
      challenge: 'configuring audio capture, wake-word detection and pipeline stages reliably while keeping risky commands behind confirmation',
      careers: ['Smart home integrator', 'Embedded audio engineer', 'Voice interaction designer'],
      intro: {
        simple: 'You will set up a microphone device near your computer that listens for a wake word and sends your request to Home Assistant, which understands and performs the action.',
        problem: 'Cloud voice assistants send audio to distant servers and rarely let you inspect or limit what happens to your words. A local pipeline is more private and educational but needs careful configuration.',
        beneficiaries: 'Smart home enthusiasts, privacy-conscious households and developers learning voice user interfaces.',
        create: 'Either an ESP32-S3 voice satellite running ESPHome or a Home Assistant Assist satellite on a phone or computer, a local or cloud STT/TTS pipeline and three virtual devices for safe testing.'
      },
      eli5: [
        'A voice helper has four small jobs in a row. First it listens for its name, like Hey Jarvis.',
        'Then it writes down what you said. Then it works out what you want, like turn on the lamp.',
        'Finally it does the job and speaks back to you: the lamp is on.',
        'You test each job separately. You also make sure it asks before doing something risky, like turning on the heater.'
      ],
      concepts: [
        C('Wake-word detection', 'A small model listening locally for a specific phrase before recording or sending audio.', 'It keeps the system from processing every word spoken in the room and makes hands-free use practical.', 'Smart speakers and voice satellites run wake-word models continuously on low-power hardware.'),
        C('Speech pipeline stages', 'The sequence of wake word, speech-to-text, intent recognition, action and text-to-speech.', 'Understanding each stage separately makes failures diagnosable, such as bad transcription versus misunderstood intent.', 'Voice assistants and contact-centre IVR systems are built as pipelines of specialised services.'),
        C('Local vs cloud processing', 'Choosing which speech and language steps run on your own hardware and which use external services.', 'Local processing protects privacy but can need more setup and compute; cloud steps may be faster or more accurate.', 'Privacy-focused smart homes mix local wake words with optional cloud speech engines.')
      ],
      technologies: [
        C('Home Assistant Assist', 'An open-source voice pipeline built into Home Assistant with wake-word, STT, intent and TTS stages.', 'It exposes each pipeline stage with settings and logs, making the voice architecture visible.', 'Home Assistant users control their homes by voice locally or with optional cloud services.'),
        C('ESPHome voice satellite', 'Firmware for ESP32-S3 microphone boards that streams audio when a wake word is detected.', 'It provides a dedicated hardware satellite without a phone or computer in the room.', 'ESPHome powers many local smart-home devices and voice satellites.'),
        C('Whisper, Piper or Home Assistant Cloud', 'Speech-to-text and text-to-speech engines usable in Assist pipelines.', 'They convert speech into commands and responses in a natural voice.', 'Open-source voice projects commonly pair Whisper transcription with Piper speech synthesis.')
      ],
      frameworks: ['Home Assistant', 'ESPHome', 'Home Assistant Assist pipeline', 'Whisper / Piper (local) or Home Assistant Cloud'],
      tools: ['Home Assistant OS or container', 'ESP32-S3 voice satellite board with microphone and speaker, or the Home Assistant companion app as satellite', 'Three virtual helpers (light, fan, heater)', 'Home Assistant Assist debug tools'],
      scope: {
        startingPoint: 'A running Home Assistant instance with Assist enabled, three virtual helpers created and working text commands in the Assist chat box.',
        boundary: 'One voice satellite, one pipeline for English (or your chosen supported language) and three virtual devices. No real locks, heaters, cameras or security systems; no custom wake-word training or multi-room satellite fleet.',
        completion: 'Wake word activates the satellite at least eight times out of ten attempts, commands control all three virtual devices, an unknown sentence produces a helpful fallback, a risky command requires spoken confirmation, and the Assist debug log shows each pipeline stage for three sample commands.'
      },
      stack: {
        recommended: ['Home Assistant Assist', 'ESPHome Voice Assistant satellite (ESP32-S3)', 'Whisper + Piper for local STT/TTS', 'Virtual helpers for testing'],
        alternatives: ['Home Assistant companion app as a microphone satellite', 'Home Assistant Cloud for easier STT/TTS while keeping local wake word'],
        rationale: 'Home Assistant’s Assist debug view shows where each voice request goes, while starting with virtual helpers removes the risk of real appliances misbehaving.'
      },
      prompt: {
        analogy: 'a relay team of four helpers: one listens for the name, one writes the words, one understands the job and one speaks back',
        focus: 'Debug each pipeline stage separately before blaming the model. Keep all risky commands behind confirmation and test only with virtual devices.',
        checks: ['Test the pipeline in text mode with five typed commands and confirm intents resolve correctly.', 'Test wake word and speech at least ten times, recording activation rate and transcription errors.', 'Try a risky command and an unclear sentence; verify confirmation and fallback responses, and inspect the Assist debug log for each case.'],
        safeguard: 'connecting real locks, heaters, alarms or cameras, enabling a cloud service without checking its data policy, or placing a satellite where it records private conversations',
        firstQuestion: 'Do you have an ESP32-S3 voice board, or will you start with the Home Assistant app as a satellite, and which language should the pipeline use?',
        next: ['Create a custom sentence for a routine such as goodnight that controls two helpers safely.', 'Explore Agentic AI project 10 to compare intent rules with an LLM conversation agent under safety gates.']
      }
    },
    {
      id: 'robotics-08',
      title: 'Autonomous Maze-Solving Robot',
      category: 'Autonomous Navigation',
      difficulty: 'Advanced',
      duration: '8–10 hrs',
      statement: 'Program a simulated robot to explore an unknown maze, remember walls and find the goal, then compare two navigation strategies.',
      outcome: 'A Webots maze simulation with a working autonomous solver, route visualisation and a comparison of two algorithms across five trials.',
      goal: 'teach a simulated robot to explore and navigate an unknown maze using sensor data, mapping and a tested decision strategy',
      challenge: 'turning noisy distance sensors into reliable wall memory and choosing between a simple reactive rule and a planned route',
      careers: ['Robotics software engineer', 'Autonomy engineer', 'Simulation developer'],
      intro: {
        simple: 'You will use the free Webots simulator to place a robot in a maze it has never seen and program it to find its way to the exit on its own.',
        problem: 'Autonomous robots must make decisions from limited sensor information; a simulator lets you test navigation safely and repeatably before touching hardware.',
        beneficiaries: 'Robotics students, competition teams and developers learning mapping and path-planning concepts.',
        create: 'A Webots world with a generated maze, a robot controller in Python, a wall-following baseline, a better solver such as flood-fill or BFS on a discovered map, and a trial report.'
      },
      eli5: [
        'Imagine walking through a maze with a blindfold that only lets you feel the walls right beside you and see a little ahead.',
        'You keep a small map in your head. When you touch a wall, you draw it on your map so you do not forget.',
        'A simple plan is to keep your left hand on the wall and keep walking. A smarter plan is to mark where you have been and choose the shortest path to places you have not explored.',
        'You run the same maze five times with both plans and compare which one gets out faster and why.'
      ],
      concepts: [
        C('Reactive navigation', 'Choosing the next move directly from current sensor readings, such as always following the left wall.', 'It is simple and needs little memory, making it a good baseline for understanding failures in complex mazes.', 'Reactive behaviours are used in simple obstacle avoidance and wall-following robots.'),
        C('Mapping and graph search', 'Building a grid map from discovered walls and using breadth-first search to plan a route to unvisited cells.', 'Remembering explored space lets the robot avoid loops and find shorter paths than a purely reactive rule.', 'Robot vacuum cleaners and warehouse robots build maps and plan routes using graph search.'),
        C('Simulation-based evaluation', 'Running repeated controlled trials in simulation to compare algorithms fairly before real-world testing.', 'It makes results repeatable and safe while exposing edge cases such as sensor noise and dead ends.', 'Robotics and autonomous vehicle teams rely heavily on simulation for testing and regression checks.')
      ],
      technologies: [
        C('Webots', 'An open-source robot simulator with 3D physics, sensors and a Python controller API.', 'It provides ready robot models and lets you generate mazes without buying hardware.', 'Universities and robotics companies use Webots for teaching and prototyping autonomous behaviours.'),
        C('Python controller', 'Code that reads sensor values and commands wheel velocities in the simulated robot.', 'It implements wall following, map updates and path planning in a readable language.', 'Most robotics prototypes and autonomy stacks use Python or C++ controllers.'),
        C('Graph search (BFS) and grid maps', 'Data structures and algorithms for representing explored cells and finding shortest routes.', 'They convert sensor observations into decisions a robot can execute step by step.', 'Warehouse robots and game characters use grid search and path planning extensively.')
      ],
      frameworks: ['Webots', 'Python', 'Breadth-first search', 'Left-wall-following baseline', 'Grid-based mapping'],
      tools: ['Webots R2023 or newer', 'Python 3', 'A maze world with walls and a goal marker (or a maze generator)', 'Matplotlib for plotting the discovered map', 'A trial log spreadsheet'],
      scope: {
        startingPoint: 'Webots installed and a simple wheeled robot with two distance sensors and wheel encoders driving in an empty arena.',
        boundary: 'One simulated maze up to 15 by 15 cells, two algorithms and five trials per algorithm. No physical robot, SLAM libraries, ROS integration, dynamic obstacles or multi-robot coordination.',
        completion: 'The reactive baseline reaches the goal in at least three of five trials, the map-based solver reaches the goal in at least four of five trials, trial logs record steps and time, and the comparison explains at least two failure cases from sensor noise or maze structure with supporting plots.'
      },
      stack: {
        recommended: ['Webots', 'Python robot controller', 'Left-wall-following baseline + BFS on discovered grid', 'Matplotlib map visualisations'],
        alternatives: ['LEGO EV3 or SPIKE with a physical maze', 'CoppeliaSim or Gazebo with ROS 2 for a more advanced route'],
        rationale: 'Webots is free, runs on typical laptops and removes hardware cost and safety risks while preserving realistic sensor noise and motion constraints.'
      },
      prompt: {
        analogy: 'exploring a maze while remembering walls you have touched, then comparing a keep-your-hand-on-the-wall trick with drawing a map and choosing the shortest route',
        focus: 'Build the simplest baseline first and measure it on the same maze. Every planner claim must be backed by logged trials and failure analysis.',
        checks: ['Run the left-wall-following controller five times on the same generated maze and record success, steps and time.', 'Run the map-based controller on the same five seeds and confirm the discovered map is plotted correctly.', 'Introduce sensor noise or a dead-end maze layout deliberately and document how each algorithm fails.'],
        safeguard: 'testing navigation on a real robot near people or stairs, or claiming real-world autonomy from simulation results alone',
        firstQuestion: 'Which Webots robot model are you starting from, and how large should the first maze be?',
        next: ['Add a dynamic obstacle and re-evaluate path replanning.', 'Explore Robotics & IoT project 06 to apply vision-guided decisions to a physical sorter.']
      }
    },
    {
      id: 'robotics-09',
      title: 'IoT Air Quality Alert Box',
      category: 'Environmental Sensing',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Build a desk-side air quality monitor that reads particulate matter, shows status locally and sends an alert when pollution crosses a threshold.',
      outcome: 'A working PM2.5 monitor with an OLED status display, 60-second logging, a dashboard and a tested alert workflow.',
      goal: 'build a local air quality monitor that presents readings clearly and alerts reliably when air quality deteriorates',
      challenge: 'interpreting raw particulate sensor readings sensibly and designing alerts that inform without spamming',
      careers: ['Environmental IoT developer', 'Indoor air quality technician', 'Embedded data engineer'],
      intro: {
        simple: 'You will connect a particulate sensor to an ESP32, show air quality on a small screen and send readings to a dashboard with an alert when fine dust gets too high.',
        problem: 'Indoor air pollution from cooking, candles and traffic is invisible, and cheap monitors often show raw numbers with no context or warning.',
        beneficiaries: 'Students, households, classrooms and small offices that want to understand and improve indoor air.',
        create: 'An ESP32 with a particulate sensor and OLED display, firmware converting readings into a simple status, a Home Assistant or Node-RED dashboard and an alert rule with cooldown.'
      },
      eli5: [
        'The air has tiny pieces of dust you cannot see, like smoke from a candle or a bus outside.',
        'A small sensor counts those pieces by shining light inside a little box and watching how they scatter it.',
        'Your device shows green when the air is clear, yellow when it is getting dusty and red when you should open a window.',
        'It writes the number down every minute and sends a message if the air stays bad, but not again and again every second.'
      ],
      concepts: [
        C('Particulate matter sensing', 'Measuring tiny airborne particles such as PM2.5 using laser scattering sensors.', 'PM2.5 is a widely used indicator of air quality, and low-cost sensors can reveal real changes indoors.', 'Air purifiers, weather stations and civic sensor networks use optical particulate sensors.'),
        C('Alert cooldowns', 'Suppressing repeated alerts for the same ongoing condition until a quiet period has passed.', 'Without cooldowns a sustained high reading produces a flood of notifications that people start ignoring.', 'Monitoring platforms use cooldowns and severity levels to keep alerts meaningful.'),
        C('Sensor warm-up and placement', 'Allowing sensors to stabilise and positioning them away from direct smoke or airflow for representative readings.', 'Low-cost sensors drift and respond strongly to local events, so placement and warm-up affect data quality.', 'Environmental monitoring guidelines specify siting and calibration for low-cost sensors.')
      ],
      technologies: [
        C('ESP32 and PMS5003 or SPS30', 'A Wi-Fi microcontroller paired with an optical particulate matter sensor.', 'They measure PM2.5 and PM10, drive a local display and publish readings over Wi-Fi.', 'DIY and commercial air quality monitors commonly use optical particle sensors.'),
        C('SSD1306 OLED display', 'A small screen for showing current readings and status without opening an app.', 'Local visibility makes the device useful even when the network or dashboard is unavailable.', 'Thermostats, meters and appliances use small OLED or LCD displays for instant feedback.'),
        C('Home Assistant or Node-RED + Telegram or email', 'A dashboard and automation layer for graphs and alerts.', 'They store readings, show trends and send threshold alerts through familiar channels.', 'Environmental monitoring projects often visualise and alert through Home Assistant and Node-RED.')
      ],
      frameworks: ['Arduino / ESP32', 'Home Assistant or Node-RED', 'MQTT', 'PMS5003 / SPS30 library', 'SSD1306 display library'],
      tools: ['ESP32', 'PMS5003 or SPS30 sensor', 'SSD1306 OLED display', 'Breadboard and wires', 'Home Assistant or Node-RED', 'Telegram bot or test email for alerts'],
      scope: {
        startingPoint: 'A sensor reporting plausible raw values over serial and an OLED showing a simple test message.',
        boundary: 'One indoor sensor, PM2.5 as primary metric, local display, 60-second logging, one alert threshold with cooldown and a 3-day test. No calibration lab, outdoor weatherproofing, HVAC control or medical advice.',
        completion: 'Readings are logged once per minute for at least 24 hours without gaps longer than five minutes, the OLED status matches the dashboard, a raised threshold triggers a single alert and a recovery message, and the report compares readings with one reference event such as cooking or opening a window.'
      },
      stack: {
        recommended: ['ESP32 + PMS5003', 'SSD1306 OLED', 'ESPHome or Arduino MQTT firmware', 'Home Assistant with a Telegram or email alert'],
        alternatives: ['Raspberry Pi Pico W + SPS30 with MicroPython', 'Node-RED dashboard instead of Home Assistant'],
        rationale: 'ESPHome or a small MQTT sketch handles sensor timing and reconnection, while Home Assistant provides history charts and alerts without custom servers.'
      },
      prompt: {
        analogy: 'a little weather station for the air inside your room that shows green, yellow or red and sends one reminder to open a window',
        focus: 'Make alerts calm and data honest. Mark sensor warm-up and missing readings explicitly, and never present low-cost readings as medical-grade measurements.',
        checks: ['Compare OLED, serial and dashboard readings for the same moment and confirm they show the same values and units.', 'Create a real spike safely (for example near a candle or while cooking, supervised) and verify one alert fires, then a recovery notice.', 'Leave the device running for 24 hours and count missing minutes in the log.'],
        safeguard: 'placing the sensor near flames or hot surfaces, giving health advice from uncalibrated readings, or sending alerts to shared channels with others',
        firstQuestion: 'Which particulate sensor do you have, and where in your home or classroom will you place the monitor for a fair 24-hour test?',
        next: ['Add an optional second sensor for temperature and humidity compensation.', 'Explore Robotics & IoT project 02 to build a more general MQTT telemetry dashboard.']
      }
    },
    {
      id: 'robotics-10',
      title: 'Model Rover Telemetry Dashboard',
      category: 'Telemetry & Edge',
      difficulty: 'Advanced',
      duration: '8–10 hrs',
      statement: 'Instrument a small rover or bench rig to stream speed, heading and battery data over Wi-Fi to a live dashboard that logs every run.',
      outcome: 'A telemetry link publishing at 1 Hz, a live dashboard with gauges and a track plot, plus a packet-loss and reconnect test report.',
      goal: 'build a real-time telemetry pipeline from a moving or bench-mounted rover to a live operations dashboard and make it resilient to disconnects',
      challenge: 'maintaining timely, ordered telemetry over unreliable Wi-Fi while keeping the embedded device responsive to control and safety tasks',
      careers: ['Embedded IoT engineer', 'Robotics data engineer', 'Telemetry systems developer'],
      intro: {
        simple: 'You will add sensors to a small rover or bench rig and send live measurements such as speed, direction and battery level to a dashboard you can watch while it moves.',
        problem: 'Robots without telemetry are hard to debug; you cannot tell whether a strange turn came from a motor, a sensor or code without recorded data.',
        beneficiaries: 'Robotics teams, competition builders and engineers learning real-time data pipelines.',
        create: 'A Raspberry Pi Pico W or ESP32 rig with an IMU and optional motor encoders, MQTT or WebSocket telemetry, a Node-RED or Grafana dashboard and a CSV log of runs.'
      },
      eli5: [
        'Imagine your rover wears a smart watch that tells your computer how fast it is going, which way it faces and how much battery it has left.',
        'Every second it sends a tiny report card over Wi-Fi.',
        'Your dashboard draws a speed needle and a little map of the path it travelled.',
        'You test what happens when the Wi-Fi is switched off for ten seconds: the rover should keep going and the dashboard should show a gap, not made-up numbers.'
      ],
      concepts: [
        C('Real-time telemetry', 'Continuously collecting and transmitting measurements with timestamps for live monitoring and later analysis.', 'It lets engineers observe system behaviour without attaching cables and diagnose failures from recorded data.', 'Race cars, drones and satellites all stream telemetry to engineers in real time.'),
        C('Message loss and ordering', 'Designing protocols to detect missing, late or out-of-order messages.', 'Wireless links drop packets; dashboards and logs need sequence numbers and timestamps to reveal gaps honestly.', 'Industrial protocols and streaming systems include sequence IDs and quality flags.'),
        C('Edge buffering', 'Storing recent readings locally when the network is unavailable and sending them when the link returns.', 'Short disconnects are normal on moving robots, and buffering prevents gaps without blocking control loops.', 'IoT gateways and remote sensors buffer data during outages before syncing.')
      ],
      technologies: [
        C('Raspberry Pi Pico W with MicroPython or ESP32', 'A microcontroller with Wi-Fi that can read sensors and publish messages while controlling motors.', 'It handles real-time I/O and networking together at low cost and power.', 'Small robots and IoT devices commonly use Pico W and ESP32 boards.'),
        C('MPU6050 IMU and wheel encoders', 'Sensors for orientation, acceleration and wheel rotation used to estimate heading and speed.', 'They provide the motion data that makes telemetry meaningful and lets you compare commanded versus actual motion.', 'Self-balancing robots, drones and vehicles use IMUs and encoders for state estimation.'),
        C('MQTT + Node-RED or Grafana', 'A messaging protocol and dashboard stack for streaming and visualising device data.', 'They provide decoupled transport, live gauges, charts and historical storage.', 'Operations dashboards frequently combine MQTT ingestion with Node-RED or Grafana visualisation.')
      ],
      frameworks: ['MicroPython or Arduino', 'MQTT', 'Node-RED or Grafana', 'MPU6050 library', 'Optional: InfluxDB for time-series storage'],
      tools: ['Raspberry Pi Pico W or ESP32', 'MPU6050 IMU and optional encoders', 'Small rover chassis or bench rig', 'Mosquitto broker + Node-RED', 'Laptop and phone hotspot for network tests'],
      scope: {
        startingPoint: 'A rover or rig with working motors and a serial printout of IMU readings, plus a local MQTT broker and Node-RED running on your computer.',
        boundary: 'One device publishing at least three metrics at 1 Hz, a live dashboard and a logged run of at least three minutes. No autonomous navigation, camera streaming, cloud fleet management or real-time control over the internet.',
        completion: 'Dashboard updates within two seconds at 1 Hz, heading and speed track match what the rover physically did, switching off Wi-Fi for ten seconds produces a visible gap and buffered recovery, and the run log lets you reconstruct the path on a plot.'
      },
      stack: {
        recommended: ['Raspberry Pi Pico W + MicroPython', 'MPU6050 + encoder inputs', 'MQTT with Mosquitto', 'Node-RED dashboard + CSV or InfluxDB logging'],
        alternatives: ['ESP32 with Arduino and Grafana Cloud', 'ROS 2 micro-ROS telemetry for a more advanced route'],
        rationale: 'Pico W is cheap and dependable for I/O, MQTT keeps the telemetry link simple, and Node-RED turns topic data into gauges and charts quickly.'
      },
      prompt: {
        analogy: 'a smart watch on your rover sending a tiny report card every second so your computer can draw its speed and path',
        focus: 'Never block the control loop on network calls. Timestamp and sequence every message, show gaps honestly and test disconnects explicitly.',
        checks: ['Publish for three minutes and compare the number of dashboard messages with the number sent, accounting for every missing sequence number.', 'Switch off Wi-Fi for ten seconds while the rover continues, then confirm buffered readings appear with original timestamps.', 'Drive a known shape such as a square or straight line and compare the plotted path with the physical route.'],
        safeguard: 'driving a rover near stairs, roads or people, connecting the MQTT broker to the public internet without authentication, or sending high-rate data over a metered mobile connection',
        firstQuestion: 'Will you instrument a wheeled rover or build a bench rig first, and which sensors do you already have?',
        next: ['Add a command channel with acknowledgements and safety limits.', 'Explore Cloud Computing project 43 to store and process uploaded run logs in the cloud.']
      }
    }
  ]);
})();
