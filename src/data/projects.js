export const projects = [
  {
    slug: 'exo-skeleton',
    title: 'Exo-Skeleton',
    affiliation: 'Osmania University (R&D)',
    year: '',
    summary:
      'An industrial application exoskeleton designed to protect workers from musculoskeletal disorders caused by heavy lifting and overhead tool work.',
    body: [
      'The Industrial Application Exo-Skeleton (IAES) supports the lower back and upper extremities of workers at risk of musculoskeletal disorders. The biggest obstacles in existing exoskeletons were high cost, bulkiness, and lack of flexibility — this project compared mechanical and electrical designs to address them.',
      'Three upper-body muscles — the deltoid, latissimus dorsi, and pectoralis major — were used as EMG sensor inputs to trigger motors through a controller. Several activation functions were tested, with a sigmoid function giving the best results.',
      'EMG sensors proved delicate and error-prone under changes in body position and environment, highlighting the need for better sensors and signal processing. EMG analysis was used to identify the electrode placements that produced the most reliable readings.',
    ],
    thumbnail: '/images/thumbs/exo-skeleton.jpg',
    images: ['/images/exo-skeleton/1.jpg', '/images/exo-skeleton/2.jpg', '/images/exo-skeleton/3.jpg', '/images/exo-skeleton/4.jpg', '/images/exo-skeleton/5.jpg'],
    video: null,
  },
  {
    slug: 'wrist-prediction',
    title: 'Wrist Position Prediction Model',
    affiliation: 'University of Michigan',
    year: '',
    summary:
      'A two-part machine learning pipeline that predicts wrist position from EMG data, with applications in sports analytics, rehabilitation, and human-computer interaction.',
    body: [
      'Part one uses MoveNet, a pose-estimation model, together with TensorFlow to detect and track human body joints across image sequences.',
      'Part two combines the resulting joint-position data with EMG data to train a neural network. The earlier layers of the network are frozen, and the final model is trained only on EMG data to predict wrist position.',
      'Potential applications include sports analytics, rehabilitation, and human-computer interaction.',
    ],
    thumbnail: '/images/thumbs/wrist-prediction.jpg',
    images: ['/images/wrist-prediction/1.jpg', '/images/wrist-prediction/2.jpg', '/images/wrist-prediction/3.jpg', '/images/wrist-prediction/4.jpg'],
    video: null,
  },
  {
    slug: 'oxygen-concentrator',
    title: 'O2 — Oxygen Concentrator',
    affiliation: 'Active Labs',
    year: '',
    summary:
      'Locally sourced oxygen concentrators built in India during the COVID-19 oxygen crisis, aimed at upskilling the local workforce for long-term production.',
    body: [
      'During the COVID-19 oxygen crisis in India, this project set out to build locally sourced oxygen concentrators — with the broader goal of upskilling the local workforce and creating long-term manufacturing and maintenance capability, rather than a one-off fix.',
      'The team built a concentrator at Active Labs, calculated the sieve quantity needed to hit target output flow, and wrote embedded test code to push the unit toward higher oxygen concentrations.',
      'The ultimate goal was production capability for the Oxikit design, intended for COVID-19 wards.',
    ],
    thumbnail: '/images/thumbs/oxygen-concentrator.jpg',
    images: ['/images/oxygen-concentrator/1.jpg', '/images/oxygen-concentrator/2.jpg'],
    video: { label: 'speech.mp4', src: null },
  },
  {
    slug: 'wander-way',
    title: 'Wander Way',
    affiliation: 'Osmania University (R&D)',
    year: '',
    summary:
      'A self-balancing Segway-style vehicle with IoT-enabled remote lock, unlock, and location tracking, built for in-campus rental transport.',
    body: [
      'Wanderway is a self-balancing personal transporter. An MPU6050 sensor handles self-balancing, and instead of leaning or conventional steering, an analog button controls direction — its values feed into PID equations that keep the vehicle balanced while steering.',
      'An ESP32 module with GSM/GPS adds IoT features: locking and unlocking from a mobile app, plus live location tracking in the same app. A theft alarm was considered as a future addition.',
      'The project targeted in-campus rental transport as its primary use case.',
    ],
    thumbnail: '/images/thumbs/wander-way.jpg',
    images: ['/images/wander-way/1.jpg', '/images/wander-way/2.jpg', '/images/wander-way/3.jpg'],
    video: null,
  },
  {
    slug: 'trebax',
    title: 'Trebax — Smart Chess',
    affiliation: 'Osmania University (R&D)',
    year: '',
    summary:
      'A smart chessboard that merges physical and digital play, letting two boards in different locations mirror each other move for move.',
    body: [
      'Trebax merges a physical chessboard with digital chess. Sensors and wireless communication let two boards in different locations stay in sync, so players can compete on physical boards from anywhere in the world.',
      'An H-bot mechanism gives each board two-axis movement, letting pieces move themselves across the board. Piece movement is programmed, and a data structure tracks the state of the board at all times.',
      'Planned features include move suggestions and in-game analysis.',
    ],
    thumbnail: '/images/thumbs/trebax.jpg',
    images: ['/images/trebax/1.jpg', '/images/trebax/2.jpg', '/images/trebax/3.jpg', '/images/trebax/4.jpg', '/images/trebax/5.jpg'],
    video: null,
  },
  {
    slug: 'smart-baggage',
    title: 'Smart Baggage',
    affiliation: 'Osmania University (R&D)',
    year: '',
    summary:
      'An image-processing system that speeds up airport baggage sorting by reading color tags on each bag.',
    body: [
      'This project improves airport baggage handling by using image processing to sort bags by color tag. It covers the full baggage handling system (BHS): inbound conveyor, gathering conveyor, sorting, and delivery to the aircraft.',
      'Core functions include volume regulation, load balancing, bag counting, and diverting bags via pushers or diverters. Color detection works by mixing red, green, and blue light at different intensities to identify each tag.',
      'The goal was to shorten passenger wait times and improve the overall airport experience.',
    ],
    thumbnail: '/images/thumbs/smart-baggage.jpg',
    images: ['/images/smart-baggage/1.jpg', '/images/smart-baggage/2.jpg', '/images/smart-baggage/3.jpg'],
    video: null,
  },
  {
    slug: 'mobile-robots',
    title: 'Mobile Robots',
    affiliation: 'Osmania University (R&D)',
    year: '',
    summary:
      'A swarm-intelligence project for coordinating multiple mobile robots under centralized control without collisions.',
    body: [
      'This project explores swarm intelligence for multi-robot coordination. Robots follow simple rules under centralized control, with image processing used to assign and color-code regions for each robot.',
      'The robots were programmed to avoid collisions with one another while operating in a shared space.',
      'Work on this project included setting up a publisher-subscriber node network and using rosserial so a microcontroller could communicate directly with roscore.',
    ],
    thumbnail: '/images/thumbs/mobile-robots.jpg',
    images: ['/images/mobile-robots/1.jpg', '/images/mobile-robots/2.jpg', '/images/mobile-robots/3.jpg', '/images/mobile-robots/4.jpg'],
    video: null,
  },
  {
    slug: 'rugby-bot',
    title: 'Semi-Autonomous Rugby Bot',
    affiliation: 'Robocon',
    year: '',
    summary:
      'A four-wheeled competition robot with independent kicking and passing mechanisms, built for Robocon.',
    body: [
      'The robot uses an octagonal chassis with four steerable wheels for tighter maneuverability than conventional drive layouts. Each wheel runs on a planetary gear motor, chosen for low noise, durability, and high torque.',
      'Each wheel casing connects by sprockets and a common chain, driven by a single "Super Hercules" motor that steers through about half a revolution.',
      'A PS2 controller sends commands to an Arduino Due, which drives Hercules motor drivers rated at 13A peak current. Kicking and passing run independently of the drive system, making the robot semi-autonomous.',
    ],
    thumbnail: '/images/thumbs/rugby-bot.jpg',
    images: ['/images/rugby-bot/1.jpg', '/images/rugby-bot/2.jpg'],
    video: { label: 'TeamRoboconMJCET_KickingMechanism.mp4', src: null },
  },
  {
    slug: 'quadruped',
    title: 'Quadruped',
    affiliation: 'Robocon',
    year: '',
    summary:
      'A four-legged robot with three degrees of freedom per leg, capable of any gait pattern.',
    body: [
      'This quadruped robot has three degrees of freedom per leg, allowing it to produce any gait. Each leg is driven by three motors, with optical incremental encoders (1500 PPR) placed at the hip, thigh, and knee.',
      'The hip rotates a full 360°, the thigh motor about 180°, and the ankle about 270°. Each motor runs on its own driver — the "Hercules" driver used here is rated at 13A.',
      'Three Arduino Due boards control the robot; their ARM Cortex processors make every pin interrupt- and PWM-capable, which was essential for coordinating that many motors and encoders.',
    ],
    thumbnail: '/images/thumbs/quadruped.jpg',
    images: ['/images/quadruped/1.jpg', '/images/quadruped/2.jpg', '/images/quadruped/3.jpg'],
    video: null,
  },
]

export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug)
