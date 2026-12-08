/**
 * Every job and school on the site lives here, so a new role is added in one file.
 * Each view keeps its own wording: the About page uses full entries, the corkboard
 * uses short ticket notes, and the phone homepage uses one-line stops.
 */

/* ---------- About page (full entries) ---------- */

export type HistoryEntry = {
  date: string;
  role: string;
  org: string;
  note?: string;
  bullets: string[];
};

export const EDUCATION: HistoryEntry[] = [
  {
    date: "May 2027",
    role: "Rutgers, The State University of New Jersey",
    org: "Rutgers Business School",
    note: "GPA: 3.6 — Dean’s List Sophomore – Junior Year",
    bullets: [
      "Double major: Computer Science and Business Analytics & IT (BAIT)",
      "Coursework: Algorithms, Data Structures, Database Design, Software Methodology",
      "Road to Silicon Valley marketing committee member",
      "Attended San Francisco Startup Grind 2024 and 2025"
    ]
  },
  {
    date: "June 2023",
    role: "Computer Science & Applied Engineering Academy",
    org: "Voorhees High School",
    note: "GPA: 3.7 — National Technical Honors Society",
    bullets: [
      "1 of 25 students in a four-year technical program",
      "Girls Who Code mentor, weekly Java workshops"
    ]
  }
];
export const EXPERIENCE: HistoryEntry[] = [
  {
    date: "September 2026 – Present",
    role: "AI & Enterprise Data Analytics Co-Op",
    org: "Macy's",
    bullets: [
      "Debugged a critical pricing-recommendation edge case in GCP",
      "Ship data engineering and AI features in bi-weekly Agile sprints",
      "Extended part-time after the summer internship"
    ]
  },
  {
    date: "June 2026 – August 2026",
    role: "AI & Enterprise Data Analytics Intern",
    org: "Macy's",
    bullets: [
      "Built a Vertex AI multi-agent chatbot for 200+ merchants",
      "Cut data lookups from 4+ minutes to under 60 seconds",
      "Built an 11-source BigQuery data pipeline for agentic projects"
    ]
  },
  {
    date: "March 2026 – Present",
    role: "Full Stack Developer",
    org: "TaxFlow · Stealth Startup",
    bullets: [
      "Building a full-stack transaction classification app",
      "Integrated Stripe Financial Connections for bank data",
      "Developed a hybrid ML + LLM transaction categorization engine"
    ]
  },
  {
    date: "October 2025 – May 2026",
    role: "AI Technician Co-Op",
    org: "Construction Specialties Group",
    bullets: [
      "Built a multi-agent ITSM proof-of-concept with a custom Graph MCP server",
      "Documented MCP, RAG, and vectorization for future AI projects",
      "Extended part-time after the summer internship"
    ]
  },
  {
    date: "June 2025 – August 2025",
    role: "AI Engineer Intern",
    org: "Construction Specialties Group",
    bullets: [
      "Deployed a multi-agent analytics app turning Fabric data into dashboards",
      "Built an HR policy chatbot with privacy guardrails"
    ]
  },
  {
    date: "May 2024 – Present",
    role: "Head Supervisor / IT Support Specialist",
    org: "Rutgers Office of Information Technology",
    bullets: [
      "Lead and train a 200-consultant IT help desk team",
      "Oversee 1,000+ daily ServiceNow tickets for 100K+ users",
      "Managed outages independently during late shifts"
    ]
  },
  {
    date: "October 2021 – February 2025",
    role: "Manager",
    org: "Kuay Tiew Noodles and More",
    bullets: [
      "Supervised 10+ staff, maintained 4.6 Google rating",
      "Designed menus with Adobe InDesign, Illustrator, Photoshop",
      "Handled customer service in a high-pressure environment"
    ]
  },
  {
    date: "Summer 2023 – 2024",
    role: "IT Intern",
    org: "Voorhees High School",
    bullets: [
      "Reimaged and refurbished 1,000+ laptops/desktops",
      "Repaired laptops (screens, batteries, keyboards)"
    ]
  }
];

