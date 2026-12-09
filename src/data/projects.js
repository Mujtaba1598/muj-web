// Schema per project:
// slug, title, affiliation, summary, body[] (paragraphs), thumbnail (also used as detail-page hero),
// images[] (extra gallery photos), videos[] ({src,label} — small local clips, playable inline),
// driveVideos[] ({id,label}) — Google Drive file ID, embedded via drive.google.com/file/d/ID/preview,
// pendingVideos[] ({label}) — large clips not yet hosted anywhere; still need a link.

export const projects = [
  {
    slug: 'smart-glasses',
    title: 'Smart Glasses',
    affiliation: '',
    summary:
      'A wearable device that reads facial muscle EMG signals to control a cursor, giving people with limb differences a more intuitive way to use everyday tech like laptops and phones.',
    body: [
      'People with limb differences are often locked out of everyday technology, since prosthetics make it hard to tap a trackpad or hold a phone the way the devices expect. This project set out to give them another way in, using a pair of glasses that reads EMG signals from facial muscles and translates them directly into cursor control.',
      'Reading intent from facial muscle activity turned out to be far more intuitive than the alternative most assistive tech defaults to, eye tracking. Eye movement is constantly doing other things, looking around, reading, reacting, which makes it a noisy channel for deliberate commands. Facial muscle gestures are something the user can trigger on purpose, making the control feel closer to a natural extension of intent.',
      'The system runs a generic classifier trained to recognize distinct facial muscle patterns and map them to cursor actions, which is then fine-tuned to each individual user. That two-stage approach, a broad model that then gets personalized, keeps setup time low while still adapting to the way each person’s muscles actually signal.',
    ],
    thumbnail: '/images/Smart glasses/main.web.jpg',
    images: [],
    videos: [],
    driveVideos: [{ id: '1ase6Kg_xeYWQwB7Hdupk5GB7Zv7shnL5', label: 'Demo' }],
    pendingVideos: [],
  },
  {
    slug: 'smart-leg',
    title: 'Wear OS App for Lower Limb Prosthetic',
    affiliation: '',
    summary:
      'A Wear OS companion app that adds haptic feedback and gesture-controlled mode switching to a lower limb prosthetic, giving users seven distinct settings for different activities.',
    body: [
      'This project paired a lower limb prosthetic with a smartwatch running Wear OS, using the watch as both a feedback channel and a controller. A haptic feedback system gives the user real-time cues about the prosthetic’s state without needing to look down at it.',
      'Mode switching is handled through hand gestures read by the smartwatch’s motion sensors, letting the user cycle between operational modes with a flick of the wrist instead of a physical button on the leg itself.',
      'The final system supports seven distinct settings, each tuned for a different activity, a meaningful jump in control and versatility over a prosthetic limited to one or two fixed modes.',
    ],
    thumbnail: '/images/smart leg/main.JPG',
    images: ['/images/smart leg/IMG_0910.JPG'],
    videos: [],
    pendingVideos: [],
  },
  {
    slug: 'intubation-bot',
    title: 'Intubation Robot',
    affiliation: 'University of Michigan, Critical Care Robotics Lab',
    summary:
      'A concept robot for intubating patients, combining continuum mechanics and soft robotics with an endoscope and image-guided navigation.',
    body: [
      'Built in the Critical Care Robotics Lab at the University of Michigan, this project explored whether a robot could safely intubate a patient. Several prototypes were built around continuum mechanics and soft robotics, paired with an endoscope to see and steer through the airway.',
      'Advanced image processing was used to guide the robot down the right track in real time, rather than relying on a pre-set path, since the system had to read the airway as it went and adjust.',
      'The team worked directly with a physician for clinical feedback on the design and workflow, and tested the prototypes on a mannequin to validate the approach before considering further development.',
    ],
    thumbnail: '/images/Intubation bot/main.web.jpg',
    images: ['/images/Intubation bot/5b8e6289-0e63-4afe-877c-3947458ee472.web.jpg'],
    videos: [{ src: '/images/Intubation bot/intub vid.mp4', label: 'Demo clip' }],
    driveVideos: [{ id: '1DCAVRrqiEnGe_5IN9OoVReiZ_TxRSELS', label: 'Full demo' }],
    pendingVideos: [],
  },
  {
    slug: 'exo-skeleton',
    title: 'Exo-Skeleton',
    affiliation: 'Osmania University (R&D)',
    summary:
      'An industrial application exoskeleton designed to protect workers from musculoskeletal disorders caused by heavy lifting and overhead tool work.',
    body: [
      'The Industrial Application Exo-Skeleton (IAES) supports the lower back and upper extremities of workers at risk of musculoskeletal disorders. The biggest obstacles in existing exoskeletons were high cost, bulkiness, and lack of flexibility, so this project compared mechanical and electrical designs to address them.',
      'Three upper-body muscles, the deltoid, latissimus dorsi, and pectoralis major, were used as EMG sensor inputs to trigger motors through a controller. Several activation functions were tested, with a sigmoid function giving the best results.',
      'EMG sensors proved delicate and error-prone under changes in body position and environment, highlighting the need for better sensors and signal processing. EMG analysis was used to identify the electrode placements that produced the most reliable readings.',
    ],
    thumbnail: '/images/exo-skeleton/main.jpeg',
    images: [],
    videos: [
      { src: '/images/exo-skeleton/EMG testing (online-video-cutter.com).mp4', label: 'EMG testing' },
      { src: '/images/exo-skeleton/Trial load.mp4', label: 'Trial load' },
    ],
    driveVideos: [{ id: '14_5GdRqXC-OR_2izienhfgTVkxmJmWbQ', label: 'Demo' }],
    pendingVideos: [],
  },
  {
    slug: 'wrist-prediction',
    title: 'Wrist Position Prediction Model',
    affiliation: 'University of Michigan',
    summary:
      'A two-part machine learning pipeline that predicts wrist position from EMG data, with applications in sports analytics, rehabilitation, and human-computer interaction.',
    body: [
      'Part one uses MoveNet, a pose-estimation model, together with TensorFlow to detect and track human body joints across image sequences.',
      'Part two combines the resulting joint-position data with EMG data to train a neural network. The earlier layers of the network are frozen, and the final model is trained only on EMG data to predict wrist position.',
      'Potential applications include sports analytics, rehabilitation, and human-computer interaction.',
    ],
    thumbnail: '/images/wrist-prediction/main.png',
    images: ['/images/wrist-prediction/animation.gif'],
    videos: [],
    pendingVideos: [],
  },
  {
    slug: 'oxygen-concentrator',
    title: 'O2 Oxygen Concentrator',
    affiliation: 'Active Labs',
    summary:
      'Locally sourced oxygen concentrators built in India during the COVID-19 oxygen crisis, aimed at upskilling the local workforce for long-term production.',
    body: [
      'During the COVID-19 oxygen crisis in India, this project set out to build locally sourced oxygen concentrators, with the broader goal of upskilling the local workforce and creating long-term manufacturing and maintenance capability, rather than a one-off fix.',
      'The team built a concentrator at Active Labs, calculated the sieve quantity needed to hit target output flow, and wrote embedded test code to push the unit toward higher oxygen concentrations.',
      'The ultimate goal was production capability for the Oxikit design, intended for COVID-19 wards.',
    ],
    thumbnail: '/images/oxygen-concentrator/main.web.jpg',
    images: ['/images/oxygen-concentrator/tcon.web.jpg'],
    videos: [{ src: '/images/oxygen-concentrator/concent.mp4', label: 'Concentrator test' }],
    driveVideos: [{ id: '1YmPb-tokdsd-YiuDIPv2Cm7UigryXNjx', label: 'Full demo' }],
    pendingVideos: [],
  },
  {
    slug: 'wander-way',
    title: 'Wander Way',
    affiliation: 'Osmania University (R&D)',
    summary:
      'A self-balancing Segway-style vehicle with IoT-enabled remote lock, unlock, and location tracking, built for in-campus rental transport.',
    body: [
      'Wanderway is a self-balancing personal transporter. An MPU6050 sensor handles self-balancing, and instead of leaning or conventional steering, an analog button controls direction, and its values feed into PID equations that keep the vehicle balanced while steering.',
      'An ESP32 module with GSM/GPS adds IoT features such as locking and unlocking from a mobile app, plus live location tracking in the same app. A theft alarm was considered as a future addition.',
      'The project targeted in-campus rental transport as its primary use case.',
    ],
    thumbnail: '/images/wander-way/main.png',
    images: ['/images/wander-way/seeg.png'],
    videos: [
      { src: '/images/wander-way/seg1.mp4', label: 'Self-balancing demo' },
      { src: '/images/wander-way/segwa (online-video-cutter.com).mp4', label: 'Ride demo' },
    ],
    pendingVideos: [],
  },
  {
    slug: 'trebax',
    title: 'Trebax Smart Chess',
    affiliation: 'Osmania University (R&D)',
    summary:
      'A smart chessboard that merges physical and digital play, letting two boards in different locations mirror each other move for move.',
    body: [
      'Trebax merges a physical chessboard with digital chess. Sensors and wireless communication let two boards in different locations stay in sync, so players can compete on physical boards from anywhere in the world.',
      'An H-bot mechanism gives each board two-axis movement, letting pieces move themselves across the board. Piece movement is programmed, and a data structure tracks the state of the board at all times.',
      'Planned features include move suggestions and in-game analysis.',
    ],
    thumbnail: '/images/trebax/main.jpeg',
    images: ['/images/trebax/Envisage.web.jpg'],
    videos: [
      { src: '/images/trebax/Demo (online-video-cutter.com).mp4', label: 'Demo' },
      { src: '/images/trebax/Bishop movement.mp4', label: 'Bishop movement' },
      { src: '/images/trebax/Knight movement.mp4', label: 'Knight movement' },
    ],
    pendingVideos: [],
  },
  {
    slug: 'smart-baggage',
    title: 'Smart Baggage',
    affiliation: 'Osmania University (R&D)',
    summary:
      'An image-processing system that speeds up airport baggage sorting by reading color tags on each bag.',
    body: [
      'This project improves airport baggage handling by using image processing to sort bags by color tag. It covers the full baggage handling system (BHS), including the inbound conveyor, gathering conveyor, sorting, and delivery to the aircraft.',
      'Core functions include volume regulation, load balancing, bag counting, and diverting bags via pushers or diverters. Color detection works by mixing red, green, and blue light at different intensities to identify each tag.',
      'The goal was to shorten passenger wait times and improve the overall airport experience.',
    ],
    thumbnail: '/images/smart-baggage/main.png',
    images: [
      '/images/smart-baggage/bagg.png',
      '/images/smart-baggage/nuss.png',
      '/images/smart-baggage/news.web.jpg',
    ],
    videos: [],
    pendingVideos: [],
  },
  {
    slug: 'mobile-robots',
    title: 'Mobile Robots',
    affiliation: 'Osmania University (R&D)',
    summary:
      'A swarm-intelligence project for coordinating multiple mobile robots under centralized control without collisions.',
    body: [
      'This project explores swarm intelligence for multi-robot coordination. Robots follow simple rules under centralized control, with image processing used to assign and color-code regions for each robot.',
      'The robots were programmed to avoid collisions with one another while operating in a shared space.',
      'Work on this project included setting up a publisher-subscriber node network and using rosserial so a microcontroller could communicate directly with roscore.',
    ],
    thumbnail: '/images/mobile-robots/main.web.jpg',
    images: ['/images/mobile-robots/Bot.jpeg'],
    videos: [{ src: '/images/mobile-robots/Trials (online-video-cutter.com).mp4', label: 'Trials' }],
    pendingVideos: [],
  },
  {
    slug: 'rugby-bot',
    title: 'Semi-Autonomous Rugby Bot',
    affiliation: 'Robocon',
    summary:
      'A four-wheeled competition robot with independent kicking and passing mechanisms, built for Robocon.',
    body: [
      'The robot uses an octagonal chassis with four steerable wheels for tighter maneuverability than conventional drive layouts. Each wheel runs on a planetary gear motor, chosen for low noise, durability, and high torque.',
      'Each wheel casing connects by sprockets and a common chain, driven by a single "Super Hercules" motor that steers through about half a revolution.',
      'A PS2 controller sends commands to an Arduino Due, which drives Hercules motor drivers rated at 13A peak current. Kicking and passing run independently of the drive system, making the robot semi-autonomous.',
    ],
    thumbnail: '/images/rugby-bot/main.web.jpg',
    images: [],
    videos: [],
    driveVideos: [{ id: '1aJZBMl7IzGDMXSVqS5xK4-Qj2qExy9NU', label: 'Kicking mechanism' }],
    pendingVideos: [],
  },
  {
    slug: 'quadruped',
    title: 'Quadruped',
    affiliation: 'Robocon',
    summary:
      'A four-legged robot with three degrees of freedom per leg, capable of any gait pattern.',
    body: [
      'This quadruped robot has three degrees of freedom per leg, allowing it to produce any gait. Each leg is driven by three motors, with optical incremental encoders (1500 PPR) placed at the hip, thigh, and knee.',
      'The hip rotates a full 360°, the thigh motor about 180°, and the ankle about 270°. Each motor runs on its own driver; the "Hercules" driver used here is rated at 13A.',
      'Three Arduino Due boards control the robot; their ARM Cortex processors make every pin interrupt- and PWM-capable, which was essential for coordinating that many motors and encoders.',
    ],
    thumbnail: '/images/quadruped/main.jpg',
    images: ['/images/quadruped/dg.web.jpg'],
    videos: [{ src: '/images/quadruped/Team Robocon MJCET 2019 (online-video-cutter.com).mp4', label: 'Robocon 2019' }],
    pendingVideos: [],
  },
]

export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug)
