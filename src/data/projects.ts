import resumeAsset from '@/assets/resume.pdf.asset.json';
export type Project = {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  status: 'Case study' | 'In Development';
  description: string;
  stack: string[];
  achievement: string;
  preview: 'indexing' | 'enterprise' | 'taiga' | 'commerce';
  overview: string;
  challenge: string;
  constraints: string;
  role: string;
  decisions: { title: string; text: string }[];
  approach: string[];
  results: string[];
  lessons: string;
  private: boolean;
};

export const projects: Project[] = [
  {
    slug: 'high-performance-file-indexing',
    name: 'High-Performance File Indexing System',
    shortName: 'Less waiting. More processing.',
    category: 'Performance engineering',
    status: 'Case study',
    description: 'Re-engineering browser-based file indexing to handle large datasets without compromising responsiveness.',
    stack: ['TypeScript', 'Web Workers', 'IndexedDB', 'React'],
    achievement: '74.6% faster processing',
    preview: 'indexing',
    overview: 'An advanced browser-based indexing system designed to efficiently process large volumes of files. The benchmark covered 129,621 files and brought processing time down from 191.09 seconds to 48.50 seconds.',
    challenge: 'Large file collections put pressure on both computation and browser storage. The engineering challenge was to increase throughput while keeping work coordinated and the interface responsive.',
    constraints: 'Browser execution, asynchronous workers, and IndexedDB transaction overhead. The system also needed to control how much pending work accumulated between processing and persistence.',
    role: 'Frontend performance engineering: indexing orchestration, worker coordination, and the persistence pipeline described in this case study.',
    decisions: [
      { title: 'An in-memory job queue', text: 'Keep pending jobs in memory and distribute work through a shared worker pool instead of repeatedly rebuilding the execution pipeline.' },
      { title: 'A shared worker pool', text: 'Separate file processing from the main thread and coordinate workers through one queue.' },
      { title: 'Double-buffered persistence', text: 'Collect processed results in one buffer while another is being written to IndexedDB. Group writes to reduce transaction overhead.' },
      { title: 'Backpressure by design', text: 'Control the flow of jobs when persistence falls behind processing, rather than allowing pending results to grow without a bound.' },
    ],
    approach: ['Queue file indexing jobs in memory.', 'Dispatch jobs to the shared worker pool.', 'Collect completed results in a write buffer.', 'Swap buffers and persist batches to IndexedDB.', 'Apply backpressure between processing and writing.'],
    results: ['129,621 files processed in the benchmark', 'Processing time: 191.09s → 48.50s', '74.6% reduction in processing time', 'IndexedDB bulk writes: 9,959 → 130'],
    lessons: 'The benchmark highlights the importance of treating computation and persistence as one pipeline. Worker coordination, batching, and flow control need to be considered together—not optimized in isolation.',
    private: false,
  },
  {
    slug: 'enterprise-data-management', name: 'Enterprise Data Management Platform', shortName: 'Complex data. Clear decisions.', category: 'Enterprise application', status: 'Case study',
    description: 'Advanced search, analytical dashboards, and AI-powered interactions in one enterprise workspace.',
    stack: ['Next.js', 'TypeScript', 'Redux Toolkit', 'RTK Query', 'Material UI', 'AG Grid', 'Chart.js'], achievement: 'Built for data-intensive workflows', preview: 'enterprise',
    overview: 'A large-scale enterprise platform bringing advanced search, analytics, file management, and AI-powered interactions into a cohesive workspace.',
    challenge: 'Support complex workflows and large datasets without forcing users to navigate disconnected tools. Search, tables, charts, and conversational interactions all needed to work together.',
    constraints: 'Large datasets, server-side pagination, virtualized interfaces, multilingual content, and private enterprise information. Product screenshots shown here are illustrative, not confidential production screens.',
    role: 'Frontend development for enterprise interfaces, with emphasis on architecture, data fetching, complex tables, and collaboration with backend and product teams. Exact project responsibilities are pending confirmation.',
    decisions: [{ title: 'Server-side data workflows', text: 'Use server-side pagination and advanced filtering to work with large datasets without loading every record into the browser.' }, { title: 'Purpose-built interfaces', text: 'Combine AG Grid for complex data tables, Chart.js for analytics, and Material UI for consistent interface patterns.' }, { title: 'A multilingual workspace', text: 'Treat language support as a cross-cutting concern across navigation, data views, and real-time AI chat interactions.' }],
    approach: ['Structure search and filtering around enterprise workflows.', 'Connect server-side data through RTK Query.', 'Present records through paginated and virtualized tables.', 'Integrate analytical dashboards and real-time AI chat.', 'Support multilingual interfaces.'],
    results: ['Advanced search and filtering', 'Server-side pagination and virtualization', 'Analytical dashboards', 'Real-time AI chat interactions', 'Multilingual support'],
    lessons: 'Complex enterprise interfaces benefit from clear boundaries between server data, local state, and presentation. Detailed production outcomes and project-specific lessons are pending confirmation.', private: true,
  },
  {
    slug: 'taiga-ecommerce', name: 'Taiga E-commerce Platform', shortName: 'A considered commerce experience.', category: 'E-commerce · Multilingual', status: 'Case study',
    description: 'A premium watch storefront connecting thoughtful product discovery with powerful inventory management.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'TanStack Query', 'Zustand', 'next-intl'], achievement: 'From storefront to administration', preview: 'taiga',
    overview: 'A multilingual e-commerce platform focused on premium watches, product discovery, inventory management, and checkout experiences.',
    challenge: 'Bring a clear, responsive shopping experience together with the operational tools needed to manage a product catalog and inventory across languages.',
    constraints: 'Multilingual content, responsive storefront layouts, advanced filtering, and consistent inventory and checkout experiences. The preview is an illustrative concept, not a production screenshot.',
    role: 'Frontend implementation across the storefront and administration experience. Exact ownership and delivery details are pending confirmation.',
    decisions: [{ title: 'Internationalization as architecture', text: 'Use next-intl to support a multilingual experience throughout the storefront.' }, { title: 'Separate server and local state', text: 'Use TanStack Query for server data and Zustand for local application state.' }, { title: 'A shared interface system', text: 'Build responsive shopping and administration interfaces with Tailwind CSS and customized shadcn/ui patterns.' }],
    approach: ['Develop the multilingual storefront foundation.', 'Build the product catalog and advanced filters.', 'Connect product discovery with the checkout experience.', 'Create the admin dashboard and inventory workflows.'],
    results: ['Multilingual architecture', 'Product catalog and advanced filtering', 'Responsive storefront', 'Admin dashboard', 'Inventory and checkout management'],
    lessons: 'Commerce needs consistency between what shoppers see and what administrators manage. Detailed implementation trade-offs and project outcomes are pending confirmation.', private: false,
  },
  {
    slug: 'full-stack-ecommerce', name: 'Full-Stack E-commerce Application', shortName: 'Connecting the full stack.', category: 'Full-stack development', status: 'In Development',
    description: 'An end-to-end commerce application exploring authentication, relational data, and payment workflows.',
    stack: ['React', 'TypeScript', 'Express.js', 'PostgreSQL', 'Drizzle ORM', 'Clerk', 'Polar'], achievement: 'An ongoing engineering exploration', preview: 'commerce',
    overview: 'An in-development full-stack application demonstrating frontend and backend integration, authentication, database management, and payment workflows.',
    challenge: 'Build a cohesive commerce application across the interface, server, authentication, relational database, and payments rather than treating each layer as a separate demo.',
    constraints: 'This project is still in development. Implementation details, production results, and public demo availability have not yet been provided.',
    role: 'Full-stack application development. Final scope and specific responsibilities will be documented as the project progresses.',
    decisions: [{ title: 'A typed application stack', text: 'Use React and TypeScript for the frontend, with Express.js for the server layer.' }, { title: 'Relational persistence', text: 'Use PostgreSQL and Drizzle ORM for database management.' }, { title: 'Dedicated identity and billing tools', text: 'Integrate Clerk for authentication and Polar for payment workflows.' }],
    approach: ['Define the frontend and server boundaries.', 'Model relational data with PostgreSQL and Drizzle ORM.', 'Integrate authentication with Clerk.', 'Connect payment workflows through Polar.', 'Document results once implementation is complete.'],
    results: ['In development — no completed performance claims', 'Frontend and backend integration', 'Authentication and database management', 'Payment workflows'],
    lessons: 'A final retrospective will be added after implementation and validation. No completed outcomes are claimed for this ongoing project.', private: false,
  },
];
export function findProject(slug: string) { return projects.find(project => project.slug === slug); }
export const profile = { email: 'rezafafa78@gmail.com', github: 'https://github.com/RezaFarzipour', linkedin: 'https://www.linkedin.com/in/rezafarzipour/', resume: resumeAsset.url };
