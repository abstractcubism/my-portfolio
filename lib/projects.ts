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
