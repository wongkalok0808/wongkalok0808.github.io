export interface ProjectFeature {
  title: string;
  description: string;
  tone: string;
}

export interface ProjectStep {
  number: string;
  title: string;
  description: string;
}

export interface ProjectOverview {
  role: string;
  platform: string;
  tech: string;
  deliverable: string;
  deliverableLabel?: string;
}

export interface Project {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  eyebrow: string;
  description: string;
  tags: string[];
  image: string;
  tint: string;
  glow: string;
  tagTone: string;
  overview: ProjectOverview;
  background: string;
  features: ProjectFeature[];
  process: ProjectStep[];
  previewLabel: string;
  previews: { title: string; image: string }[];
}

export const projects: Project[] = [
  {
    id: "noahimals",
    number: "01",
    name: "NOAHIMALS",
    subtitle: "Educational Mini-Game Platform & Admin System",
    eyebrow: "Educational Game Project",
    description:
      "An interactive educational gaming platform for children featuring memory, quiz, and piano mini-games, complete with guest/member modes and a card reward system.",
    tags: ["Cocos Creator", "TypeScript", "PHP", "Game Logic"],
    image: "/images/project-noahimals.png",
    tint: "#f6ebe3",
    glow: "rgba(232, 168, 120, 0.35)",
    tagTone: "bg-[#ecd9c8] text-[#7a5540]",
    overview: {
      role: "Frontend Game Developer (with UI & Backend Team)",
      platform: "Web & Mobile Cross-Platform",
      tech: "Cocos Creator, TypeScript, PHP, RESTful API",
      deliverable: "Interactive Game Suite & Admin Integration",
    },
    background:
      "Noahimals started as a children-focused educational game initiative. I owned the playable Cocos Creator builds for mini-game logic, translated design concepts into interactive experiences, and collaborated with backend developers to sync points, card collections, and dynamic game lists through a PHP admin portal.",
    features: [
      {
        title: "Multi-Genre Mini-Games",
        description:
          "Memory pair-matching, quizzes, and a virtual piano built as self-contained interactive modules.",
        tone: "bg-[#f7e6d8]",
      },
      {
        title: "Guest & Member Modes",
        description:
          "Friction-free guest play alongside member progress saving for returning players.",
        tone: "bg-[#e4f0e8]",
      },
      {
        title: "Card & Point Rewards",
        description:
          "Collectible cards and points create an automated incentive loop after each session.",
        tone: "bg-[#f6e0e4]",
      },
      {
        title: "Admin Data Sync",
        description:
          "PHP backend integration for tracking users, inventories, and live game lists.",
        tone: "bg-[#e7e4f4]",
      },
    ],
    process: [
      {
        number: "01",
        title: "Concept Alignment",
        description: "Align gameplay goals with design direction.",
      },
      {
        number: "02",
        title: "Asset Integration",
        description: "Bring UI and animation assets into Cocos.",
      },
      {
        number: "03",
        title: "Mini-Game Logic",
        description: "Code matching, quiz, and piano mechanics.",
      },
      {
        number: "04",
        title: "Backend API Sync",
        description: "Connect points and cards to the portal.",
      },
      {
        number: "05",
        title: "Playtesting",
        description: "Refine controls, pacing, and difficulty.",
      },
    ],
    previewLabel: "Game Previews",
    previews: [
      { title: "Are You Sleeping?", image: "/images/noahimals-piano.png" },
      { title: "Math River", image: "/images/noahimals-math.png" },
      { title: "Admin Dashboard", image: "/images/noahimals-dashboard.png" },
    ],
  },
  {
    id: "upspring",
    number: "02",
    name: "UPSPRING",
    subtitle: "Corporate Medical Product Showcase & CMS Handover",
    eyebrow: "Medical Website",
    description:
      "A professional corporate and product showcase website for a medical supplies client, featuring custom WordPress layouts and a tailored client handover manual.",
    tags: ["WordPress", "Responsive Web", "Client Liaison", "Documentation"],
    image: "/images/project-upspring.png",
    tint: "#eef4fa",
    glow: "rgba(120, 160, 200, 0.3)",
    tagTone: "bg-[#d7e5f2] text-[#3f5f78]",
    overview: {
      role: "Web Developer & Primary Client Contact",
      platform: "Responsive Web (Desktop & Mobile)",
      tech: "WordPress, HTML5, CSS3, JavaScript",
      deliverable: "Live Website & Client User Manual",
    },
    background:
      "Upspring needed a trustworthy medical product catalog and a maintainable CMS. I acted as the primary client contact, translated designer mockups into a clean responsive WordPress site, managed change requests, and authored a step-by-step User Guide so non-technical staff could update products independently after handover.",
    features: [
      {
        title: "Structured Medical Catalog",
        description:
          "Clear product browsing structure tailored for medical supply discovery.",
        tone: "bg-[#dfeaf6]",
      },
      {
        title: "Responsive UI",
        description:
          "Desktop-to-mobile layouts polished for consistent brand presentation.",
        tone: "bg-[#e4f0e8]",
      },
      {
        title: "Easy CMS Management",
        description:
          "WordPress setup that lets the client update content without code.",
        tone: "bg-[#f6e0e4]",
      },
      {
        title: "Client Handover Manual",
        description:
          "Written documentation empowering staff to maintain the site post-delivery.",
        tone: "bg-[#e7e4f4]",
      },
    ],
    process: [
      {
        number: "01",
        title: "Client Briefing",
        description: "Gather materials and functional needs.",
      },
      {
        number: "02",
        title: "UI Translation",
        description: "Build WordPress pages from mockups.",
      },
      {
        number: "03",
        title: "Iterative Revisions",
        description: "Refine layout through client feedback.",
      },
      {
        number: "04",
        title: "Cross-Device QA",
        description: "Test desktop and mobile presentation.",
      },
      {
        number: "05",
        title: "Handover",
        description: "Deliver site and usage guide.",
      },
    ],
    previewLabel: "Website Previews",
    previews: [
      { title: "Home", image: "/images/upspring-home.png" },
      { title: "Our Products", image: "/images/upspring-products.png" },
    ],
  },
  {
    id: "brain-nutrition",
    number: "03",
    name: "BRAIN NMN",
    subtitle: "Senior Cognitive Training Mini-Games (AI-Assisted Prototype)",
    eyebrow: "Senior Cognitive Game Project",
    description:
      "A collection of accessible, brain-training mini-games tailored for elderly users, independently conceptualized, designed with AI-generated visuals, and built in Cocos Creator.",
    tags: [
      "Cocos Creator",
      "Solo Project",
      "AI Asset Generation",
      "Accessibility",
    ],
    image: "/images/project-brain-nmn.png",
    tint: "#eaf4ee",
    glow: "rgba(120, 186, 150, 0.32)",
    tagTone: "bg-[#d4e8db] text-[#3f6b4f]",
    overview: {
      role: "Solo Game Designer & Developer",
      platform: "Tablet / Mobile",
      tech: "Cocos Creator, TypeScript, ChatGPT / AI Tools",
      deliverable: "Functional R&D Prototype",
      deliverableLabel: "Status",
    },
    background:
      "Brain NMN began as an internal R&D initiative for senior cognitive training. I owned the project end to end — from ideation and accessible UI planning to AI-generated visual assets and Cocos Creator playable prototypes. The build was later paused after a business pivot and remains a strong R&D case study.",
    features: [
      {
        title: "Senior-Friendly Gameplay",
        description:
          "Mechanics designed for cognitive training with clear, unhurried pacing.",
        tone: "bg-[#f7e6d8]",
      },
      {
        title: "AI-Generated Art Assets",
        description:
          "Custom visuals created with ChatGPT / AI image tools without external design support.",
        tone: "bg-[#e4f0e8]",
      },
      {
        title: "Accessible Touch UI",
        description:
          "Large interactive targets and readable layouts for elderly users.",
        tone: "bg-[#f6e0e4]",
      },
      {
        title: "Rapid Prototype Loop",
        description:
          "Fast solo iteration from idea to playable Cocos Creator builds.",
        tone: "bg-[#e7e4f4]",
      },
    ],
    process: [
      {
        number: "01",
        title: "Solo Ideation",
        description: "Define senior-focused game concepts.",
      },
      {
        number: "02",
        title: "AI Visual Creation",
        description: "Generate custom art assets with AI tools.",
      },
      {
        number: "03",
        title: "Accessible Layout",
        description: "Design large, easy-to-tap interfaces.",
      },
      {
        number: "04",
        title: "Cocos Prototyping",
        description: "Build interactive mini-game flows.",
      },
      {
        number: "05",
        title: "Internal Demo",
        description: "Share playable R&D prototype internally.",
      },
    ],
    previewLabel: "Game Previews",
    previews: [
      { title: "Money Count", image: "/images/brain-nmn-money.png" },
      { title: "Threading the Needle", image: "/images/brain-nmn-needle.png" },
      { title: "Mahjong Match", image: "/images/brain-nmn-mahjong.png" },
    ],
  },
  {
    id: "ah-maid",
    number: "04",
    name: "AH MAID",
    subtitle: "Employer & Domestic Helper Daily Planner & Chat App",
    eyebrow: "Household Management App",
    description:
      "A collaborative household management mobile app connecting employers and domestic helpers through shared schedules, task checklists, and real-time chat.",
    tags: ["Flutter", "Firebase", "Wireframing", "Real-Time Sync"],
    image: "/images/project-ah-maid.png",
    tint: "#eef0f8",
    glow: "rgba(150, 140, 210, 0.3)",
    tagTone: "bg-[#ddd8f0] text-[#4d4570]",
    overview: {
      role: "Mobile App Developer & Product Planner",
      platform: "Cross-Platform Mobile (iOS & Android)",
      tech: "Flutter (Dart), Firebase (Auth, Firestore)",
      deliverable: "Full-Featured Functional Build",
    },
    background:
      "Ah Maid connects employers and domestic helpers in one shared household workflow. I expanded early leadership concepts into wireframes and user flows, collaborated with UI design, and independently built the Flutter app with Firebase-powered schedules, task checklists, and real-time chat.",
    features: [
      {
        title: "Dual-Role User Flows",
        description:
          "Separate employer and helper experiences shaped around daily household needs.",
        tone: "bg-[#f7e6d8]",
      },
      {
        title: "Shared Schedule & Checklists",
        description:
          "Interactive calendar and routine tracking with task completion states.",
        tone: "bg-[#e4f0e8]",
      },
      {
        title: "Real-Time In-App Chat",
        description:
          "Instant messaging between employer and helper via Firebase Firestore.",
        tone: "bg-[#f6e0e4]",
      },
      {
        title: "Live Cloud Sync",
        description:
          "Schedule and chat updates sync instantly across devices.",
        tone: "bg-[#e7e4f4]",
      },
    ],
    process: [
      {
        number: "01",
        title: "Wireframing",
        description: "Map dual-role flows and features.",
      },
      {
        number: "02",
        title: "UI Collaboration",
        description: "Translate design into Flutter screens.",
      },
      {
        number: "03",
        title: "Firebase Setup",
        description: "Configure Auth and Firestore data.",
      },
      {
        number: "04",
        title: "AI-Assisted Coding",
        description: "Accelerate feature and logic builds.",
      },
      {
        number: "05",
        title: "Dual-Device QA",
        description: "Test real-time sync end to end.",
      },
    ],
    previewLabel: "App Previews",
    previews: [
      { title: "Daily Schedule", image: "/images/ah-maid-schedule.png" },
      { title: "Chatroom", image: "/images/ah-maid-chat.png" },
      { title: "Add Precautions", image: "/images/ah-maid-precautions.png" },
    ],
  },
];

export function getProjectById(id: string) {
  return projects.find((project) => project.id === id);
}