/* ---------- homepage corkboard (order tickets, oldest first) ---------- */

export type Ticket = {
  years: string;
  org: string;
  role: string;
  notes: string[];
  school?: boolean;
  now?: boolean;
  photo?: { src: string; w: number; h: number; caption: string };
  sticker?: string;
};

export const TICKETS: Ticket[] = [
  {
    years: "'19–'23",
    org: 'voorhees cs academy',
    role: 'Computer Science & Applied Engineering Academy, Voorhees HS',
    notes: ['four years of CS and engineering coursework'],
    school: true,
  },
  {
    years: "'21–'25",
    org: 'kuay tiew noodles',
    role: 'Manager',
    notes: ['supervised 10+ staff, kept a 4.6 Google rating', 'designed the menus in InDesign + Illustrator'],
    sticker: '/stickers/adobesticker.png',
  },
  {
    years: "'23–'24",
    org: 'voorhees high school',
    role: 'IT Intern',
    notes: ['reimaged and refurbished 1,000+ laptops/desktops', 'repaired screens, batteries, keyboards'],
  },
  {
    years: "'23–'27",
    org: 'rutgers',
    role: 'B.S. Business Analytics & IT + Computer Science',
    notes: ['graduating May 2027'],
    school: true,
    now: true,
  },
  {
    years: "'24–",
    org: 'rutgers oit',
    role: 'Head Supervisor / IT Support Specialist',
    notes: ['lead help desk operations, 200+ consultants', 'handle outages solo on late shifts'],
    now: true,
    sticker: '/stickers/recieptsticker.png',
    photo: { src: '/oitTeam.jpg', w: 1100, h: 643, caption: 'the help desk crew' },
  },
  {
    years: "'25",
    org: 'construction specialties',
    role: 'AI Engineer Intern',
    notes: ['data analytics assistant in Azure AI Foundry + Fabric', 'HR LLM in Python + Flask'],
  },
  {
    years: "'25–'26",
    org: 'construction specialties',
    role: 'AI Technician Co-Op',
    notes: ['multi-agent ITSM solution', 'MCP server for Outlook Calendar + Fabric tables'],
  },
  {
    years: "'26–",
    org: 'taxflow',
    role: 'Full Stack Developer (freelance)',
    notes: ['React rebuild wired to Supabase, Stripe, Clerk', 'document-identification LLM with confidence scores'],
    now: true,
    sticker: '/stickers/matchasticker.png',
  },
  {
    years: "'26",
    org: "macy's",
    role: 'Technology Intern, MTECH',
    notes: ['AI and data analytics team'],
    photo: { src: '/macys.jpg', w: 1200, h: 1600, caption: 'mtech!' },
  },
];

/* ---------- phone homepage timeline ---------- */

export const PHONE_TIMELINE = [
  { period: 'Jun 2023',   role: 'CS & Eng Academy',   org: 'Voorhees HS',  edu: true  },
  { period: 'May 2024',  role: 'IT Head Supervisor',  org: 'Rutgers OIT',  edu: false },
  { period: 'Jun 2025',   role: 'AI Engineer Intern',  org: 'Construction Specialties',          edu: false },
  { period: 'Oct 2025',  role: 'AI Technician Co-Op', org: 'Construction Specialties',          edu: false },
  { period: 'Mar 2026',  role: 'Full Stack Dev',       org: 'TaxFlow',      edu: false },
  { period: 'Jun 2026',   role: 'AI & Data Intern',    org: "Macy's",       edu: false },
  { period: 'Sep 2026',   role: 'AI & Data Co-Op',     org: "Macy's",       edu: false },
  { period: 'May 2027',   role: 'B.S. BAIT + CS',      org: 'Rutgers',      edu: true  },
];
