type HistoryEntry = {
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
