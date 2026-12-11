import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  Circle,
  Code2,
  Command,
  Copy,
  CornerDownLeft,
  Database,
  Download,
  ExternalLink,
  FileText,
  FolderKanban,
  GraduationCap,
  HeartHandshake,
  Image as ImageIcon,
  Layers,
  Mail,
  MapPin,
  Maximize2,
  Moon,
  Phone,
  Printer,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Wrench,
  X,
} from 'lucide-react';

// ============================================================================
// VERIFIED RESUME DATA — Strictly Sebastian Jeremy G. Del Rosario
// ============================================================================

const PROFILE = {
  fullName: 'Sebastian Jeremy G. Del Rosario',
  statusPill: 'BS INFORMATION SYSTEMS GRADUATE • QA & SOFTWARE TESTING',
  italicSubline:
    'Quality Assurance, Systems Architecture & Technical Operations',
  summary:
    'Bachelor of Science in Information Systems graduate from De La Salle-College of Saint Benilde - Manila with hands-on experience in manual and automated software testing, web and app development, and SQL. Strong foundational knowledge in system vulnerability assessment and test script execution, backed by proven collaboration and detail-oriented leadership in coordinating complex logistics under pressure.',
  almaMater: 'De La Salle-College of Saint Benilde - Manila',
  location: 'Malate, Manila',
  email: 'bastidelrosario27@gmail.com',
  phone: '+63 976 494 0455',
  phoneHref: 'tel:+639764940455',
  resumeHref: '/RESUME-Del-Rosario.pdf',
  resumeDownloadName: 'RESUME-Del_Rosario.pdf',
};

const NAV_TABS = [
  { id: 'about', label: 'About me' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'awards', label: 'Awards & honors' },
  { id: 'reflections', label: 'Reflections' },
  { id: 'contact', label: 'Contact' },
];

const MATCHA_BLENDS = [
  {
    id: 'uji',
    tabLabel: 'Uji // QA',
    eyebrow: 'CEREMONIAL GRADE // QUALITY',
    discipline: 'Software Quality & Validation',
    tools: ['Selenium', 'Playwright', 'Test Case Design', 'QA Manual'],
    highlight: 'PNB Digital Banking App testing & security validation',
    meta: 'Philippine National Bank (PNB) - Head Office',
    tone: 'matcha',
  },
  {
    id: 'oat',
    tabLabel: 'Oat // Dev & DB',
    eyebrow: 'BALANCED POUR // ENGINEERING',
    discipline: 'Systems & Database Engineering',
    tools: ['Python', 'C#', 'Kotlin', 'HTML', 'SQL', 'Supabase'],
    highlight: 'RespondaCare & BS-IS things',
    meta: 'BS Information Systems • DLS-CSB Manila',
    tone: 'matcha',
  },
  {
    id: 'hojicha',
    tabLabel: 'Hojicha // Ops',
    eyebrow: 'ROASTED PROFILE // EXECUTION',
    discipline: 'Technical Production & Logistics',
    tools: ['Elevate Taft (CCF)', 'Developers Society Benilde'],
    highlight: 'AV production, supplier coordination & event execution',
    meta: 'Ministry & Student Leadership (2024 – Present)',
    tone: 'hojicha',
  },
];

const EDUCATION = [
  {
    institution: 'De La Salle-College of Saint Benilde - Manila',
    degree: 'Bachelor of Science in Information Systems',
    period: 'Aug 2023 – Dec 2026',
    badge: 'Graduate',
  },
  {
    institution: 'Don Bosco Academy - Bacolor (STEM)',
    degree: 'Junior High School – Senior High School',
    period: 'June 2018 – May 2023',
    badge: 'Completed',
  },
  {
    institution: 'Pampanga High School',
    degree: 'Junior High School',
    period: 'June 2017 – March 2018',
    badge: 'Completed',
  },
];

const SKILL_GROUPS = [
  {
    id: 'qa',
    index: '01',
    title: 'QA & Testing',
    icon: ShieldCheck,
    items: ['Selenium', 'Playwright', 'Test Case Design', 'QA Manual'],
  },
  {
    id: 'db',
    index: '02',
    title: 'Database Management',
    icon: Database,
    items: ['SQL', 'Supabase'],
  },
  {
    id: 'dev',
    index: '03',
    title: 'Web & App Development',
    icon: Code2,
    items: ['Python', 'C#', 'Kotlin', 'HTML'],
  },
  {
    id: 'tools',
    index: '04',
    title: 'Tools & Frameworks',
    icon: Wrench,
    items: ['Git/GitHub', 'VS Code', 'Figma', 'Canva'],
  },
];

const SKILL_WORKFLOW = {
  Selenium:
    'Automated browser test script execution for repeatable verification of web application flows.',
  Playwright:
    'Modern end-to-end test script execution to validate expected application outcomes reliably.',
  'Test Case Design':
    'Authoring comprehensive test cases and test scenarios mapped to core application functionalities.',
  'QA Manual':
    'Structured manual testing, exploratory validation, and security verification of expected behavior.',
  SQL: 'Querying relational databases to validate stored records, schema integrity, and backend outcomes.',
  Supabase:
    'Managing relational Postgres data storage and backend persistence for web and app projects.',
  Python:
    'Writing clean scripts, application logic, and structured utilities for development and testing.',
  'C#': 'Building object-oriented software components with structured, maintainable application logic.',
  Kotlin:
    'Developing modern, type-safe application features with concise syntax.',
  HTML: 'Structuring semantic, accessible web pages and clean DOM hooks for UI and QA testing.',
  'Git/GitHub':
    'Tracking revisions, coordinating pull requests, and collaborating across repositories.',
  'VS Code':
    'Primary IDE for software development, SQL scripting, and automated test script authoring.',
  Figma:
    'Inspecting interface layouts, wireframes, and component alignment before and during QA.',
  Canva:
    'Designing clean presentations and visual materials for team and organizational communication.',
};

const CORE_COMPETENCIES = [
  'Fluent in English and Filipino',
  'Strong communication and presentation skills',
  'Team collaboration and leadership',
  'Detail-oriented',
  'Problem-solving and adaptability',
  'Time management',
];

const PROJECTS = [
  {
    id: 'respondacare',
    code: 'CASE 01',
    title: 'RespondaCare: Localized Health & Emergency Response Architecture',
    category: 'System Architecture & Compliance',
    summary:
      'Designed a secure system architecture and conducted compliance validation to ensure data privacy and structural alignment with healthcare regulations.',
    nodes: [
      {
        id: 'sys-arch',
        index: '01',
        label: 'System Architecture',
        module: 'Secure Structural Blueprint',
        focus:
          'Structured a secure system architecture tailored for localized health and emergency response coordination.',
      },
      {
        id: 'compliance',
        index: '02',
        label: 'Compliance Validation',
        module: 'Healthcare Regulation Alignment',
        focus:
          'Conducted compliance validation across architectural boundaries to confirm alignment with healthcare regulations.',
      },
      {
        id: 'privacy',
        index: '03',
        label: 'Data Privacy',
        module: 'Protected Data Handling',
        focus:
          'Embedded data privacy safeguards into the architecture to protect sensitive health and response records.',
      },
    ],
    briefHighlights: [
      'Designed a secure system architecture tailored to localized health and emergency response workflows.',
      'Conducted compliance validation to verify structural alignment with healthcare regulations.',
      'Prioritized data privacy controls across system layers and information flows.',
    ],
  },
  {
    id: 'labakadabra',
    code: 'CASE 02',
    title: 'Labakadabra LMS',
    category: 'Web & App Development',
    summary:
      'Built a laundry management system with customer data storage and an automated SMS notification feature for order pickup status.',
    nodes: [
      {
        id: 'storage',
        index: '01',
        label: 'Customer Data Storage',
        module: 'Persistent Customer Records',
        focus:
          'Implemented structured customer data storage to keep client contact details and laundry orders organized.',
      },
      {
        id: 'pickup',
        index: '02',
        label: 'Order Pickup Status',
        module: 'Order Progress Tracking',
        focus:
          'Built clear order status tracking so laundry orders progress cleanly through pickup readiness.',
      },
      {
        id: 'sms',
        index: '03',
        label: 'Automated SMS Notification',
        module: 'Automated Customer Alerts',
        focus:
          'Integrated an automated SMS notification feature triggered when an order is ready for customer pickup.',
      },
    ],
    briefHighlights: [
      'Built an end-to-end laundry management system supporting daily shop and order management.',
      'Implemented customer data storage for accurate record keeping and quick order lookup.',
      'Developed an automated SMS notification feature informing customers of order pickup status.',
    ],
  },
];

const EXPERIENCE = [
  {
    id: 'pnb-qa-intern',
    role: 'QA Intern',
    organization: 'Philippine National Bank (PNB) - Head Office',
    period: 'Sep – Dec 2026',
    category: 'Internship',
    bullets: [
      'Executed rigorous testing and security validation of expected outcomes for core functionalities of the PNB Digital Banking App.',
      "Developed comprehensive test cases and test scenarios covering the application's core functionalities to ensure quality and reliability.",
    ],
  },
  {
    id: 'elevate-head',
    role: 'Tech and Live Production Ministry Head',
    organization: 'Elevate Taft | Christ Commission Fellowship',
    period: '2026 – Present',
    category: 'Ministry & Production',
    bullets: [
      'Oversees technical production, AV services, and logistics for major programs.',
    ],
  },
  {
    id: 'devsoc-lead',
    role: 'Logistics Lead',
    organization:
      'Developers Society Benilde | De La Salle College of Saint Benilde',
    period: '2025 – 2026',
    category: 'Student Leadership',
    bullets: [
      'Manages event logistics and coordinates with various departments to ensure smooth organizational operations.',
    ],
  },
  {
    id: 'elevate-volunteer',
    role: 'Tech and Live Production Ministry Volunteer',
    organization: 'Elevate Taft | Christ Commission Fellowship',
    period: '2024 – 2026',
    category: 'Ministry & Production',
    bullets: [
      'Set up audiovisual equipment and provided reliable technical support during live programs.',
    ],
  },
  {
    id: 'devsoc-associate',
    role: 'Logistics Associate',
    organization:
      'Developers Society Benilde | De La Salle College of Saint Benilde',
    period: '2024 – 2025',
    category: 'Student Leadership',
    bullets: [
      'Supported event execution through supplier coordination and on-site operational management.',
    ],
  },
];

const DEANS_LISTER_TERMS = [
  { id: 't2-2324', label: 'Term 2, A.Y 2023-2024', ay: '2023–2024', term: 'Term 2' },
  { id: 't3-2425', label: 'Term 3, A.Y 2024-2025', ay: '2024–2025', term: 'Term 3' },
  { id: 't1-2526', label: 'Term 1, A.Y 2025-2026', ay: '2025–2026', term: 'Term 1' },
  { id: 't2-2526', label: 'Term 2, A.Y 2025-2026', ay: '2025–2026', term: 'Term 2' },
  { id: 't3-2526', label: 'Term 3, A.Y 2025-2026', ay: '2025–2026', term: 'Term 3' },
];

const DEDICATED_AWARDS = [
  {
    id: 'best-research',
    title: 'Best in Research (A.Y 2022–2023)',
    institution: 'Don Bosco Academy, Bacolor',
    period: 'A.Y 2022–2023',
    category: 'Award',
  },
  {
    id: 'consistent-conduct',
    title: 'Consistent Conduct Awardee (A.Y 2021–2023)',
    institution: 'Don Bosco Academy, Bacolor',
    period: 'A.Y 2021–2023',
    category: 'Award',
  },
];

