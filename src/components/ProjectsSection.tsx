import { Github, ExternalLink } from 'lucide-react';
import SectionBlock from './SectionBlock';
import { Badge } from './ui/badge';
import { playHover, playClick } from '@/hooks/useSoundEffects';

const projects = [
  {
    title: 'ThinkUni',
    isNew: true,
    description:
      '🚀 Built a multi-service eCommerce platform offering services ranging from food ordering to career opportunities within a single application. Focused on performance, scalability, and seamless user experience.',
    tags: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'REST API',
      'Swiper',
      'Redux'
    ],
    liveUrl: 'https://thinkuni.in/',
  },
  {
    title: 'Ajay Associates',
    description:
      '🔐 Developed a secure web application for managing sensitive financial and document data, including loan tracking, balance management, and payment records with a strong focus on data integrity and reliability.',
    tags: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'REST API',
      'Firestore',
      'Redux'
    ],
    liveUrl: 'https://ajay-associates.vercel.app/',
  },
  {
    title: 'BIT Maintenance',
    description:
      '⚡ Built a full-stack application to monitor and manage hardware devices efficiently, optimizing power consumption and usage through data-driven insights and visualizations.',
    tags: [
      'React',
      'Tailwind CSS',
      'MongoDB',
      'Chart.js',
      'Express.js',
      'Node.js',
      'Zustand'
    ],
  },
  {
    title: 'Spnotz',
    description:
      '📝 Developed an online notepad with auto-save functionality, enabling users to securely store and access notes from anywhere with a smooth and responsive UI.',
    tags: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Zustand',
    ],
    githubUrl: 'https://github.com/guna2341/note-pad',
    liveUrl: 'https://spnotz.vercel.app/',
  },
  {
    title: 'Library Management System',
    description:
      '📚 Designed and developed a library management portal to efficiently manage books, users, and transactions within the college environment.',
    tags: [
      'React',
      'Node.js',
      'Express.js',
      'Firestore',
      'Tailwind CSS',
      'Zustand'
    ],
    githubUrl: 'https://github.com/guna2341/library_management',
    liveUrl: 'http://library-management-iota-ebon.vercel.app/register',
  },
  {
    title: 'Meetings Portal',
    description:
      '📅 Built a meeting management platform where users can create meetings, invite participants, and manage schedules with an intuitive interface.',
    tags: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Zustand',
      'Node.js',
      'Firestore'
    ],
    githubUrl: 'https://github.com/guna2341/meetings-portal',
  },
];

const ProjectsSection = () => (
  <SectionBlock id="projects" title="Projects">
    <div className="flex md:grid md:grid-cols-2 lg:grid-cols-2 gap-8 overflow-x-auto md:overflow-x-visible pt-6 pb-12 md:py-0 snap-x snap-mandatory scrollbar-hide px-4 md:px-0 -mx-4 md:mx-0">
      {projects.map((project) => (
        <div
          key={project.title}
          onMouseEnter={playHover}
          className="group relative border-4 border-black p-8 flex flex-col justify-between hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-1 hover:-translate-y-1 transition-all duration-300 bg-white min-w-[300px] w-full md:w-auto snap-start rounded-none"
        >
          {'isNew' in project && project.isNew && (
            <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-[10px] font-black uppercase tracking-tighter border-4 border-black z-10 rotate-12 group-hover:rotate-6 transition-transform rounded-none">
              LATEST WORK
            </div>
          )}
          <div>
            <h3 className="text-xl font-black text-foreground group-hover:underline decoration-4 underline-offset-4">
              {project.title}
            </h3>
            <p className="body-text mt-4 text-sm font-normal leading-relaxed">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              {project.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="font-mono text-[10px] font-bold border border-black/10 px-1.5 py-0"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-8 pt-6 border-t border-black/10">
          {project?.githubUrl && 
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClick}
              className="flex items-center justify-center gap-2 px-4 py-2 border-2 border-black bg-white text-[10px] font-black uppercase tracking-wider transition-all duration-300 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-black hover:text-white rounded-none"
            >
              <Github className="w-3.5 h-3.5" />
              Source
            </a>
            }
            {project?.liveUrl && 
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClick}
              className="flex items-center justify-center gap-2 px-4 py-2 border-2 border-black bg-white text-[10px] font-black uppercase tracking-wider transition-all duration-300 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-black hover:text-white rounded-none"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Demo
            </a>
            }
          </div>
        </div>
      ))}
    </div>

    <div className="mt-12 flex justify-center md:justify-start">
      <a
        href="https://github.com/guna2341"
        target="_blank"
        rel="noopener noreferrer"
        onClick={playClick}
        className="group flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] border-b-2 border-black pb-1 hover:gap-4 transition-all"
      >
        <Github className="w-4 h-4" />
        View All Projects
      </a>
    </div>
  </SectionBlock>
);

export default ProjectsSection;
