import marks from './resumeMarks.json';

export const RESUME_PDF = '/resume.pdf';
export const RESUME_FILENAME = 'Leah-Hamilton-Resume.pdf';
/** Page one of the PDF as a picture; scripts/resume-marks.py makes it and resumeMarks.json. */
export const RESUME_PAGE = { src: '/resume-page.webp', width: 1870, height: 2420 };

type Note = { name: string; role: string; line: string; photo?: { src: string; caption: string; focus?: string } };

/** What shows beside the page while each section is zoomed in. Wording comes from the résumé. */
const NOTES: Record<string, Note> = {
  macys: { name: 'Macy’s', role: 'AI & Enterprise Data Analytics Intern', line: 'Data lookups cut from over 4 minutes to under 60 seconds', photo: { src: '/macys.jpg', caption: 'macy’s', focus: '50% 75%' } },
  taxflow: { name: 'TaxFlow', role: 'Full Stack Developer', line: 'A hybrid ML + LLM engine that sorts transactions' },
  csg: { name: 'Construction Specialties Group', role: 'AI Engineer Intern', line: 'A custom Microsoft GraphAPI MCP server' },
  oit: { name: 'Rutgers OIT', role: 'Head Supervisor/IT Support Specialist', line: 'Leading a 200-consultant IT support team', photo: { src: '/oitTeam.jpg', caption: 'the oit team' } },
  rutgers: { name: 'Rutgers University', role: 'Class of May 2027', line: 'Computer science and business analytics', photo: { src: '/startupGrind2024.jpg', caption: 'startup grind 2024', focus: '50% 70%' } },
  academy: { name: 'Computer Science and Applied Engineering Academy', role: 'Voorhees High School', line: '1 of 25 students in a four-year technical program' },
  djy: { name: 'DJ Y', role: 'Summer 2026', line: 'A two-hop music recommendation engine' },
  reroot: { name: 'ReRoot', role: 'Spring 2026', line: 'Hackathon finalist', photo: { src: '/rerootPresentation.JPEG', caption: 'pitching reroot', focus: '50% 80%' } },
  bloomberg: { name: 'Bloomberg churn analysis', role: 'Spring 2025', line: 'Built at the Women in Data conference', photo: { src: '/bloombergGroup.jpg', caption: 'women in data, 2025' } },
  skills: { name: 'Skills', role: 'Programming, cloud and AI tools', line: 'Python, SQL, GCP, Microsoft AI Foundry and more' },
};

export const RESUME_SECTIONS = marks.map((m) => ({ ...m, ...NOTES[m.id] }));
