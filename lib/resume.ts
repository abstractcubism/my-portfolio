import { PROJECTS } from './projects';
import marks from './resumeMarks.json';

export const RESUME_PDF = '/resume.pdf';
export const RESUME_FILENAME = 'Leah-Hamilton-Resume.pdf';
/** Page one of the PDF as a picture; scripts/resume-marks.py makes it and resumeMarks.json. */
export const RESUME_PAGE = { src: '/resume-page.webp', width: 1870, height: 2420 };

/** `project` is a title in lib/projects.ts; the note and the page then link to it. */
type Note = { name: string; line: string; project?: string; link?: string; photo?: { src: string; caption: string; focus?: string } };

/** What shows beside the page while each section is zoomed in. Each line should add something the résumé doesn’t say. */
const NOTES: Record<string, Note> = {
  macys: { name: 'Macy’s', line: 'MTECH is Macy’s technology team. After the summer I came back in September as a co-op, so now I do this around my classes.', photo: { src: '/macys.jpg', caption: 'macy’s', focus: '50% 75%' } },
  taxflow: { name: 'TaxFlow', line: 'This one is freelance. Besides sorting transactions, it reads the documents people upload and says how sure it is about what each one is.' },
  csg: { name: 'Construction Specialties Group', line: 'The MCP server plugs into Outlook Calendar, which is how the agents book appointments. The HR chatbot runs on Python and Flask.' },
  oit: { name: 'Rutgers OIT', line: 'On late shifts I’ve handled outages on my own. I also built the walk-in tracker our help desk uses, with check-in on an iPad.', project: 'OIT Walk-in Tracker', link: 'See the walk-in tracker', photo: { src: '/oitTeam.jpg', caption: 'the oit team' } },
  rutgers: { name: 'Rutgers University', line: 'Outside of class I’ve gone to see Y Combinator, Stanford, AbbVie and Arcellx in person. This is me at my first Startup Grind.', photo: { src: '/startupGrind2024.jpg', caption: 'startup grind 2024', focus: '50% 70%' } },
  academy: { name: 'Computer Science and Applied Engineering Academy', line: 'In high school I also managed a noodle restaurant and designed its menus. Then I came back here as an IT intern and refurbished 1,000+ computers.' },
  djy: { name: 'DJ Y', line: 'I made this because Spotify’s DJ kept putting Don Toliver next to Ariana Grande. Mine skips your last 50 songs and leans toward artists you haven’t heard.', project: 'DJ Y', link: 'See DJ Y' },
  reroot: { name: 'ReRoot', line: 'I was the only developer on our team of four. We pitched it on stage at Rutgers Techstart and placed in the top 5.', project: 'reroot', link: 'See ReRoot', photo: { src: '/rerootPresentation.JPEG', caption: 'pitching reroot', focus: '50% 80%' } },
  bloomberg: { name: 'Bloomberg churn analysis', line: 'That’s the group outside Bloomberg. There were panels too, so the day wasn’t all modeling.', photo: { src: '/bloombergGroup.jpg', caption: 'women in data, 2025' } },
  skills: { name: 'Skills', line: 'Not listed: InDesign, Illustrator and Photoshop. I made the stickers on my about page myself.' },
};

/** Where a project lives on /projects. Every version of that page gives its projects these ids. */
const projectHref = (title?: string) => {
  const project = PROJECTS.find((p) => p.title === title);
  return project && `/projects#project-${project.number}`;
};

export const RESUME_SECTIONS = marks.map((m) => ({ ...m, ...NOTES[m.id], href: projectHref(NOTES[m.id].project) }));