// 3 Documentation & Reflection Boxes (Internship & Learnings, College Life, Volunteer Work)
// Drop your real photos into `public/images/reflections/` using the filenames below
// (or update the `photos` array paths). Clicking any box opens the swipeable photo
// gallery + reflection viewer modeled after the Canva outline.
const REFLECTION_BOXES = [
  {
    id: 'internship-learnings',
    index: '01',
    tag: 'Internship & Learnings',
    title: 'Internship & Key Learnings',
    subtitle: 'QA Intern • Philippine National Bank (PNB) - Head Office',
    period: 'Sep – Dec 2026',
    icon: ShieldCheck,
    tone: 'matcha',
    previewText:
      'Documenting hands-on QA testing, security validation on the PNB Digital Banking App, and lessons carried into software testing.',
    reflectionParagraphs: [
      'Interning as a QA Intern at Philippine National Bank (PNB) - Head Office turned classroom concepts into real-world accountability. Executing rigorous testing and security validation of expected outcomes for core functionalities of the PNB Digital Banking App taught me how directly software quality protects everyday user trust.',
      "Developing comprehensive test cases and test scenarios covering the application's core functionalities trained me to think beyond happy paths—documenting clear steps, verifying data outcomes with SQL, and applying structured manual and automated testing practices using tools like Selenium and Playwright.",
      'This internship also clarified my post-graduation direction: contributing to engineering teams where manual and automated QA, foundational system vulnerability assessment, and calm, detail-oriented collaboration help ship dependable digital products.',
    ],
    keyLearnings: [
      'Validating expected outcomes and security behavior on core functionalities of the PNB Digital Banking App.',
      'Designing comprehensive test cases and test scenarios to strengthen quality and reliability.',
      'Bridging manual QA discipline with automated test script execution (Selenium, Playwright) and SQL verification.',
    ],
    photos: [
      {
        src: '/images/reflections/internship-1.jpg',
        label: 'PNB Head Office — QA Internship',
        caption: 'Documentation from my QA Internship at Philippine National Bank (PNB) - Head Office.',
      },
      {
        src: '/images/reflections/internship-2.jpg',
        label: 'PNB Digital Banking App Testing',
        caption: 'Executing functional testing and verifying expected outcomes on core banking workflows.',
      },
      {
        src: '/images/reflections/internship-3.jpg',
        label: 'Test Case & Scenario Design',
        caption: 'Writing comprehensive test cases and test scenarios to strengthen quality and reliability.',
      },
      {
        src: '/images/reflections/internship-4.jpg',
        label: 'Security Validation & QA Practice',
        caption: 'Applying security validation checks, SQL verification, and disciplined defect documentation.',
      },
      {
        src: '/images/reflections/internship-5.jpg',
        label: 'Internship Completion & Takeaways',
        caption: 'Milestones and memories from wrapping up the Sep – Dec 2026 internship term at PNB.',
      },
    ],
  },
  {
    id: 'college-life',
    index: '02',
    tag: 'College Life',
    title: 'My Home for Three Years',
    subtitle: 'BS Information Systems • De La Salle-College of Saint Benilde - Manila',
    period: 'Aug 2023 – Dec 2026',
    icon: GraduationCap,
    tone: 'matcha',
    previewText:
      'Memories and milestones from completing BSIS at DLS-CSB, earning 5× Dean’s Lister honors, building systems, and leading in DevSoc.',
    reflectionParagraphs: [
      'Completing the Bachelor of Science in Information Systems at De La Salle-College of Saint Benilde - Manila shaped how I approach both technology and teamwork. Staying consistent across terms—recognized as a 5× Dean’s Lister from A.Y 2023–2024 through A.Y 2025–2026—required steady time management, curiosity, and discipline.',
      'Through academic system builds, I learned to balance architecture with everyday usefulness: designing RespondaCare to align localized health and emergency response architecture with healthcare compliance and data privacy.',
      'Outside lectures, serving in Developers Society Benilde—progressing from Logistics Associate (2024 – 2025) to Logistics Lead (2025 – 2026)—gave me hands-on leadership experience coordinating suppliers, managing on-site operations, and collaborating across departments.',
    ],
    keyLearnings: [
      'Earned 5× Dean’s Lister honors while completing BS Information Systems at DLS-CSB Manila.',
      'Built RespondaCare (secure architecture & compliance validation)',
      'Led event logistics, supplier coordination, and cross-department operations with Developers Society Benilde.',
    ],
    photos: [
      {
        src: '/images/reflections/college-1.jpg',
        label: 'De La Salle-College of Saint Benilde',
        caption: 'BS Information Systems journey at De La Salle-College of Saint Benilde - Manila.',
      },
      {
        src: '/images/reflections/college-2.jpg',
        label: 'RespondaCare Architecture Work',
        caption: 'Designing secure system architecture and conducting compliance validation for healthcare data privacy.',
      },
      {
        src: '/images/reflections/college-3.jpg',
        label: 'Labakadabra LMS Development',
        caption: 'Building customer data storage and automated SMS pickup notifications for Labakadabra LMS.',
      },
      {
        src: '/images/reflections/college-4.jpg',
        label: 'Developers Society Benilde',
        caption: 'Coordinating event logistics, suppliers, and operations as Logistics Associate and Logistics Lead.',
      },
      {
        src: '/images/reflections/college-5.jpg',
        label: 'BSIS Milestones & Dean’s Lister Honors',
        caption: 'Celebrating academic consistency across 5× Dean’s Lister terms and completing the BSIS degree.',
      },
    ],
  },
  {
    id: 'volunteer-work',
    index: '03',
    tag: 'Volunteer Work',
    title: 'Something Far Greater',
    subtitle: 'Tech & Live Production Ministry • Elevate Taft | CCF',
    period: '2024 – Present',
    icon: HeartHandshake,
    tone: 'hojicha',
    previewText:
      'Growing in faith, serving others, and sharing the joy of knowing the Lord through the Elevate Taft Christian community.',
    reflectionParagraphs: [
      'Growing up in a Christian household meant that my faith and my relationship with the Lord is something I value. Throughout my college years, Elevate Taft, a Christian community, helped me grow more in my faith and also played a huge part in shaping me into who I am today—a God-fearing servant who loves to serve other people and share the joy of knowing the Lord to other people.',
    ],
    keyLearnings: [
      'Grew from Tech and Live Production Ministry Volunteer (2024 – 2026) to Ministry Head (2026 – Present) at Elevate Taft | CCF.',
      'Oversees technical production, audiovisual equipment setup, AV services, and logistics for major live programs.',
      'Grew more with my personal relationship with God and continuing to point people to Christ.',
    ],
    photos: [
      {
        src: '/images/reflections/volunteer-1.jpg',
        label: 'Elevate Taft — Live Production Booth',
        caption: 'Serving with the Tech and Live Production Ministry at Elevate Taft | Christ Commission Fellowship.',
      },
      {
        src: '/images/reflections/volunteer-2.jpg',
        label: 'Audiovisual Equipment Setup',
        caption: 'Setting up audiovisual gear and running pre-program technical checks before live events.',
      },
      {
        src: '/images/reflections/volunteer-3.jpg',
        label: 'Live Technical Support',
        caption: 'Providing dependable real-time technical support behind the scenes during live programs.',
      },
      {
        src: '/images/reflections/volunteer-4.jpg',
        label: 'Production Logistics & Coordination',
        caption: 'Overseeing technical production, AV services, and logistics for major programs as Ministry Head.',
      },
      {
        src: '/images/reflections/volunteer-5.jpg',
        label: 'Serving With the Ministry Team',
        caption: 'Teamwork and community moments outside classes with Elevate Taft | Christ Commission Fellowship.',
      },
    ],
  },
];

// ============================================================================
// ============================================================================
// BESPOKE LINEWORK SVGs (1.25px stroke — Third-Wave Kyoto Tea Studio Motifs)
// ============================================================================

function ChawanBowlIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {/* Gentle whisked foam wave rising above rim */}
      <path d="M6.5 7.5c1.2-.9 2.4-.9 3.6 0s2.4.9 3.6 0 2.4-.9 3.8 0" />
      {/* Ceramic Chawan bowl silhouette */}
      <path d="M4 10.25h16v1.25c0 4.25-3.1 7.25-8 7.25s-8-3-8-7.25v-1.25Z" />
      {/* Subtle footed stoneware base (kodai) */}
      <path d="M9.2 18.75v1.5h5.6v-1.5" />
    </svg>
  );
}

function IshiusuMillBackdrop({ className = '' }) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      aria-hidden="true"
      className={className}
    >
      <circle cx="120" cy="120" r="108" strokeDasharray="3 5" />
      <circle cx="120" cy="120" r="84" />
      <circle cx="120" cy="120" r="60" strokeDasharray="2 4" />
      <circle cx="120" cy="120" r="36" />
      <circle cx="120" cy="120" r="14" />
      <line x1="120" y1="8" x2="120" y2="232" opacity="0.45" />
      <line x1="8" y1="120" x2="232" y2="120" opacity="0.45" />
    </svg>
  );
}

// ============================================================================
// MINIMALIST INTERACTIVE VECTOR SCHEMATIC FOR PROJECT CARDS (Drafted Blueprint)
// ============================================================================

