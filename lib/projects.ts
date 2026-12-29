export type Project = {
  number: string;
  title: string;
  description: string;
  details: string;
  tags: string[];
  github: string | null;
  live: string | null;
  private: boolean;
  images: string[];
  video?: string | null;
  /** looping, silent clip that plays in the project's print on /projects */
  clip?: { src: string; poster: string };
  /** real photo tucked beside the clip in the project's section */
  photo?: { src: string; alt: string };
  /** short line under the name in the /projects list */
  kicker?: string;
  /** one-sentence version of the description, for /projects */
  blurb?: string;
  /** heading for the project's story further down /projects */
  headline?: string;
  comingSoon?: boolean;
  /** true = highlighted project (full section on /projects, top of the homepage board). Unset = regular project. */
  highlighted?: boolean;
  /** the first image is a drawing, not a real screenshot */
  illustration?: boolean;
  /** AI use in development: 'assisted' (AI tools helped write code) or 'none'. Unset = not labelled yet. */
  ai?: 'assisted' | 'none';
  /** optional short note shown with the AI flag, e.g. what the AI helped with */
  aiNote?: string;
};

export const PROJECTS: Project[] = [
  {
    number: '01',
    title: 'reroot',
    kicker: 'Top 5, Techstart 2026',
    blurb: 'Matches students with the right roommate, the right home, or both.',
    headline: 'Top 5 at Techstart',
    clip: { src: '/projects/clips/reroot.mp4', poster: '/projects/clips/reroot.jpg' },
    photo: { src: '/rerootPresentation.JPEG', alt: 'the reroot team pitching on stage at Techstart' },
    highlighted: true,
    description:
      'reroot lets students match their way, whether it\'s the right roommate, the right home, or both, powered by adaptive AI.',
    details:
      'Developed solo as part of a 4-person team for the Techstart 2026 competition in March, where the project placed in the top 5 and was evaluated by industry professionals. Reroot lets users browse and match with potential roommates or housing listings, with flexible filtering across both categories.',
    tags: ['React', 'TypeScript', 'Flask', 'Tailwind', 'OpenAI', 'Docker'],
    github: 'https://github.com/abstractcubism/reroot-app',
    live: null,
    private: false,
    images: ['/projects/reroot.jpg'],
    video: '/demoVideos/ReRootDemo.mp4',
    ai: 'assisted',
  },
  {
    number: '02',
    title: 'DJ Y',
    kicker: 'Summer 2026',
    blurb: 'An MCP server that turns Spotify and Last.fm into your own personal DJ.',
    headline: 'Your next favorite song, two hops away',
    clip: { src: '/projects/clips/dj-y.mp4', poster: '/projects/clips/dj-y.jpg' },
    highlighted: true,
    description:
      'An MCP server that turns Spotify and Last.fm into a personal DJ, with a two-hop recommendation engine that sorts picks by how familiar they\'ll feel.',
    details:
      'Built in Summer 2026. DJ Y exposes a two-hop music recommendation engine over MCP, with familiarity bucketing so suggestions range from safe bets to deep cuts, plus Spotify functions for acting on the results.',
    tags: ['Python', 'MCP', 'Spotify API', 'Last.fm API'],
    github: 'https://github.com/abstractcubism/dj-y',
    live: null,
    private: false,
    images: [],
  },
  {
    number: '03',
    title: 'OIT Walk-in Tracker',
    kicker: 'In use at Rutgers',
    blurb: 'Keeps the Rutgers OIT help desk line moving, from intake to reporting.',
    headline: 'Built for my own help desk',
    clip: { src: '/projects/clips/walkin-tracker.mp4', poster: '/projects/clips/walkin-tracker.jpg' },
    highlighted: true,
    description:
      'An in-house tool used at the Rutgers OIT help desk to manage walk-in users, handling intake and reporting.',
    details:
      'Built for and used at my job at Rutgers Office of Information Technology. The tracker manages walk-in users at the help desk, from intake through reporting.',
    tags: ['JavaScript'],
    github: 'https://github.com/abstractcubism/oit-walkin-tracker',
    live: null,
    private: false,
    images: [],
    ai: 'assisted',
  },
  {
    number: '04',
    title: 'Portfolio Website',
    kicker: 'You\'re on it',
    blurb: 'This site, drawn and animated as a little café.',
    headline: 'The café you\'re standing in',
    clip: { src: '/projects/clips/portfolio.mp4', poster: '/projects/clips/portfolio.jpg' },
    description:
      'The site you\'re on. Built with Next.js 15, Tailwind CSS v4, GSAP, and Framer Motion. Features a terminal load animation, ASCII cube renderer, and GSAP horizontal scroll.',
    details:
      'Designed with a focus on interactive animation and clean design. Features a custom terminal boot sequence, a real-time ASCII cube rendered in a React component, and GSAP animations. Deployed on Vercel.',
    tags: ['Next.js', 'TypeScript', 'GSAP', 'Tailwind'],
    github: 'https://github.com/abstractcubism/my-portfolio',
    live: 'https://leahhami.dev',
    private: false,
    images: ['/projects/portfolio.jpg'],
    ai: 'assisted',
    aiNote: 'built with help from Claude Code',
  },
  {
    number: '05',
    title: 'Minecraft Server',
    kicker: 'On Oracle Cloud',
    blurb: 'A modded Minecraft server that I set up, tuned and host myself.',
    headline: 'It gets back up on its own',
    clip: { src: '/projects/clips/minecraft.mp4', poster: '/projects/clips/minecraft.jpg' },
    description:
      'A private modded Minecraft server I run on an ARM Linux machine in Oracle Cloud. It starts itself on boot and recovers from crashes on its own.',
    details:
      'Runs the Craftoria modpack on Ubuntu, managed as a systemd service inside tmux. I tuned Java memory and garbage collection to fit 2 cores and 12 GB of RAM, traced crashes back to a monitoring script and nightly system updates, and locked it down with a whitelist and firewall rules. I also wrote a runbook for operating, troubleshooting, and backing it up.',
    tags: ['Oracle Cloud', 'Linux', 'systemd', 'Bash', 'NeoForge'],
    github: 'https://github.com/abstractcubism/minecraft-server',
    live: null,
    private: false,
    images: ['/projects/minecraft-server.png'],
    illustration: true,
  },
  {
    number: '06',
    title: 'Coming Soon',
    description: 'Something new is in the works... generating description...',
    details: 'Stay tuned!',
    tags: [],
    github: null,
    live: null,
    private: false,
    images: [],
    comingSoon: true,
  },
];

export const HIGHLIGHTED = PROJECTS.filter((p) => p.highlighted);
export const REGULAR = PROJECTS.filter((p) => !p.highlighted);
/** The pile of prints on /projects: highlighted first, nothing that isn't built yet. */
export const PRINTS = [...HIGHLIGHTED, ...REGULAR].filter((p) => !p.comingSoon);
