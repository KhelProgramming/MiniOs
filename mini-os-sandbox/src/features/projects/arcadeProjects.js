import { PROJECTS } from './config';
import branchSource from './arcade-media/branch.webp';
import branchTerminal from './media/branch-terminal.webp';

const caseStudies = [
  {
    "id": "aleco",
    "arcadeId": "aleco",
    "title": "ALECO Attendance",
    "type": "Computer vision · Internship",
    "summary": "Two cameras feed an attendance system that records when enrolled personnel arrive and leave.",
    "stack": ["Python", "Flask", "InsightFace", "Node.js", "PostgreSQL", "React"],
    "points": [
      [
        "What I built",
        "I built this individually during my internship at Albay Electric Cooperative. I connected the camera recognition service to the attendance backend and built the dashboard for monitoring, registration, and reviewing records."
      ],
      [
        "Design decision",
        "I separated recognition from attendance storage. Python handles the camera frames and liveness checks. The Node.js service handles personnel records and attendance events, then sends live updates to the dashboard."
      ],
      [
        "How to verify it",
        "The project README documents a local check with two configured cameras and an enrolled test employee. Confirm the event in live monitoring, then in the saved ledger. The clip shows the ledger using sample records."
      ]
    ],
    "repo": "https://github.com/KhelProgramming/FacialRecognitionALECO"
  },
  {
    "id": "touch",
    "arcadeId": "touch",
    "title": "Touch",
    "type": "Machine learning · Input tools",
    "summary": "Control the mouse and an on-screen keyboard with hand gestures tracked by a webcam.",
    "stack": ["Python", "MediaPipe", "MLP"],
    "points": [
      [
        "From landmarks to input",
        "MediaPipe tracks hand landmarks. Rule-based gestures handle cursor movement and clicks, while an MLP handles higher-level commands such as hold and undo."
      ],
      [
        "Design decision",
        "Keeping pointer behavior rule-based lets the classifier focus on commands that need to be distinguished from one another."
      ],
      [
        "Try it",
        "The repository includes setup instructions and a tester configuration. The in-app gesture guide illustrates the pinch used for a left click."
      ]
    ],
    "repo": "https://github.com/KhelProgramming/Touch-Final"
  },
  {
    "id": "quickmart-pos",
    "arcadeId": "quickmart",
    "title": "QuickMartPOS",
    "type": "Desktop software · Retail",
    "summary": "A cash-only point of sale that takes a cashier from a barcode scan through checkout and receipt.",
    "stack": ["Java Swing", "MySQL"],
    "points": [
      [
        "Workflow",
        "A cashier opens a cash drawer session, adds products by barcode or search, takes a cash payment, and prints or saves a receipt."
      ],
      [
        "Engineering focus",
        "The code connects the cart, sale record, and cash drawer workflow. The README documents the cashier and admin roles and how to run the app locally."
      ]
    ],
    "repo": "https://github.com/KhelProgramming/QuickMartPOS"
  },
  {
    "id": "web-portfolio",
    "arcadeId": "portfolio",
    "title": "Between Deadlines",
    "type": "3D web · Build notes",
    "summary": "A 3D version of my desk, with a desktop inside the monitor and a pixel-art arcade for my work.",
    "stack": ["React", "Three.js", "React Three Fiber", "CSS3D"],
    "points": [
      [
        "Camera",
        "The camera moves from the room to the desk, then lines up with the monitor. The close-up gives the desktop and its applications room to be read."
      ],
      [
        "Monitor alignment",
        "In the live project, the 3D screen anchors an HTML iframe projected with CSS3DRenderer. MiniOS can use ordinary HTML controls while visually tracking the screen."
      ],
      [
        "Monitor input",
        "The monitor supports pointer, keyboard, and touch input. Project Arcade presents the case studies inside MiniOS."
      ]
    ]
  },
  {
    "id": "branch",
    "arcadeId": "branch",
    "title": "Branch Manager",
    "type": "Early work · First-year C",
    "summary": "My first-year final project, a terminal program for managing store branches, stock, budgets, and expenses.",
    "stack": ["C", "Linked lists", "CSV"],
    "points": [
      [
        "What I learned",
        "I wrote it from scratch. Linked lists held branch records, and CSV files let the program keep records between runs. I kept the original Bikol comments beside the code as a record of how I was learning."
      ]
    ]
  },
];

export const ALECO_FLOW = [
  ['Camera input', 'Outer entrance and inner lobby'],
  ['Recognize', 'Python, InsightFace, and a liveness check'],
  ['Record an event', 'Express and PostgreSQL'],
  ['Review attendance', 'React dashboard and live updates'],
];

export const arcadeProjects = caseStudies.map(study => {
  const project = PROJECTS.find(item => item.id === study.id);
  const images = project?.images ?? [
    { src: branchTerminal, label: 'Terminal output', alt: 'Branch Manager’s main menu and branch budgets from a run with sample data' },
    { src: branchSource, label: 'Source excerpt', alt: 'Linked-list struct from tryhard.c' },
  ];
  return { ...project, ...study, images };
});