function InteractiveProjectSchematic({
  project,
  activeNodeId,
  onSelectNode,
  darkMode,
}) {
  const activeNode =
    project.nodes.find((n) => n.id === activeNodeId) || project.nodes[0];
  const activeIdx = project.nodes.findIndex((n) => n.id === activeNode.id);

  const pal = darkMode
    ? {
        bg: '#121813',
        card: '#171E18',
        border: '#28332A',
        line: '#334236',
        ink: '#F1EDE4',
        muted: '#97A398',
        matcha: '#8DC68F',
        matchaInk: '#101511',
        hojicha: '#D4AF7A',
        crop: '#46584A',
      }
    : {
        bg: '#F4EFE6',
        card: '#FBF9F4',
        border: '#DDD5C7',
        line: '#C6A675',
        ink: '#1B241D',
        muted: '#5A6359',
        matcha: '#2E5A36',
        matchaInk: '#FBF9F4',
        hojicha: '#7A5234',
        crop: '#C6A675',
      };

  return (
    <div
      className="relative rounded-2xl border p-4 sm:p-5 space-y-3.5 transition-colors"
      style={{ backgroundColor: pal.bg, borderColor: pal.border }}
    >
      {/* Drafted Architectural Corner Crop-Marks (+) */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-1.5 left-2 font-mono-meta text-[10px] leading-none opacity-65"
        style={{ color: pal.crop }}
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-1.5 right-2 font-mono-meta text-[10px] leading-none opacity-65"
        style={{ color: pal.crop }}
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-1.5 left-2 font-mono-meta text-[10px] leading-none opacity-65"
        style={{ color: pal.crop }}
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-1.5 right-2 font-mono-meta text-[10px] leading-none opacity-65"
        style={{ color: pal.crop }}
      >
        +
      </span>

      {/* Top Blueprint Header Bar */}
      <div className="flex items-center justify-between gap-2 px-1">
        <span
          className="font-mono-meta text-[10.5px] uppercase tracking-wider"
          style={{ color: pal.hojicha }}
        >
          BLUEPRINT // CLICK NODE
        </span>
        <span
          className="font-mono-meta text-[10.5px] tracking-wider uppercase"
          style={{ color: pal.muted }}
        >
          {project.code}
        </span>
      </div>

      {/* Drafted Architectural SVG Diagram */}
      <svg
        viewBox="0 0 460 118"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={`${project.title} interactive system blueprint`}
      >
        <defs>
          <pattern
            id={`kyoto-grid-${project.id}-${darkMode ? 'd' : 'l'}`}
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1.5" cy="1.5" r="0.8" fill={pal.border} />
          </pattern>
        </defs>
        <rect
          width="460"
          height="118"
          rx="10"
          fill={pal.card}
          stroke={pal.border}
          strokeWidth="1"
        />
        <rect
          width="460"
          height="118"
          rx="10"
          fill={`url(#kyoto-grid-${project.id}-${darkMode ? 'd' : 'l'})`}
        />

        {/* Hairline Flow Connectors */}
        <line
          x1="146"
          y1="59"
          x2="168"
          y2="59"
          stroke={activeIdx === 0 || activeIdx === 1 ? pal.matcha : pal.line}
          strokeWidth="1.25"
        />
        <line
          x1="292"
          y1="59"
          x2="314"
          y2="59"
          stroke={activeIdx === 1 || activeIdx === 2 ? pal.matcha : pal.line}
          strokeWidth="1.25"
        />

        {/* 3 Clickable Architectural Nodes */}
        {project.nodes.map((node, i) => {
          const x = i === 0 ? 20 : i === 1 ? 168 : 314;
          const isSelected = node.id === activeNode.id;
          return (
            <g
              key={node.id}
              onClick={() => onSelectNode(node.id)}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label={`Inspect ${node.label}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectNode(node.id);
                }
              }}
            >
              <rect
                x={x}
                y="24"
                width="126"
                height="70"
                rx="10"
                fill={isSelected ? pal.matcha : pal.bg}
                stroke={isSelected ? pal.matcha : pal.border}
                strokeWidth="1.25"
              />
              <text
                x={x + 12}
                y="43"
                fill={isSelected ? pal.matchaInk : pal.hojicha}
                opacity={isSelected ? 0.85 : 1}
                fontSize="8.5"
                fontWeight="500"
                fontFamily="JetBrains Mono, monospace"
              >
                NODE {node.index}
              </text>
              <circle
                cx={x + 112}
                cy="39"
                r="2.8"
                fill={isSelected ? pal.matchaInk : pal.border}
              />
              <text
                x={x + 12}
                y="63"
                fill={isSelected ? pal.matchaInk : pal.ink}
                fontSize="10"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {node.label.length > 17
                  ? `${node.label.slice(0, 17)}…`
                  : node.label}
              </text>
              <text
                x={x + 12}
                y="79"
                fill={isSelected ? pal.matchaInk : pal.muted}
                opacity={isSelected ? 0.85 : 1}
                fontSize="8.2"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {node.module.length > 21
                  ? `${node.module.slice(0, 21)}…`
                  : node.module}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Node Selector Pills */}
      <div className="flex flex-wrap gap-1.5">
        {project.nodes.map((node) => {
          const isSelected = node.id === activeNode.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => onSelectNode(node.id)}
              aria-pressed={isSelected}
              className={`font-mono-meta text-[10.5px] tracking-wider uppercase px-3 py-1 rounded-full transition-all duration-200 border ${
                isSelected
                  ? darkMode
                    ? 'bg-[#8DC68F] text-[#101511] border-[#8DC68F]'
                    : 'bg-[#2E5A36] text-[#FBF9F4] border-[#2E5A36]'
                  : darkMode
                  ? 'bg-[#171E18] text-[#97A398] border-[#28332A] hover:text-[#F1EDE4] hover:border-[#8DC68F]/50'
                  : 'bg-[#FBF9F4] text-[#5A6359] border-[#DDD5C7] hover:text-[#1B241D] hover:border-[#5C8354]/60'
              }`}
            >
              {node.index} · {node.label}
            </button>
          );
        })}
      </div>

      {/* Inline Focus Readout */}
      <div
        className="rounded-xl border border-dashed px-3.5 py-3 space-y-1"
        style={{ backgroundColor: pal.card, borderColor: pal.border }}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className="font-mono-meta text-[10.5px] font-medium uppercase tracking-wider"
            style={{ color: pal.matcha }}
          >
            {activeNode.label}
          </span>
          <span
            className="font-mono-meta text-[10px]"
            style={{ color: pal.muted }}
          >
            {activeNode.module}
          </span>
        </div>
        <p className="text-xs leading-relaxed" style={{ color: pal.muted }}>
          {activeNode.focus}
        </p>
      </div>
    </div>
  );
}

// Automatically resolves reflection photos across common image extensions
// (.jpg, .jpeg, .png, .webp and uppercase variants) so files like college-1.jpeg
// or internship-5.jpeg load seamlessly without strict extension matching.
const IMAGE_EXTENSIONS = [
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.JPG',
  '.JPEG',
  '.PNG',
  '.WEBP',
];

function getImageCandidates(src) {
  if (!src) return [];
  const match = src.match(/^(.*?)(\.[a-zA-Z0-9]+)$/);
  if (!match) return [src];
  const [, base, originalExt] = match;
  const exts = [
    originalExt,
    ...IMAGE_EXTENSIONS.filter((ext) => ext !== originalExt),
  ];
  return exts.map((ext) => `${base}${ext}`);
}

function SmartReflectionImage({
  src,
  alt,
  className,
  draggable = true,
  fallback,
  onStatusChange,
  ambientBackdrop = false,
}) {
  const candidates = useMemo(() => getImageCandidates(src), [src]);
  const [candidateIdx, setCandidateIdx] = useState(0);
  const [exhausted, setExhausted] = useState(false);
  const [loadedSrc, setLoadedSrc] = useState(null);

  useEffect(() => {
    setCandidateIdx(0);
    setExhausted(false);
    setLoadedSrc(null);
    if (onStatusChange) onStatusChange(null);
  }, [src]);

  if (!candidates.length || exhausted) {
    return fallback;
  }

  const activeSrc = candidates[candidateIdx];

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {ambientBackdrop && loadedSrc && (
        <img
          src={loadedSrc}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-40 pointer-events-none select-none"
        />
      )}
      <img
        src={activeSrc}
        alt={alt}
        draggable={draggable}
        className={`relative z-10 ${className}`}
        onLoad={() => {
          setLoadedSrc(activeSrc);
          if (onStatusChange) onStatusChange(activeSrc);
        }}
        onError={() => {
          if (candidateIdx + 1 < candidates.length) {
            setCandidateIdx((prev) => prev + 1);
          } else {
            setExhausted(true);
            setLoadedSrc(null);
            if (onStatusChange) onStatusChange(null);
          }
        }}
      />
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================

export default function App() {
  const [activeTab, setActiveTab] = useState('about');
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.localStorage.getItem('sjdr-kyoto-theme') === 'dark';
    }
    return false;
  });

  // Hero & About Interactive States
  const [activeBlendId, setActiveBlendId] = useState('uji');
  const [selectedSkill, setSelectedSkill] = useState('Playwright');

  // Projects Interactive States
  const [projectSearch, setProjectSearch] = useState('');
  const [projectCategory, setProjectCategory] = useState('All');
  const [activeProjectNodes, setActiveProjectNodes] = useState({
    respondacare: 'sys-arch',
    labakadabra: 'storage',
  });
  const [caseBriefProject, setCaseBriefProject] = useState(null);

  // Experience Interactive States
  const [experienceSearch, setExperienceSearch] = useState('');
  const [experienceCategory, setExperienceCategory] = useState('All');

  // Awards Interactive Milestone Grid State
  const [awardCategory, setAwardCategory] = useState('All');
  const [checkedTerms, setCheckedTerms] = useState(() =>
    DEANS_LISTER_TERMS.reduce((acc, term) => ({ ...acc, [term.id]: true }), {})
  );

  // Reflections Documentation Boxes, Carousel & Lightbox States
  const [activeReflectionBox, setActiveReflectionBox] = useState(null);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [resolvedSlideSrc, setResolvedSlideSrc] = useState(null);
  const swipeStartXRef = useRef(null);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const openReflectionBox = (box) => {
    setActiveReflectionBox(box);
    setActiveSlideIdx(0);
  };

  const handlePrevSlide = () => {
    if (!activeReflectionBox) return;
    const total = activeReflectionBox.photos.length;
    setActiveSlideIdx((prev) => (prev - 1 + total) % total);
  };

  const handleNextSlide = () => {
    if (!activeReflectionBox) return;
    const total = activeReflectionBox.photos.length;
    setActiveSlideIdx((prev) => (prev + 1) % total);
  };

  const handleSwipeStart = (clientX, target) => {
    if (target && target.closest && target.closest('button')) return;
    swipeStartXRef.current = clientX;
  };

  const handleSwipeEnd = (clientX) => {
    if (swipeStartXRef.current === null) return;
    const deltaX = clientX - swipeStartXRef.current;
    swipeStartXRef.current = null;
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) handleNextSlide();
      else handlePrevSlide();
    }
  };

  // Contact, Command Palette & Resume Modal States
  const [copiedField, setCopiedField] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const [cmdSelectedIdx, setCmdSelectedIdx] = useState(0);
  const cmdInputRef = useRef(null);

  useEffect(() => {
    document.title = 'Sebastian Jeremy G. Del Rosario — Digital Portfolio';
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(
        'sjdr-kyoto-theme',
        darkMode ? 'dark' : 'light'
      );
    }
  }, [darkMode]);

  // Global Cmd+K / Ctrl+K and Escape shortcuts
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => {
          const next = !prev;
          if (next) {
            setCmdQuery('');
            setCmdSelectedIdx(0);
          }
          return next;
        });
        return;
      }

      if (e.key === 'Escape') {
        if (cmdOpen) setCmdOpen(false);
        else if (lightboxPhoto) setLightboxPhoto(null);
        else if (activeReflectionBox) setActiveReflectionBox(null);
        else if (caseBriefProject) setCaseBriefProject(null);
        else if (resumeOpen) setResumeOpen(false);
        return;
      }

      if (activeReflectionBox && !lightboxPhoto && !cmdOpen) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          const total = activeReflectionBox.photos.length;
          setActiveSlideIdx((prev) => (prev + 1) % total);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const total = activeReflectionBox.photos.length;
          setActiveSlideIdx((prev) => (prev - 1 + total) % total);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cmdOpen, lightboxPhoto, activeReflectionBox, caseBriefProject, resumeOpen]);

  // Focus command input when opened
  useEffect(() => {
    if (cmdOpen && cmdInputRef.current) {
      cmdInputRef.current.focus();
    }
  }, [cmdOpen]);

  // Prevent background scroll while modal/palette is open
  useEffect(() => {
    const anyOpen = Boolean(
      cmdOpen ||
        lightboxPhoto ||
        activeReflectionBox ||
        caseBriefProject ||
        resumeOpen
    );
    document.body.style.overflow = anyOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [cmdOpen, lightboxPhoto, activeReflectionBox, caseBriefProject, resumeOpen]);

  const showToast = (msg) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  const navigateTo = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopy = async (key, value, toastText) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const ta = document.createElement('textarea');
        ta.value = value;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedField(key);
      if (toastText) showToast(toastText);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const triggerResumeDownload = () => {
    const link = document.createElement('a');
    link.href = PROFILE.resumeHref;
    link.download = PROFILE.resumeDownloadName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Downloading RESUME-Del_Rosario.pdf');
  };

  // Command Palette Items
  const commandItems = useMemo(() => {
    const items = [
      ...NAV_TABS.map((tab) => ({
        id: `nav-${tab.id}`,
        group: 'Navigation',
        label: `Go to ${tab.label}`,
        meta: 'Section',
        keywords: `${tab.label} tab section navigate`,
        icon: ArrowRight,
        action: () => {
          navigateTo(tab.id);
          setCmdOpen(false);
        },
      })),
      ...PROJECTS.map((proj) => ({
        id: `proj-${proj.id}`,
        group: 'Projects',
        label: proj.title,
        meta: proj.category,
        keywords: `${proj.title} ${proj.category} ${proj.nodes
          .map((n) => n.label)
          .join(' ')}`,
        icon: FolderKanban,
        action: () => {
          setProjectCategory('All');
          setProjectSearch('');
          navigateTo('projects');
          setCaseBriefProject(proj);
          setCmdOpen(false);
        },
      })),
      ...EXPERIENCE.map((exp) => ({
        id: `exp-${exp.id}`,
        group: 'Experience',
        label: `${exp.role} — ${exp.organization}`,
        meta: exp.period,
        keywords: `${exp.role} ${exp.organization} ${exp.category} ${exp.period}`,
        icon: Briefcase,
        action: () => {
          setExperienceCategory('All');
          setExperienceSearch(exp.role);
          navigateTo('experience');
          setCmdOpen(false);
        },
      })),
      ...REFLECTION_BOXES.map((box) => ({
        id: `refbox-${box.id}`,
        group: 'Reflections & Documentation',
        label: box.title,
        meta: box.tag,
        keywords: `${box.title} ${box.tag} ${box.subtitle} reflection documentation photos`,
        icon: box.icon,
        action: () => {
          navigateTo('reflections');
          openReflectionBox(box);
          setCmdOpen(false);
        },
      })),
      {
        id: 'act-download-resume',
        group: 'Quick Actions',
        label: 'Download PDF Resume',
        meta: PROFILE.resumeDownloadName,
        keywords: 'download pdf resume cv file',
        icon: Download,
        action: () => {
          triggerResumeDownload();
          setCmdOpen(false);
        },
      },
      {
        id: 'act-electronic-resume',
        group: 'Quick Actions',
        label: 'Open Electronic Resume (Print / PDF)',
        meta: 'Modal',
        keywords: 'electronic resume print sheet cv',
        icon: FileText,
        action: () => {
          setCmdOpen(false);
          setResumeOpen(true);
        },
      },
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        label: `Copy Email (${PROFILE.email})`,
        meta: 'Clipboard',
        keywords: 'copy email contact mail bastidelrosario27',
        icon: Copy,
        action: () => {
          handleCopy('email', PROFILE.email, 'Copied email to clipboard');
          setCmdOpen(false);
        },
      },
      {
        id: 'act-toggle-theme',
        group: 'Quick Actions',
        label: darkMode
          ? 'Switch to First-Harvest Washi & Oat (Light)'
          : 'Switch to Kyoto Matcha Lounge (Dark)',
        meta: 'Theme',
        keywords: 'theme dark light mode toggle matcha night washi lounge',
        icon: darkMode ? Sun : Moon,
        action: () => {
          setDarkMode((prev) => !prev);
          setCmdOpen(false);
        },
      },
    ];

    const q = cmdQuery.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [cmdQuery, darkMode]);

  useEffect(() => {
    setCmdSelectedIdx(0);
  }, [cmdQuery]);

  const handleCmdKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setCmdSelectedIdx((prev) =>
        commandItems.length ? (prev + 1) % commandItems.length : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setCmdSelectedIdx((prev) =>
        commandItems.length
          ? (prev - 1 + commandItems.length) % commandItems.length
          : 0
      );
    } else if (e.key === 'Enter' && commandItems[cmdSelectedIdx]) {
      e.preventDefault();
      commandItems[cmdSelectedIdx].action();
    }
  };

  const activeBlend =
    MATCHA_BLENDS.find((b) => b.id === activeBlendId) || MATCHA_BLENDS[0];

  const checkedTermCount = useMemo(
    () => Object.values(checkedTerms).filter(Boolean).length,
    [checkedTerms]
  );

  // Filtered Views
  const filteredProjects = useMemo(() => {
    const q = projectSearch.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catMatch =
        projectCategory === 'All' || p.category === projectCategory;
      const queryMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.nodes.some((n) => n.label.toLowerCase().includes(q));
      return catMatch && queryMatch;
    });
  }, [projectSearch, projectCategory]);

  const filteredExperience = useMemo(() => {
    const q = experienceSearch.trim().toLowerCase();
    return EXPERIENCE.filter((item) => {
      const catMatch =
        experienceCategory === 'All' || item.category === experienceCategory;
      const queryMatch =
        !q ||
        item.role.toLowerCase().includes(q) ||
        item.organization.toLowerCase().includes(q) ||
        item.period.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.bullets.some((b) => b.toLowerCase().includes(q));
      return catMatch && queryMatch;
    });
  }, [experienceSearch, experienceCategory]);

  // Third-Wave Indie Matcha Bar Tokens ("First-Harvest Washi & Oat" / "After-Hours Kyoto Matcha Lounge")
  const t = darkMode
    ? {
        canvas: 'bg-[#101511] text-[#F1EDE4]',
        nav: 'bg-[#101511]/85 border-[#28332A]',
        card: 'bg-[#171E18] border-[#28332A]',
        cardHover:
          'bg-[#171E18] border-[#28332A] hover:border-[#8DC68F]/55 transition-all duration-200',
        pillMuted: 'bg-[#202921] text-[#D8DFD7] border border-[#28332A]',
        pillActive:
          'bg-[#8DC68F] text-[#101511] border border-[#8DC68F] ring-1 ring-[#8DC68F]/30',
        navInactive: 'text-[#97A398] hover:text-[#F1EDE4] hover:bg-[#202921]',
        btnPrimary:
          'bg-[#8DC68F] text-[#101511] hover:bg-[#A0D3A2] transition-all duration-200',
        btnSecondary:
          'bg-[#171E18] text-[#F1EDE4] border border-[#28332A] hover:border-[#8DC68F]/55 hover:bg-[#202921] transition-all duration-200',
        ink: 'text-[#F1EDE4]',
        muted: 'text-[#97A398]',
        matchaText: 'text-[#8DC68F]',
        matchaSoft:
          'bg-[#8DC68F]/12 text-[#8DC68F] border border-[#8DC68F]/25',
        hojichaText: 'text-[#D4AF7A]',
        hojichaSoft:
          'bg-[#D4AF7A]/12 text-[#D4AF7A] border border-[#D4AF7A]/25',
        bambooBorder: 'border-[#D4AF7A]/40',
        divider: 'border-[#28332A]',
        input:
          'bg-[#171E18] border-[#28332A] text-[#F1EDE4] placeholder-[#97A398] focus:border-[#8DC68F]',
        track: 'bg-[#121813] border-[#28332A]',
      }
    : {
        canvas: 'bg-[#F4EFE6] text-[#1B241D]',
        nav: 'bg-[#F4EFE6]/85 border-[#DDD5C7]',
        card: 'bg-[#FBF9F4] border-[#DDD5C7] shadow-[0_4px_24px_-4px_rgba(45,74,47,0.06)]',
        cardHover:
          'bg-[#FBF9F4] border-[#DDD5C7] shadow-[0_4px_24px_-4px_rgba(45,74,47,0.06)] hover:border-[#5C8354]/70 transition-all duration-200',
        pillMuted: 'bg-[#EBE4D6] text-[#2F3B31] border border-[#DDD5C7]/60',
        pillActive:
          'bg-[#2E5A36] text-[#FBF9F4] border border-[#2E5A36] ring-1 ring-[#5C8354]/30',
        navInactive: 'text-[#5A6359] hover:text-[#1B241D] hover:bg-[#EBE4D6]/85',
        btnPrimary:
          'bg-[#2E5A36] text-[#FBF9F4] hover:bg-[#23472A] transition-all duration-200',
        btnSecondary:
          'bg-[#FBF9F4] text-[#1B241D] border border-[#DDD5C7] hover:border-[#5C8354]/70 hover:bg-[#EBE4D6]/60 transition-all duration-200',
        ink: 'text-[#1B241D]',
        muted: 'text-[#5A6359]',
        matchaText: 'text-[#2E5A36]',
        matchaSoft: 'bg-[#EBE4D6] text-[#2E5A36] border border-[#DDD5C7]',
        hojichaText: 'text-[#7A5234]',
        hojichaSoft:
          'bg-[#EBE4D6] text-[#7A5234] border border-[#C6A675]/45',
        bambooBorder: 'border-[#C6A675]/60',
        divider: 'border-[#DDD5C7]',
        input:
          'bg-[#FBF9F4] border-[#DDD5C7] text-[#1B241D] placeholder-[#5A6359] focus:border-[#2E5A36]',
        track: 'bg-[#F4EFE6] border-[#DDD5C7]',
      };

  return (
    <div
      className={`relative min-h-screen transition-colors duration-200 font-sans-kyoto ${t.canvas}`}
    >
      {/* Self-contained Fonts & Print Rules */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .font-sans-kyoto {
          font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
        }
        .font-accent-serif {
          font-family: 'Instrument Serif', Georgia, serif;
        }
        .font-mono-meta {
          font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        @media print {
          @page {
            size: letter;
            margin: 0.45in;
          }
          body {
            background: #ffffff !important;
            color: #1b241d !important;
            margin: 0 !important;
            padding: 0 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .no-print {
            display: none !important;
          }
          #printable-resume-overlay {
            position: static !important;
            inset: auto !important;
            background: #ffffff !important;
            padding: 0 !important;
            overflow: visible !important;
            display: block !important;
          }
          #printable-resume-sheet {
            display: block !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            border: none !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            background: #ffffff !important;
            color: #1b241d !important;
          }
        }
      `}</style>

      {/* Subtle Washi Paper Grain Overlay (opacity-[0.035], pointer-events-none, no-print) */}
      <svg
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 z-50 h-full w-full opacity-[0.035]"
      >
        <filter id="kyoto-washi-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="4"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#kyoto-washi-grain)" />
      </svg>

      {/* Subtle Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          className={`no-print fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs font-medium backdrop-blur-md ${
            darkMode
              ? 'bg-[#171E18]/95 border-[#28332A] text-[#F1EDE4]'
              : 'bg-[#FBF9F4]/95 border-[#DDD5C7] text-[#1B241D] shadow-[0_4px_24px_-4px_rgba(45,74,47,0.12)]'
          }`}
        >
          <Check className={`w-3.5 h-3.5 ${t.matchaText}`} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ====================================================================
          MAIN PORTFOLIO INTERFACE
         ==================================================================== */}
      <div className="no-print relative z-10 flex flex-col min-h-screen">
        {/* Sticky Frosted Bar Header */}
        <header
          className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-colors duration-200 ${t.nav}`}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5 lg:gap-4 py-3">
              {/* Brand Name + Chawan SVG + Batch Tag + Mobile Controls */}
              <div className="flex items-center justify-between gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => navigateTo('about')}
                  className="group flex items-center gap-2.5 text-left transition-opacity hover:opacity-80"
                >
                  <span
                    className={`w-8 h-8 rounded-full border inline-flex items-center justify-center shrink-0 transition-colors ${
                      darkMode
                        ? 'bg-[#171E18] border-[#28332A] text-[#8DC68F]'
                        : 'bg-[#FBF9F4] border-[#DDD5C7] text-[#2E5A36]'
                    }`}
                  >
                    <ChawanBowlIcon className="w-4 h-4" />
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-accent-serif text-[1.28rem] sm:text-[1.38rem] leading-none tracking-[-0.01em] whitespace-nowrap ${t.ink}`}
                    >
                      {PROFILE.fullName}
                    </span>
                    <span
                      className={`hidden xl:inline-block font-mono-meta text-[9.5px] uppercase tracking-wider px-2 py-0.5 rounded-full border whitespace-nowrap ${
                        darkMode
                          ? 'bg-[#202921] border-[#28332A] text-[#D4AF7A]'
                          : 'bg-[#EBE4D6] border-[#DDD5C7] text-[#7A5234]'
                      }`}
                    >
                      UJI-MNL // &apos;26
                    </span>
                  </div>
                </button>

                <div className="flex lg:hidden items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setCmdQuery('');
                      setCmdOpen(true);
                    }}
                    aria-label="Open quick command palette"
                    className={`inline-flex items-center gap-1 px-2.5 h-8 rounded-full text-[11px] font-mono-meta ${t.btnSecondary}`}
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>⌘K</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDarkMode((prev) => !prev)}
                    aria-label={
                      darkMode ? 'Switch to light mode' : 'Switch to dark mode'
                    }
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${t.btnSecondary}`}
                  >
                    {darkMode ? (
                      <Sun className={`w-3.5 h-3.5 ${t.hojichaText}`} />
                    ) : (
                      <Moon className={`w-3.5 h-3.5 ${t.hojichaText}`} />
                    )}
                  </button>
                </div>
              </div>

              {/* Navigation Tabs + Desktop Right Controls (Always fully visible, zero scrolling) */}
              <div className="flex flex-wrap lg:flex-nowrap items-center gap-1.5">
                <nav
                  aria-label="Primary navigation"
                  className="flex flex-wrap lg:flex-nowrap items-center gap-0.5 sm:gap-1"
                >
                  {NAV_TABS.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => navigateTo(tab.id)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`whitespace-nowrap px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                          isActive ? t.pillActive : t.navInactive
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </nav>

                <div
                  className={`hidden lg:block h-4 w-px mx-1 shrink-0 ${
                    darkMode ? 'bg-[#28332A]' : 'bg-[#DDD5C7]'
                  }`}
                />

                {/* Far Right Controls: Cmd+K + Theme Toggle */}
                <div className="hidden lg:flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setCmdQuery('');
                      setCmdOpen(true);
                    }}
                    aria-label="Open command palette (Cmd+K)"
                    title="Quick jump & search (Cmd+K / Ctrl+K)"
                    className={`inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full text-[11px] font-mono-meta ${t.btnSecondary}`}
                  >
                    <Search className="w-3 h-3 opacity-75" />
                    <span>⌘K</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDarkMode((prev) => !prev)}
                    aria-label={
                      darkMode ? 'Switch to light mode' : 'Switch to dark mode'
                    }
                    title={
                      darkMode
                        ? 'Switch to First-Harvest Washi & Oat (Light)'
                        : 'Switch to Kyoto Matcha Lounge (Dark)'
                    }
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${t.btnSecondary}`}
                  >
                    {darkMode ? (
                      <Sun className={`w-3.5 h-3.5 ${t.hojichaText}`} />
                    ) : (
                      <Moon className={`w-3.5 h-3.5 ${t.hojichaText}`} />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Container */}
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-14">
          {/* ================================================================
              TAB 1: ABOUT ME
             ================================================================ */}
          {activeTab === 'about' && (
            <div className="space-y-10 sm:space-y-12">
              {/* Asymmetric Bento Hero (12-column grid: 7 / 5) */}
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                {/* Left (7 cols) */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-6 py-1">
                  <div className="space-y-5">
                    <span
                      className={`inline-flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-wider font-medium px-3.5 py-1.5 rounded-full ${t.matchaSoft}`}
                    >
                      <span className="relative flex h-2 w-2">
                        <span
                          className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-70 ${
                            darkMode ? 'bg-[#8DC68F]' : 'bg-[#3F7A49]'
                          }`}
                        />
                        <span
                          className={`relative inline-flex rounded-full h-2 w-2 ${
                            darkMode ? 'bg-[#8DC68F]' : 'bg-[#3F7A49]'
                          }`}
                        />
                      </span>
                      {PROFILE.statusPill}
                    </span>

                    <div className="space-y-2">
                      <h1
                        className={`font-accent-serif text-5xl sm:text-[3.85rem] leading-[0.98] tracking-[-0.015em] ${t.ink}`}
                      >
                        {PROFILE.fullName}
                      </h1>
                      <p
                        className={`font-accent-serif italic text-2xl sm:text-[1.65rem] leading-snug ${t.hojichaText}`}
                      >
                        {PROFILE.italicSubline}
                      </p>
                    </div>

                    <p
                      className={`text-[15px] sm:text-[15.5px] leading-[1.82] pt-0.5 ${t.muted}`}
                    >
                      {PROFILE.summary}
                    </p>
                  </div>

                  {/* Action Row */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => navigateTo('projects')}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium ${t.btnPrimary}`}
                    >
                      View projects
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <a
                      href={PROFILE.resumeHref}
                      download={PROFILE.resumeDownloadName}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium ${t.btnSecondary}`}
                    >
                      <Download className="w-4 h-4" />
                      Download resume
                    </a>

                    <button
                      type="button"
                      onClick={() => setResumeOpen(true)}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium ${t.btnSecondary}`}
                    >
                      <FileText className="w-4 h-4" />
                      Electronic resume
                    </button>
                  </div>
                </div>

                {/* Right (5 cols) — Specialty Matcha Tasting Flight Card with Ishiusu Mill Lines */}
                <aside
                  className={`relative overflow-hidden lg:col-span-5 rounded-2xl border p-6 sm:p-7 flex flex-col justify-between space-y-5 ${t.card}`}
                >
                  {/* Subtle Ishiusu Granite Stone Mill Concentric SVG Backdrop */}
                  <IshiusuMillBackdrop
                    className={`pointer-events-none select-none absolute -right-14 -bottom-14 w-56 h-56 opacity-15 ${
                      darkMode ? 'text-[#8DC68F]' : 'text-[#5C8354]'
                    }`}
                  />

                  <div className="relative z-10 space-y-4">
                    {/* Batch Stamp Header */}
                    <div
                      className={`flex items-center justify-between gap-2 pb-3 border-b border-dashed ${t.divider}`}
                    >
                      <span
                        className={`font-mono-meta text-[11px] uppercase tracking-wider ${t.muted}`}
                      >
                        MALATE, MANILA • CLASS OF 2026
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          activeBlend.tone === 'hojicha'
                            ? darkMode
                              ? 'bg-[#D4AF7A]'
                              : 'bg-[#7A5234]'
                            : darkMode
                            ? 'bg-[#8DC68F]'
                            : 'bg-[#2E5A36]'
                        }`}
                      />
                    </div>

                    {/* Tasting Flight Switcher */}
                    <div
                      role="tablist"
                      aria-label="Matcha Blend discipline focus"
                      className={`p-1 rounded-full border grid grid-cols-3 gap-1 ${t.track}`}
                    >
                      {MATCHA_BLENDS.map((blend) => {
                        const active = blend.id === activeBlend.id;
                        const activeClass =
                          blend.tone === 'hojicha'
                            ? darkMode
                              ? 'bg-[#D4AF7A] text-[#101511]'
                              : 'bg-[#7A5234] text-[#FBF9F4]'
                            : darkMode
                            ? 'bg-[#8DC68F] text-[#101511]'
                            : 'bg-[#2E5A36] text-[#FBF9F4]';
                        return (
                          <button
                            key={blend.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setActiveBlendId(blend.id)}
                            className={`font-mono-meta text-[10px] uppercase tracking-wider font-medium py-1.5 px-2 rounded-full text-center transition-all duration-200 ${
                              active ? activeClass : t.navInactive
                            }`}
                          >
                            {blend.tabLabel}
                          </button>
                        );
                      })}
                    </div>

                    {/* Dynamic Flight Readout */}
                    <div className="pt-1 space-y-3.5 transition-all duration-200">
                      <div>
                        <p
                          className={`font-mono-meta text-[10.5px] uppercase tracking-wider ${
                            activeBlend.tone === 'hojicha'
                              ? t.hojichaText
                              : t.matchaText
                          }`}
                        >
                          {activeBlend.eyebrow}
                        </p>
                        <h2
                          className={`font-accent-serif text-3xl leading-tight mt-1 ${t.ink}`}
                        >
                          {activeBlend.discipline}
                        </h2>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {activeBlend.tools.map((tool) => (
                          <span
                            key={tool}
                            className={`font-mono-meta text-[11px] px-2.5 py-1 rounded-full ${t.pillMuted}`}
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Verified Highlight Footer with Dashed Café Receipt Divider */}
                  <div
                    className={`relative z-10 pt-4 border-t border-dashed space-y-1 ${t.divider}`}
                  >
                    <p
                      className={`font-accent-serif italic text-xl leading-snug ${t.ink}`}
                    >
                      {activeBlend.highlight}
                    </p>
                    <p
                      className={`font-mono-meta text-[10.5px] uppercase tracking-wider ${t.muted}`}
                    >
                      {activeBlend.meta}
                    </p>
                  </div>
                </aside>
              </section>

              {/* 3 Clickable Matcha Tin Label Stat Cards */}
              <section
                aria-label="Portfolio highlights"
                className="grid grid-cols-1 sm:grid-cols-3 gap-4"
              >
                {[
                  {
                    tinNo: 'NO. 01',
                    value: '02',
                    label: 'Featured projects',
                    target: 'projects',
                    icon: FolderKanban,
                  },
                  {
                    tinNo: 'NO. 02',
                    value: '05',
                    label: 'Experience & leadership roles',
                    target: 'experience',
                    icon: Briefcase,
                  },
                  {
                    tinNo: 'NO. 03',
                    value: '5×',
                    label: "Dean's Lister (DLS-CSB)",
                    target: 'awards',
                    icon: Award,
                  },
                ].map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <button
                      key={stat.label}
                      type="button"
                      onClick={() => navigateTo(stat.target)}
                      className={`group text-left rounded-2xl border p-6 sm:p-7 ${t.cardHover}`}
                    >
                      <div
                        className={`flex items-center justify-between pb-3 border-b border-dotted ${t.divider}`}
                      >
                        <span
                          className={`font-mono-meta text-[11px] uppercase tracking-wider font-medium ${t.hojichaText}`}
                        >
                          {stat.tinNo}
                        </span>
                        <div className="flex items-center gap-2">
                          <Icon className={`w-4 h-4 ${t.matchaText}`} />
                          <ArrowUpRight
                            className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${t.muted}`}
                          />
                        </div>
                      </div>
                      <p
                        className={`font-accent-serif text-5xl leading-none mt-5 ${t.ink}`}
                      >
                        {stat.value}
                      </p>
                      <p className={`text-sm font-medium mt-2 ${t.muted}`}>
                        {stat.label}
                      </p>
                    </button>
                  );
                })}
              </section>

              {/* 2-Column Overview: Experience Snapshot & Education */}
              <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left: Latest 3 Experience Roles */}
                <div className={`rounded-2xl border p-6 sm:p-8 ${t.card}`}>
                  <div className="flex items-center justify-between gap-4 pb-5">
                    <div>
                      <p
                        className={`font-mono-meta text-[11px] uppercase tracking-wider ${t.hojichaText}`}
                      >
                        01 // RECENT TRAJECTORY
                      </p>
                      <h2
                        className={`font-accent-serif text-3xl leading-tight mt-0.5 ${t.ink}`}
                      >
                        Experience snapshot
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateTo('experience')}
                      className={`inline-flex items-center gap-1 font-mono-meta text-[11px] uppercase tracking-wider font-medium px-3.5 py-1.5 rounded-full transition-colors ${t.pillMuted} hover:opacity-80`}
                    >
                      View all →
                    </button>
                  </div>

                  <div className={`divide-y border-t ${t.divider}`}>
                    {EXPERIENCE.slice(0, 3).map((item) => (
                      <div
                        key={item.id}
                        className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-2"
                      >
                        <div className="space-y-0.5">
                          <h3 className={`text-sm font-semibold ${t.ink}`}>
                            {item.role}
                          </h3>
                          <p className={`text-xs leading-relaxed ${t.muted}`}>
                            {item.organization}
                          </p>
                        </div>
                        <span
                          className={`font-mono-meta text-[11px] uppercase tracking-wider shrink-0 ${t.muted}`}
                        >
                          {item.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Education */}
                <div className={`rounded-2xl border p-6 sm:p-8 ${t.card}`}>
                  <div className="flex items-center justify-between gap-4 pb-5">
                    <div>
                      <p
                        className={`font-mono-meta text-[11px] uppercase tracking-wider ${t.hojichaText}`}
                      >
                        02 // ACADEMIC LINEAGE
                      </p>
                      <h2
                        className={`font-accent-serif text-3xl leading-tight mt-0.5 ${t.ink}`}
                      >
                        Education
                      </h2>
                    </div>
                    <GraduationCap className={`w-5 h-5 ${t.matchaText}`} />
                  </div>

                  <div className={`divide-y border-t ${t.divider}`}>
                    {EDUCATION.map((edu) => (
                      <div
                        key={edu.institution}
                        className="py-4 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-0.5">
                          <h3 className={`text-sm font-semibold ${t.ink}`}>
                            {edu.institution}
                          </h3>
                          <p className={`text-xs ${t.muted}`}>{edu.degree}</p>
                          <p
                            className={`font-mono-meta text-[11px] uppercase tracking-wider pt-1 ${t.muted}`}
                          >
                            {edu.period}
                          </p>
                        </div>
                        <span
                          className={`font-mono-meta text-[10.5px] uppercase tracking-wider font-medium px-2.5 py-0.5 rounded-full shrink-0 ${
                            edu.badge === 'Graduate'
                              ? t.matchaSoft
                              : t.pillMuted
                          }`}
                        >
                          {edu.badge}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* The Matcha Bar Menu: Interactive Tools & Core Competencies */}
              <section className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <p
                      className={`font-mono-meta text-[11px] uppercase tracking-wider ${t.hojichaText}`}
                    >
                      03 // THE MATCHA BAR MENU
                    </p>
                    <h2
                      className={`font-accent-serif text-3xl sm:text-4xl leading-tight mt-0.5 ${t.ink}`}
                    >
                      Tools &amp; Core Competencies
                    </h2>
                  </div>
                  <span
                    className={`font-mono-meta text-[11px] uppercase tracking-wider ${t.muted}`}
                  >
                    SELECT ANY INGREDIENT FOR TASTING NOTE
                  </span>
                </div>

                {/* Warm Porcelain/Stoneware Tasting Note Inspector Tray */}
                <div
                  className={`rounded-2xl border border-dashed px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 transition-all duration-200 ${t.card}`}
                >
                  <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
                    <span
                      className={`font-mono-meta text-[10px] uppercase tracking-wider ${t.hojichaText}`}
                    >
                      TASTING NOTE //
                    </span>
                    <span
                      className={`font-mono-meta text-[11px] uppercase tracking-wider font-medium px-3 py-1 rounded-full ${t.pillActive}`}
                    >
                      {selectedSkill}
                    </span>
                  </div>
                  <p className={`text-xs sm:text-sm leading-relaxed ${t.muted}`}>
                    {SKILL_WORKFLOW[selectedSkill]}
                  </p>
                </div>

                {/* 4 Artisanal Tasting Menu Cards with Dotted Leader Dividers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {SKILL_GROUPS.map((group) => {
                    const Icon = group.icon;
                    return (
                      <div
                        key={group.id}
                        className={`rounded-2xl border p-6 space-y-4 ${t.cardHover}`}
                      >
                        <div
                          className={`flex items-center justify-between pb-3 border-b border-dotted ${t.divider}`}
                        >
                          <span
                            className={`font-mono-meta text-[11px] uppercase tracking-wider ${t.hojichaText}`}
                          >
                            {group.index} //
                          </span>
                          <Icon className={`w-4 h-4 ${t.matchaText}`} />
                        </div>

                        <h3
                          className={`font-accent-serif text-2xl leading-tight ${t.ink}`}
                        >
                          {group.title}
                        </h3>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {group.items.map((skill) => {
                            const active = selectedSkill === skill;
                            return (
                              <button
                                key={skill}
                                type="button"
                                onClick={() => setSelectedSkill(skill)}
                                aria-pressed={active}
                                className={`font-mono-meta text-[11px] px-3 py-1.5 rounded-full transition-all duration-200 ${
                                  active
                                    ? t.pillActive
                                    : `${t.pillMuted} hover:border-[#5C8354]/60`
                                }`}
                              >
                                {skill}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Horizontal Core Competencies Card */}
                <div className={`rounded-2xl border p-6 sm:p-8 ${t.card}`}>
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-dotted ${t.divider}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Sparkles className={`w-4 h-4 ${t.hojichaText}`} />
                      <h3
                        className={`font-accent-serif text-2xl leading-none ${t.ink}`}
                      >
                        Core Competencies
                      </h3>
                    </div>
                    <span
                      className={`font-mono-meta text-[11px] uppercase tracking-wider ${t.muted}`}
                    >
                      06 CORE STRENGTHS
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {CORE_COMPETENCIES.map((item) => (
                      <span
                        key={item}
                        className={`text-xs font-medium px-3.5 py-1.5 rounded-full ${t.pillMuted}`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* ================================================================
              TAB 2: PROJECTS ("House Signatures & System Blueprints")
             ================================================================ */}
          {activeTab === 'projects' && (
            <div className="space-y-8">
              <div className="space-y-2 max-w-2xl">
                <p
                  className={`font-mono-meta text-[11px] uppercase tracking-wider ${t.hojichaText}`}
                >
                  01 // HOUSE SIGNATURES &amp; SYSTEM BLUEPRINTS
                </p>
                <h1
                  className={`font-accent-serif text-4xl sm:text-5xl leading-tight ${t.ink}`}
                >
                  Projects
                </h1>
                <p className={`text-sm sm:text-base leading-relaxed pt-0.5 ${t.muted}`}>
                  Click any architectural node in the system schematic to
                  inspect its role, or open the full case brief.
                </p>
              </div>

              {/* Search & Filter Pills */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-sm">
                  <Search
                    className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${t.muted}`}
                  />
                  <input
                    type="text"
                    value={projectSearch}
                    onChange={(e) => setProjectSearch(e.target.value)}
                    placeholder="Search projects or modules..."
                    aria-label="Search projects"
                    className={`w-full pl-9 pr-4 py-2 rounded-full border text-sm outline-none transition-colors ${t.input}`}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    'All',
                    'System Architecture & Compliance',
                    'Web & App Development',
                  ].map((category) => {
                    const active = projectCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setProjectCategory(category)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                          active ? t.pillActive : t.pillMuted
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Project Cards */}
              {filteredProjects.length === 0 ? (
                <div
                  className={`rounded-2xl border p-12 text-center ${t.card}`}
                >
                  <p className={`text-sm ${t.muted}`}>
                    No projects match your current filter.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {filteredProjects.map((project) => (
                    <article
                      key={project.id}
                      className={`rounded-2xl border p-6 sm:p-8 flex flex-col justify-between space-y-6 ${t.cardHover}`}
                    >
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`font-mono-meta text-[10.5px] uppercase tracking-wider font-medium px-2.5 py-0.5 rounded-full ${t.matchaSoft}`}
                          >
                            {project.category}
                          </span>
                          <span
                            className={`font-mono-meta text-[11px] uppercase tracking-wider ${t.hojichaText}`}
                          >
                            {project.code}
                          </span>
                        </div>

                        <div className="space-y-2">
                          <h2
                            className={`font-accent-serif text-3xl leading-snug ${t.ink}`}
                          >
                            {project.title}
                          </h2>
                          <p className={`text-sm leading-relaxed ${t.muted}`}>
                            {project.summary}
                          </p>
                        </div>

                        <InteractiveProjectSchematic
                          project={project}
                          activeNodeId={activeProjectNodes[project.id]}
                          onSelectNode={(nodeId) =>
                            setActiveProjectNodes((prev) => ({
                              ...prev,
                              [project.id]: nodeId,
                            }))
                          }
                          darkMode={darkMode}
                        />
                      </div>

                      <div
                        className={`pt-4 border-t border-dotted flex items-center justify-between gap-3 ${t.divider}`}
                      >
                        <span
                          className={`font-mono-meta text-[11px] uppercase tracking-wider ${t.muted}`}
                        >
                          {project.nodes.length} CORE MODULES
                        </span>
                        <button
                          type="button"
                          onClick={() => setCaseBriefProject(project)}
                          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium ${t.btnPrimary}`}
                        >
                          Open case brief
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ================================================================
              TAB 3: EXPERIENCE ("Brew & Operations Log" — Bamboo/Matcha Rail)
             ================================================================ */}
          {activeTab === 'experience' && (
            <div className="space-y-8">
              <div className="space-y-2 max-w-2xl">
                <p
                  className={`font-mono-meta text-[11px] uppercase tracking-wider ${t.hojichaText}`}
                >
                  02 // BREW &amp; OPERATIONS LOG
                </p>
                <h1
                  className={`font-accent-serif text-4xl sm:text-5xl leading-tight ${t.ink}`}
                >
                  Experience
                </h1>
                <p className={`text-sm sm:text-base leading-relaxed pt-0.5 ${t.muted}`}>
                  Software quality assurance internship paired with technical
                  live production and student organization logistics.
                </p>
              </div>

              {/* Search & Category Filters */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-sm">
                  <Search
                    className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${t.muted}`}
                  />
                  <input
                    type="text"
                    value={experienceSearch}
                    onChange={(e) => setExperienceSearch(e.target.value)}
                    placeholder="Search roles, organizations, or duties..."
                    aria-label="Search experience"
                    className={`w-full pl-9 pr-4 py-2 rounded-full border text-sm outline-none transition-colors ${t.input}`}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    'All',
                    'Internship',
                    'Ministry & Production',
                    'Student Leadership',
                  ].map((category) => {
                    const active = experienceCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setExperienceCategory(category)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                          active ? t.pillActive : t.pillMuted
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Refined Vertical Bamboo/Matcha Timeline Rail */}
              {filteredExperience.length === 0 ? (
                <div
                  className={`rounded-2xl border p-12 text-center ${t.card}`}
                >
                  <p className={`text-sm ${t.muted}`}>
                    No experience entries match your current filter.
                  </p>
                </div>
              ) : (
                <div
                  className={`relative ml-2 sm:ml-3 pl-6 sm:pl-8 border-l-2 space-y-5 ${
                    darkMode ? 'border-[#28332A]' : 'border-[#C6A675]/65'
                  }`}
                >
                  {filteredExperience.map((item) => (
                    <article
                      key={item.id}
                      className={`relative rounded-2xl border p-6 sm:p-8 ${t.cardHover}`}
                    >
                      {/* Circular Bamboo/Matcha Node Marker */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[33px] sm:-left-[41px] top-8 w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center ${
                          item.category === 'Internship'
                            ? darkMode
                              ? 'bg-[#8DC68F] border-[#101511] ring-2 ring-[#8DC68F]/25'
                              : 'bg-[#2E5A36] border-[#F4EFE6] ring-2 ring-[#5C8354]/25'
                            : darkMode
                            ? 'bg-[#D4AF7A] border-[#101511] ring-2 ring-[#D4AF7A]/20'
                            : 'bg-[#7A5234] border-[#F4EFE6] ring-2 ring-[#C6A675]/35'
                        }`}
                      />

                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`font-mono-meta text-[10.5px] uppercase tracking-wider font-medium px-2.5 py-0.5 rounded-full ${
                                item.category === 'Internship'
                                  ? t.matchaSoft
                                  : t.hojichaSoft
                              }`}
                            >
                              {item.category}
                            </span>
                            <span
                              className={`font-mono-meta text-[11px] uppercase tracking-wider ${t.muted}`}
                            >
                              {item.period}
                            </span>
                          </div>
                          <h2
                            className={`font-accent-serif text-3xl leading-snug pt-1 ${t.ink}`}
                          >
                            {item.role}
                          </h2>
                          <p className={`text-sm font-medium ${t.muted}`}>
                            {item.organization}
                          </p>
                        </div>
                      </div>

                      <ul
                        className={`mt-5 pt-4 border-t border-dotted space-y-2.5 ${t.divider}`}
                      >
                        {item.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className={`flex items-start gap-2.5 text-sm leading-relaxed ${t.muted}`}
                          >
                            <span
                              className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${
                                darkMode ? 'bg-[#8DC68F]' : 'bg-[#2E5A36]'
                              }`}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ================================================================
              TAB 4: AWARDS & HONORS ("Tactile Hanko Stamp Card")
             ================================================================ */}
          {activeTab === 'awards' && (
            <div className="space-y-8">
              <div className="space-y-2 max-w-2xl">
                <p
                  className={`font-mono-meta text-[11px] uppercase tracking-wider ${t.hojichaText}`}
                >
                  03 // HONORS &amp; DISTINCTIONS
                </p>
                <h1
                  className={`font-accent-serif text-4xl sm:text-5xl leading-tight ${t.ink}`}
                >
                  Awards &amp; honors
                </h1>
                <p className={`text-sm sm:text-base leading-relaxed pt-0.5 ${t.muted}`}>
                  Five-time Dean&apos;s Lister at De La Salle College of Saint
                  Benilde and academic &amp; conduct honors from Don Bosco
                  Academy, Bacolor.
                </p>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                {['All', "Dean's Lister", 'Award'].map((category) => {
                  const active = awardCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setAwardCategory(category)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                        active ? t.pillActive : t.pillMuted
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {/* Authentic Tactile 5× Dean's Lister Hanko Stamp Card */}
              {(awardCategory === 'All' ||
                awardCategory === "Dean's Lister") && (
                <section
                  className={`rounded-2xl border border-dashed p-6 sm:p-8 space-y-6 ${t.card} ${
                    darkMode ? 'border-[#394A3C]' : 'border-[#C6A675]'
                  }`}
                >
                  <div
                    className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-dashed ${t.divider}`}
                  >
                    <div className="space-y-1.5">
                      <p
                        className={`font-mono-meta text-[11px] uppercase tracking-wider ${
                          darkMode ? 'text-[#D8685A]' : 'text-[#B84335]'
                        }`}
                      >
                        TACTILE HANKO STAMP CARD // 5× DEAN&apos;S LISTER
                      </p>
                      <h2
                        className={`font-accent-serif text-3xl sm:text-[2.15rem] leading-tight ${t.ink}`}
                      >
                        De La Salle College of Saint Benilde
                      </h2>
                      <p className={`text-xs ${t.muted}`}>
                        Click any term slot to press or lift its vermilion hanko
                        verification seal.
                      </p>
                    </div>

                    <span
                      className={`font-mono-meta text-[11px] uppercase tracking-wider font-medium px-3.5 py-1.5 rounded-full self-start sm:self-auto ${t.matchaSoft}`}
                    >
                      {checkedTermCount} / 5 STAMPED
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                    {DEANS_LISTER_TERMS.map((term, idx) => {
                      const active = Boolean(checkedTerms[term.id]);
                      return (
                        <button
                          key={term.id}
                          type="button"
                          onClick={() =>
                            setCheckedTerms((prev) => ({
                              ...prev,
                              [term.id]: !prev[term.id],
                            }))
                          }
                          aria-pressed={active}
                          className={`group text-center rounded-2xl border p-4 min-h-[168px] flex flex-col items-center justify-between transition-all duration-200 ${
                            darkMode
                              ? 'bg-[#121813] border-[#28332A] hover:border-[#D8685A]/60'
                              : 'bg-[#F4EFE6]/70 border-[#DDD5C7] hover:border-[#B84335]/50'
                          }`}
                        >
                          <div className="w-full flex items-center justify-between">
                            <span
                              className={`font-mono-meta text-[10px] uppercase tracking-wider ${t.muted}`}
                            >
                              0{idx + 1}
                            </span>
                            <span
                              className={`font-mono-meta text-[9.5px] uppercase tracking-wider ${
                                active
                                  ? darkMode
                                    ? 'text-[#D8685A]'
                                    : 'text-[#B84335]'
                                  : t.muted
                              }`}
                            >
                              {active ? 'SEALED' : 'TAP'}
                            </span>
                          </div>

                          {/* Debossed Circular Slot + Vermilion Hanko Seal */}
                          <div className="my-2 flex items-center justify-center h-[74px]">
                            <div
                              className={`w-[68px] h-[68px] rounded-full flex items-center justify-center transition-all duration-300 ${
                                active
                                  ? `border-[2px] -rotate-6 scale-100 ${
                                      darkMode
                                        ? 'border-[#D8685A] bg-[#B84335]/15 text-[#E57C6E]'
                                        : 'border-[#B84335] bg-[#B84335]/8 text-[#B84335]'
                                    }`
                                  : `border border-dashed rotate-0 scale-95 ${
                                      darkMode
                                        ? 'border-[#28332A] bg-[#101511]/80 text-[#526054]'
                                        : 'border-[#C6A675]/75 bg-[#EBE4D6]/60 text-[#8F8575]'
                                    }`
                              }`}
                            >
                              {active ? (
                                <div className="flex flex-col items-center justify-center leading-none">
                                  <span className="font-accent-serif italic text-xl">
                                    DL
                                  </span>
                                  <span className="font-mono-meta text-[8px] uppercase tracking-wider mt-0.5">
                                    {term.term}
                                  </span>
                                </div>
                              ) : (
                                <Circle className="w-4 h-4 opacity-45" />
                              )}
                            </div>
                          </div>

                          <div className="space-y-0.5">
                            <p className={`text-xs font-semibold ${t.ink}`}>
                              {term.term}
                            </p>
                            <p
                              className={`font-mono-meta text-[10.5px] uppercase tracking-wider ${t.muted}`}
                            >
                              A.Y {term.ay}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Two Dedicated Award Cards */}
              {(awardCategory === 'All' || awardCategory === 'Award') && (
                <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {DEDICATED_AWARDS.map((award) => (
                    <article
                      key={award.id}
                      className={`rounded-2xl border p-6 sm:p-7 flex items-start justify-between gap-4 ${t.cardHover}`}
                    >
                      <div className="flex items-start gap-3.5">
                        <span
                          className={`w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0 mt-0.5 ${t.hojichaSoft}`}
                        >
                          <Award className="w-4 h-4" />
                        </span>
                        <div className="space-y-1">
                          <h2
                            className={`font-accent-serif text-2xl leading-snug ${t.ink}`}
                          >
                            {award.title}
                          </h2>
                          <p className={`text-sm ${t.muted}`}>
                            {award.institution}
                          </p>
                          <p
                            className={`font-mono-meta text-[11px] uppercase tracking-wider pt-0.5 ${t.muted}`}
                          >
                            {award.period}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`font-mono-meta text-[10.5px] uppercase tracking-wider font-medium px-2.5 py-0.5 rounded-full shrink-0 ${t.pillMuted}`}
                      >
                        {award.category}
                      </span>
                    </article>
                  ))}
                </section>
              )}
            </div>
          )}

          {/* ================================================================
              TAB 5: REFLECTIONS ("The Matcha Zine" — 3 Documentation Boxes)
             ================================================================ */}
          {activeTab === 'reflections' && (
            <div className="space-y-8">
              <div className="space-y-2 max-w-2xl">
                <p
                  className={`font-mono-meta text-[11px] uppercase tracking-wider ${t.hojichaText}`}
                >
                  04 // THE MATCHA ZINE
                </p>
                <h1
                  className={`font-accent-serif text-4xl sm:text-5xl leading-tight ${t.ink}`}
                >
                  Reflections
                </h1>
              </div>

              {/* 3 Indie Print Zine Documentation & Reflection Boxes */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {REFLECTION_BOXES.map((box) => {
                  const Icon = box.icon;
                  const coverPhoto = box.photos[0];
                  const badgeClass =
                    box.tone === 'hojicha' ? t.hojichaSoft : t.matchaSoft;
                  const iconColor =
                    box.tone === 'hojicha' ? t.hojichaText : t.matchaText;

                  return (
                    <button
                      key={box.id}
                      type="button"
                      onClick={() => openReflectionBox(box)}
                      className={`group text-left rounded-2xl border p-4 sm:p-5 flex flex-col justify-between space-y-5 focus:outline-none hover:-translate-y-0.5 ${t.cardHover}`}
                    >
                      {/* Warm Stationery Photo Frame (p-2 bg-[#F4EFE6] border) */}
                      <div
                        className={`p-2 rounded-xl border ${
                          darkMode
                            ? 'bg-[#101511] border-[#28332A]'
                            : 'bg-[#F4EFE6] border-[#DDD5C7]'
                        }`}
                      >
                        <div
                          className={`relative aspect-[4/3] w-full overflow-hidden rounded-lg ${
                            darkMode ? 'bg-[#121813]' : 'bg-[#EBE4D6]'
                          }`}
                        >
                          <SmartReflectionImage
                            src={coverPhoto?.src}
                            alt={coverPhoto?.label || box.title}
                            ambientBackdrop
                            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                            fallback={
                              <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center gap-2.5">
                                <span
                                  className={`w-11 h-11 rounded-full inline-flex items-center justify-center border ${
                                    darkMode
                                      ? 'bg-[#171E18] border-[#28332A]'
                                      : 'bg-[#FBF9F4] border-[#DDD5C7]'
                                  }`}
                                >
                                  <Icon className={`w-5 h-5 ${iconColor}`} />
                                </span>
                                <span
                                  className={`font-mono-meta text-[10px] uppercase tracking-wider ${t.muted}`}
                                >
                                  {box.photos.length} Photo Slots Ready
                                </span>
                              </div>
                            }
                          />

                          {/* Subtle Zine Issue & Photo Count Badges */}
                          <div className="absolute top-2.5 left-2.5 right-2.5 z-20 flex items-center justify-between gap-2">
                            <span
                              className={`font-mono-meta text-[10px] uppercase tracking-wider font-medium px-2.5 py-0.5 rounded-full backdrop-blur-md border ${
                                darkMode
                                  ? 'bg-[#101511]/85 border-[#28332A] text-[#F1EDE4]'
                                  : 'bg-[#FBF9F4]/90 border-[#DDD5C7] text-[#1B241D]'
                              }`}
                            >
                              {box.index}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 font-mono-meta text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full backdrop-blur-md border ${
                                darkMode
                                  ? 'bg-[#101511]/85 border-[#28332A] text-[#F1EDE4]'
                                  : 'bg-[#FBF9F4]/90 border-[#DDD5C7] text-[#1B241D]'
                              }`}
                            >
                              <ImageIcon className="w-3 h-3" />
                              {box.photos.length} photos
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Zine Editorial Body */}
                      <div className="px-1 flex-1 flex flex-col justify-between space-y-5">
                        <div className="space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`font-mono-meta text-[10px] uppercase tracking-wider font-medium px-2.5 py-0.5 rounded-full ${badgeClass}`}
                            >
                              {box.tag}
                            </span>
                            <span
                              className={`font-mono-meta text-[10px] uppercase tracking-wider ${t.muted}`}
                            >
                              {box.period}
                            </span>
                          </div>

                          <h2
                            className={`font-accent-serif italic text-[1.75rem] leading-tight pt-1 ${t.ink}`}
                          >
                            {box.title}
                          </h2>

                          <p
                            className={`font-mono-meta text-[10.5px] leading-relaxed ${t.muted}`}
                          >
                            {box.subtitle}
                          </p>

                          <p className={`text-sm leading-relaxed pt-1 ${t.muted}`}>
                            {box.previewText}
                          </p>
                        </div>

                        <div
                          className={`pt-4 border-t border-dotted flex items-center justify-between gap-2 ${t.divider}`}
                        >
                          <span
                            className={`font-mono-meta text-[11px] uppercase tracking-wider font-medium ${iconColor}`}
                          >
                            Open photos &amp; reflection
                          </span>
                          <ArrowUpRight
                            className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${t.muted}`}
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 6: CONTACT ("Letterpress Bar Coaster")
             ================================================================ */}
          {activeTab === 'contact' && (
            <div className="space-y-8">
              <div className="space-y-2 max-w-2xl">
                <p
                  className={`font-mono-meta text-[11px] uppercase tracking-wider ${t.hojichaText}`}
                >
                  05 // LETTERPRESS BAR COASTERS
                </p>
                <h1
                  className={`font-accent-serif text-4xl sm:text-5xl leading-tight ${t.ink}`}
                >
                  Contact
                </h1>
                <p className={`text-sm sm:text-base leading-relaxed pt-0.5 ${t.muted}`}>
                  Reach out directly regarding QA, software testing, or
                  Information Systems opportunities.
                </p>
              </div>

              {/* 3 Letterpress Calling Cards with Double-Hairline Inner Borders */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  {
                    key: 'email',
                    label: 'Email',
                    value: PROFILE.email,
                    href: `mailto:${PROFILE.email}`,
                    icon: Mail,
                    actionLabel: 'Send email',
                  },
                  {
                    key: 'phone',
                    label: 'Phone',
                    value: PROFILE.phone,
                    href: PROFILE.phoneHref,
                    icon: Phone,
                    actionLabel: 'Call',
                  },
                  {
                    key: 'location',
                    label: 'Location',
                    value: PROFILE.location,
                    href: null,
                    icon: MapPin,
                    actionLabel: null,
                  },
                ].map((contact) => {
                  const Icon = contact.icon;
                  const isCopied = copiedField === contact.key;
                  return (
                    <div
                      key={contact.key}
                      className={`rounded-2xl border p-2.5 ${t.cardHover}`}
                    >
                      {/* Double-Hairline Letterpress Inner Frame */}
                      <div
                        className={`h-full rounded-xl p-5 sm:p-6 ring-1 ring-inset flex flex-col justify-between space-y-6 ${
                          darkMode
                            ? 'ring-[#28332A] bg-[#151B16]'
                            : 'ring-[#DDD5C7] bg-[#FBF9F4]'
                        }`}
                      >
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span
                              className={`w-9 h-9 rounded-full inline-flex items-center justify-center ${t.pillMuted}`}
                            >
                              <Icon className={`w-4 h-4 ${t.matchaText}`} />
                            </span>
                            <span
                              className={`font-mono-meta text-[11px] uppercase tracking-wider ${t.hojichaText}`}
                            >
                              {contact.label}
                            </span>
                          </div>

                          <div>
                            {contact.href ? (
                              <a
                                href={contact.href}
                                className={`font-accent-serif text-2xl leading-snug break-all hover:underline underline-offset-4 ${t.ink}`}
                              >
                                {contact.value}
                              </a>
                            ) : (
                              <p
                                className={`font-accent-serif text-2xl leading-snug ${t.ink}`}
                              >
                                {contact.value}
                              </p>
                            )}
                          </div>
                        </div>

                        <div
                          className={`pt-4 border-t border-dotted flex items-center justify-between gap-2 ${t.divider}`}
                        >
                          {contact.href ? (
                            <a
                              href={contact.href}
                              className={`inline-flex items-center gap-1 font-mono-meta text-[11px] uppercase tracking-wider hover:underline underline-offset-4 ${t.muted}`}
                            >
                              {contact.actionLabel}
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          ) : (
                            <span
                              className={`font-mono-meta text-[11px] uppercase tracking-wider ${t.muted}`}
                            >
                              Philippines
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(
                                contact.key,
                                contact.value,
                                `Copied ${contact.label.toLowerCase()}`
                              )
                            }
                            className={`inline-flex items-center gap-1.5 font-mono-meta text-[11px] uppercase tracking-wider font-medium px-3 py-1 rounded-full transition-all duration-200 ${
                              isCopied ? t.pillActive : t.pillMuted
                            }`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                Copy
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Resume Shortcut */}
              <div
                className={`rounded-2xl border p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${t.card}`}
              >
                <div className="space-y-1">
                  <p
                    className={`font-mono-meta text-[11px] uppercase tracking-wider ${t.hojichaText}`}
                  >
                    PRINTABLE DOSSIER
                  </p>
                  <h2
                    className={`font-accent-serif text-2xl sm:text-3xl leading-tight ${t.ink}`}
                  >
                    Download or print Sebastian&apos;s resume
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={PROFILE.resumeHref}
                    download={PROFILE.resumeDownloadName}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium ${t.btnPrimary}`}
                  >
                    <Download className="w-4 h-4" />
                    Download resume
                  </a>
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium ${t.btnSecondary}`}
                  >
                    <FileText className="w-4 h-4" />
                    Electronic resume
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Kyoto Stationery Footer */}
        <footer className={`border-t mt-12 ${t.divider}`}>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <ChawanBowlIcon className={`w-4 h-4 ${t.matchaText}`} />
              <span className={`font-accent-serif text-lg ${t.ink}`}>
                {PROFILE.fullName}
              </span>
            </div>
            <span
              className={`font-mono-meta text-[11px] uppercase tracking-wider ${t.muted}`}
            >
              BS Information Systems • Press ⌘K to jump anywhere
            </span>
          </div>
        </footer>
      </div>

      {/* ====================================================================
          INTERACTIVE ⌘K COMMAND PALETTE MODAL
         ==================================================================== */}
      {cmdOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setCmdOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <div
            className={`w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl ${t.card}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input */}
            <div
              className={`flex items-center gap-3 px-4 py-3.5 border-b ${t.divider}`}
            >
              <Command className={`w-4 h-4 shrink-0 ${t.matchaText}`} />
              <input
                ref={cmdInputRef}
                type="text"
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                onKeyDown={handleCmdKeyDown}
                placeholder="Jump to section, project, role, or action..."
                aria-label="Command search"
                className={`w-full bg-transparent text-sm outline-none ${t.ink} placeholder:${t.muted}`}
              />
              <button
                type="button"
                onClick={() => setCmdOpen(false)}
                className={`font-mono-meta text-[10px] px-2 py-0.5 rounded-md ${t.pillMuted}`}
              >
                ESC
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
              {commandItems.length === 0 ? (
                <p className={`py-8 text-center text-xs ${t.muted}`}>
                  No matching commands found.
                </p>
              ) : (
                commandItems.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === cmdSelectedIdx;
                  const prevGroup =
                    idx > 0 ? commandItems[idx - 1].group : null;
                  const showGroup = item.group !== prevGroup;
                  return (
                    <React.Fragment key={item.id}>
                      {showGroup && (
                        <p
                          className={`font-mono-meta text-[10px] uppercase tracking-wider px-3 pt-2.5 pb-1 ${t.hojichaText}`}
                        >
                          {item.group}
                        </p>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setCmdSelectedIdx(idx)}
                        onClick={item.action}
                        className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-xs sm:text-sm transition-colors ${
                          active
                            ? darkMode
                              ? 'bg-[#202921] text-[#F1EDE4]'
                              : 'bg-[#EBE4D6] text-[#1B241D]'
                            : t.muted
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Icon
                            className={`w-4 h-4 shrink-0 ${active ? t.matchaText : t.muted
                              }`}
                          />
                          <span className="truncate font-medium">
                            {item.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className={`font-mono-meta text-[10.5px] ${t.muted}`}>
                            {item.meta}
                          </span>
                          {active && (
                            <CornerDownLeft
                              className={`w-3.5 h-3.5 ${t.matchaText}`}
                            />
                          )}
                        </div>
                      </button>
                    </React.Fragment>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div
              className={`px-4 py-2.5 border-t flex items-center justify-between font-mono-meta text-[10px] ${t.divider} ${t.muted}`}
            >
              <span>↑↓ Navigate • ↵ Select</span>
              <span>⌘K Quick Jump</span>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          PROJECT CASE BRIEF MODAL
         ==================================================================== */}
      {caseBriefProject && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-sm"
          onClick={() => setCaseBriefProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-brief-title"
        >
          <div
            className={`w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border shadow-2xl ${t.card}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 border-b backdrop-blur-md ${
                darkMode
                  ? 'bg-[#171E18]/95 border-[#28332A]'
                  : 'bg-[#FBF9F4]/95 border-[#DDD5C7]'
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`font-mono-meta text-[10.5px] uppercase tracking-wider font-medium px-2.5 py-0.5 rounded-full ${t.matchaSoft}`}
                >
                  {caseBriefProject.category}
                </span>
                <span
                  className={`font-mono-meta text-[10.5px] uppercase tracking-wider ${t.hojichaText}`}
                >
                  {caseBriefProject.code}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setCaseBriefProject(null)}
                aria-label="Close case brief"
                className={`w-8 h-8 rounded-full inline-flex items-center justify-center ${t.btnSecondary}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <h2
                  id="case-brief-title"
                  className={`font-accent-serif text-3xl leading-snug ${t.ink}`}
                >
                  {caseBriefProject.title}
                </h2>
                <p className={`text-sm sm:text-base leading-relaxed ${t.muted}`}>
                  {caseBriefProject.summary}
                </p>
              </div>

              <InteractiveProjectSchematic
                project={caseBriefProject}
                activeNodeId={activeProjectNodes[caseBriefProject.id]}
                onSelectNode={(nodeId) =>
                  setActiveProjectNodes((prev) => ({
                    ...prev,
                    [caseBriefProject.id]: nodeId,
                  }))
                }
                darkMode={darkMode}
              />

              <div className="space-y-3">
                <h3
                  className={`font-mono-meta text-[11px] uppercase tracking-wider flex items-center gap-2 ${t.hojichaText}`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  Case Brief Highlights
                </h3>
                <ul className="space-y-2">
                  {caseBriefProject.briefHighlights.map((point) => (
                    <li
                      key={point}
                      className={`flex items-start gap-2.5 text-sm leading-relaxed ${t.muted}`}
                    >
                      <span
                        className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${
                          darkMode ? 'bg-[#8DC68F]' : 'bg-[#2E5A36]'
                        }`}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          REFLECTION DOCUMENTATION MODAL (Canva-Reference Stacked Layout)
          Top: Click / Swipe Photo Carousel (< | Photo | >)
          Bottom: Reflection & Key Learnings
         ==================================================================== */}
      {activeReflectionBox && (() => {
        const photos = activeReflectionBox.photos;
        const currentPhoto = photos[activeSlideIdx] || photos[0];
        const BoxIcon = activeReflectionBox.icon;
        const isHojicha = activeReflectionBox.tone === 'hojicha';

        return (
          <div
            className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-sm"
            onClick={() => setActiveReflectionBox(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="reflection-modal-title"
          >
            <div
              className={`w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl border shadow-2xl flex flex-col ${t.card}`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* TOP PANEL: Unobstructed Header + Full-Frame Swipeable Photo Stage + Slide Dots */}
              <div
                className={`w-full shrink-0 border-b ${t.divider} ${
                  darkMode ? 'bg-[#121813]' : 'bg-[#EBE4D6]'
                }`}
              >
                {/* Clean Top Control Strip (never overlaps photo faces) */}
                <div
                  className={`flex items-center justify-between gap-2 px-4 py-2.5 border-b ${t.divider} ${
                    darkMode ? 'bg-[#171E18]' : 'bg-[#F4EFE6]'
                  }`}
                >
                  <span
                    className={`font-mono-meta text-[11px] uppercase tracking-wider font-medium ${t.muted}`}
                  >
                    {activeSlideIdx + 1} / {photos.length} • Swipe or click
                  </span>

                  <div className="flex items-center gap-1.5">
                    {resolvedSlideSrc && (
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxPhoto({
                            src: resolvedSlideSrc,
                            caption: currentPhoto.caption,
                            title: `${activeReflectionBox.title} — ${currentPhoto.label}`,
                          })
                        }
                        aria-label="Open full-screen photo"
                        title="Expand photo"
                        className={`w-8 h-8 rounded-full inline-flex items-center justify-center border transition-colors ${
                          darkMode
                            ? 'bg-[#171E18] border-[#28332A] text-[#F1EDE4] hover:border-[#8DC68F]'
                            : 'bg-[#FBF9F4] border-[#DDD5C7] text-[#1B241D] hover:border-[#2E5A36]'
                        }`}
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setActiveReflectionBox(null)}
                      aria-label="Close reflection viewer"
                      className={`w-8 h-8 rounded-full inline-flex items-center justify-center border transition-colors ${
                        darkMode
                          ? 'bg-[#171E18] border-[#28332A] text-[#F1EDE4] hover:border-[#8DC68F]'
                          : 'bg-[#FBF9F4] border-[#DDD5C7] text-[#1B241D] hover:border-[#2E5A36]'
                      }`}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Swipeable Full-Frame Photo Stage */}
                <div
                  onTouchStart={(e) =>
                    handleSwipeStart(e.touches[0].clientX, e.target)
                  }
                  onTouchEnd={(e) =>
                    handleSwipeEnd(e.changedTouches[0].clientX)
                  }
                  onPointerDown={(e) => {
                    if (e.pointerType === 'mouse') {
                      handleSwipeStart(e.clientX, e.target);
                    }
                  }}
                  onPointerUp={(e) => {
                    if (e.pointerType === 'mouse') {
                      handleSwipeEnd(e.clientX);
                    }
                  }}
                  className="relative w-full min-h-[340px] sm:min-h-[420px] flex items-center justify-center select-none overflow-hidden cursor-grab active:cursor-grabbing"
                >
                  <SmartReflectionImage
                    key={currentPhoto.src}
                    src={currentPhoto.src}
                    alt={currentPhoto.caption || currentPhoto.label}
                    draggable={false}
                    ambientBackdrop
                    className="w-full h-auto max-h-[66vh] object-contain"
                    onStatusChange={setResolvedSlideSrc}
                    fallback={
                      <div className="w-full min-h-[340px] sm:min-h-[420px] flex flex-col items-center justify-center px-14 text-center gap-3">
                        <span
                          className={`w-12 h-12 rounded-full inline-flex items-center justify-center border ${
                            darkMode
                              ? 'bg-[#171E18] border-[#28332A]'
                              : 'bg-[#FBF9F4] border-[#DDD5C7]'
                          }`}
                        >
                          <BoxIcon
                            className={`w-5 h-5 ${
                              isHojicha ? t.hojichaText : t.matchaText
                            }`}
                          />
                        </span>
                        <div className="space-y-1 max-w-md">
                          <p
                            className={`font-accent-serif italic text-xl ${t.ink}`}
                          >
                            {currentPhoto.label}
                          </p>
                          <p className={`text-xs ${t.muted}`}>
                            {currentPhoto.caption}
                          </p>
                          <p
                            className={`font-mono-meta text-[10.5px] pt-1.5 ${
                              isHojicha ? t.hojichaText : t.matchaText
                            }`}
                          >
                            Insert photo at: public{currentPhoto.src} (.jpg / .jpeg / .png / .webp)
                          </p>
                        </div>
                      </div>
                    }
                  />

                  {/* Left (<) Arrow Button */}
                  {photos.length > 1 && (
                    <button
                      type="button"
                      onClick={handlePrevSlide}
                      aria-label="Previous photo"
                      className={`absolute left-2.5 sm:left-3.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full inline-flex items-center justify-center backdrop-blur-md border transition-all duration-200 ${
                        darkMode
                          ? 'bg-[#101511]/85 border-[#28332A] text-[#F1EDE4] hover:border-[#8DC68F] hover:bg-[#171E18]'
                          : 'bg-[#FBF9F4]/92 border-[#DDD5C7] text-[#1B241D] hover:border-[#2E5A36] hover:bg-[#FBF9F4]'
                      }`}
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                  )}

                  {/* Right (>) Arrow Button */}
                  {photos.length > 1 && (
                    <button
                      type="button"
                      onClick={handleNextSlide}
                      aria-label="Next photo"
                      className={`absolute right-2.5 sm:right-3.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full inline-flex items-center justify-center backdrop-blur-md border transition-all duration-200 ${
                        darkMode
                          ? 'bg-[#101511]/85 border-[#28332A] text-[#F1EDE4] hover:border-[#8DC68F] hover:bg-[#171E18]'
                          : 'bg-[#FBF9F4]/92 border-[#DDD5C7] text-[#1B241D] hover:border-[#2E5A36] hover:bg-[#FBF9F4]'
                      }`}
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  )}
                </div>

                {/* Clean Slide Indicator Dots Strip (photos + reflections only) */}
                <div
                  className={`flex items-center justify-center px-4 py-2.5 border-t ${t.divider} ${
                    darkMode ? 'bg-[#171E18]' : 'bg-[#F4EFE6]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 shrink-0">
                    {photos.map((photo, idx) => {
                      const active = idx === activeSlideIdx;
                      return (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => setActiveSlideIdx(idx)}
                          aria-label={`View photo ${idx + 1}`}
                          className={`h-1.5 rounded-full transition-all duration-200 ${
                            active
                              ? isHojicha
                                ? darkMode
                                  ? 'w-5 bg-[#D4AF7A]'
                                  : 'w-5 bg-[#7A5234]'
                                : darkMode
                                ? 'w-5 bg-[#8DC68F]'
                                : 'w-5 bg-[#2E5A36]'
                              : darkMode
                              ? 'w-1.5 bg-[#3A4D3F] hover:bg-[#97A398]'
                              : 'w-1.5 bg-[#C6A675]/65 hover:bg-[#7A5234]'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* BOTTOM PANEL: Reflection & Key Learnings */}
              <div
                className={`p-6 sm:p-8 space-y-5 ${
                  darkMode ? 'bg-[#171E18]' : 'bg-[#FBF9F4]'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`font-mono-meta text-[10.5px] uppercase tracking-wider font-medium px-2.5 py-0.5 rounded-full ${
                        isHojicha ? t.hojichaSoft : t.matchaSoft
                      }`}
                    >
                      {activeReflectionBox.index} // {activeReflectionBox.tag}
                    </span>
                    <span
                      className={`font-mono-meta text-[11px] uppercase tracking-wider ${t.muted}`}
                    >
                      {activeReflectionBox.period}
                    </span>
                  </div>

                  <h2
                    id="reflection-modal-title"
                    className={`font-accent-serif italic text-3xl sm:text-[2.15rem] leading-tight ${t.ink}`}
                  >
                    {activeReflectionBox.title}
                  </h2>

                  <p className={`font-mono-meta text-xs ${t.muted}`}>
                    {activeReflectionBox.subtitle}
                  </p>
                </div>

                {/* Reflection Paragraphs */}
                <div className="space-y-3.5">
                  {activeReflectionBox.reflectionParagraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className={`text-sm sm:text-[15px] leading-[1.82] ${t.muted}`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Key Learnings / Documentation Summary */}
                <div
                  className={`pt-4 border-t border-dotted space-y-2.5 ${t.divider}`}
                >
                  <h3
                    className={`font-mono-meta text-[11px] uppercase tracking-wider ${
                      isHojicha ? t.hojichaText : t.matchaText
                    }`}
                  >
                    Key Takeaways
                  </h3>
                  <ul className="space-y-2">
                    {activeReflectionBox.keyLearnings.map((point) => (
                      <li
                        key={point}
                        className={`flex items-start gap-2.5 text-sm leading-relaxed ${t.muted}`}
                      >
                        <span
                          className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${
                            isHojicha
                              ? darkMode
                                ? 'bg-[#D4AF7A]'
                                : 'bg-[#7A5234]'
                              : darkMode
                              ? 'bg-[#8DC68F]'
                              : 'bg-[#2E5A36]'
                          }`}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ====================================================================
          REFLECTIONS PHOTO LIGHTBOX MODAL
         ==================================================================== */}
      {lightboxPhoto && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-md"
          onClick={() => setLightboxPhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
        >
          <div
            className="relative max-w-4xl w-full space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 text-[#F1EDE4]">
              <p className="font-accent-serif italic text-xl truncate">
                {lightboxPhoto.title}
              </p>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close photo lightbox"
                className="w-8 h-8 rounded-full inline-flex items-center justify-center bg-[#171E18] border border-[#28332A] text-[#F1EDE4] hover:border-[#8DC68F] transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#28332A] bg-[#101511]">
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.title}
                className="w-full max-h-[82vh] object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          DOWNLOADABLE & PRINTABLE ELECTRONIC RESUME MODAL
         ==================================================================== */}
      {resumeOpen && (
        <div
          id="printable-resume-overlay"
          className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm p-3 sm:p-6"
          onClick={() => setResumeOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Electronic Resume"
        >
          <div
            className="max-w-[820px] mx-auto my-2 sm:my-4 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Toolbar (Hidden when printing) */}
            <div className="no-print sticky top-2 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#28332A] bg-[#171E18]/95 text-[#F1EDE4] px-4 py-3 shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#8DC68F]" />
                <span className="font-mono-meta text-[11px] uppercase tracking-wider font-medium">
                  Electronic Resume
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={PROFILE.resumeHref}
                  download={PROFILE.resumeDownloadName}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#8DC68F] text-[#101511] hover:bg-[#A0D3A2] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download PDF
                </a>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#202921] text-[#F1EDE4] border border-[#28332A] hover:border-[#8DC68F]/60 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save as PDF
                </button>

                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  aria-label="Close electronic resume"
                  className="w-8 h-8 rounded-full inline-flex items-center justify-center bg-[#202921] border border-[#28332A] text-[#F1EDE4] hover:border-[#8DC68F]/60 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Crisp White Printable Resume Sheet */}
            <article
              id="printable-resume-sheet"
              className="bg-white text-[#1B241D] rounded-2xl border border-[#DDD5C7] shadow-2xl px-6 py-8 sm:px-11 sm:py-10 space-y-6"
            >
              {/* Header */}
              <header className="border-b border-[#DDD5C7] pb-5 space-y-1.5">
                <h1 className="font-accent-serif text-3xl sm:text-4xl leading-none text-[#1B241D]">
                  {PROFILE.fullName}
                </h1>
                <p className="font-mono-meta text-[11px] font-medium uppercase tracking-wider text-[#2E5A36]">
                  {PROFILE.statusPill}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-meta text-[11px] text-[#5A6359] pt-1">
                  <span>{PROFILE.location}</span>
                  <span>•</span>
                  <span>{PROFILE.phone}</span>
                  <span>•</span>
                  <span>{PROFILE.email}</span>
                </div>
              </header>

              {/* Summary */}
              <section className="space-y-1.5">
                <h2 className="font-mono-meta text-[10.5px] font-medium uppercase tracking-wider text-[#2E5A36]">
                  Professional Summary
                </h2>
                <p className="text-[13px] leading-[1.65] text-[#2F3D31]">
                  {PROFILE.summary}
                </p>
              </section>

              {/* Education */}
              <section className="space-y-2.5">
                <h2 className="font-mono-meta text-[10.5px] font-medium uppercase tracking-wider text-[#2D5A36] border-b border-[#EEF1EA] pb-1">
                  Education
                </h2>
                <div className="space-y-2">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.institution}
                      className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5"
                    >
                      <div>
                        <p className="text-[13px] font-semibold text-[#161E17]">
                          {edu.institution}
                        </p>
                        <p className="text-[12.5px] text-[#5C675D]">
                          {edu.degree}
                        </p>
                      </div>
                      <p className="font-mono-meta text-[11px] text-[#5C675D] shrink-0">
                        {edu.period}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Experience */}
              <section className="space-y-3">
                <h2 className="font-mono-meta text-[10.5px] font-medium uppercase tracking-wider text-[#2D5A36] border-b border-[#EEF1EA] pb-1">
                  Experience &amp; Leadership
                </h2>
                <div className="space-y-3">
                  {EXPERIENCE.map((item) => (
                    <div key={item.id} className="space-y-1">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
                        <p className="text-[13px] font-semibold text-[#161E17]">
                          {item.role}{' '}
                          <span className="font-normal text-[#5C675D]">
                            — {item.organization}
                          </span>
                        </p>
                        <p className="font-mono-meta text-[11px] text-[#5C675D] shrink-0">
                          {item.period}
                        </p>
                      </div>
                      <ul className="list-disc pl-5 space-y-1 text-[12.5px] leading-[1.55] text-[#2F3D31]">
                        {item.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Projects */}
              <section className="space-y-2.5">
                <h2 className="font-mono-meta text-[10.5px] font-medium uppercase tracking-wider text-[#2D5A36] border-b border-[#EEF1EA] pb-1">
                  Projects
                </h2>
                <div className="space-y-2">
                  {PROJECTS.map((project) => (
                    <div key={project.id} className="space-y-0.5">
                      <p className="text-[13px] font-semibold text-[#161E17]">
                        {project.title}{' '}
                        <span className="text-[11.5px] font-normal text-[#5C675D]">
                          ({project.category})
                        </span>
                      </p>
                      <p className="text-[12.5px] leading-[1.55] text-[#2F3D31]">
                        {project.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Skills & Competencies */}
              <section className="space-y-2">
                <h2 className="font-mono-meta text-[10.5px] font-medium uppercase tracking-wider text-[#2D5A36] border-b border-[#EEF1EA] pb-1">
                  Tools &amp; Core Competencies
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-[12.5px] text-[#2F3D31]">
                  {SKILL_GROUPS.map((group) => (
                    <p key={group.id}>
                      <span className="font-semibold text-[#161E17]">
                        {group.title}:
                      </span>{' '}
                      {group.items.join(', ')}
                    </p>
                  ))}
                </div>
                <p className="text-[12.5px] text-[#2F3D31] pt-0.5">
                  <span className="font-semibold text-[#161E17]">
                    Core Competencies:
                  </span>{' '}
                  {CORE_COMPETENCIES.join(' • ')}
                </p>
              </section>

              {/* Awards & Honors */}
              <section className="space-y-2">
                <h2 className="font-mono-meta text-[10.5px] font-medium uppercase tracking-wider text-[#2D5A36] border-b border-[#EEF1EA] pb-1">
                  Awards &amp; Honors
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-[12.5px] text-[#2F3D31]">
                  {[...DEANS_LISTER_TERMS].reverse().map((term) => (
                    <li key={term.id}>
                      <span className="font-medium text-[#161E17]">
                        Dean&apos;s Lister — {term.label}
                      </span>{' '}
                      <span className="text-[#5C675D]">
                        — De La Salle College of Saint Benilde
                      </span>
                    </li>
                  ))}
                  {DEDICATED_AWARDS.map((award) => (
                    <li key={award.id}>
                      <span className="font-medium text-[#161E17]">
                        {award.title}
                      </span>{' '}
                      <span className="text-[#5C675D]">
                        — {award.institution}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            </article>
          </div>
        </div>
      )}
    </div>
  );
}
