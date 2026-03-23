import SectionBlock from './SectionBlock';

const experiences = [
  {
    role: 'Frontend Developer Intern',
    company: 'Crayon D',
    period: '2026 (Internship)',
    description:
      '🚀 Worked on real-world frontend applications using React. Built responsive and interactive UI components, implemented CRUD operations, and integrated backend APIs. 🔐 Gained hands-on experience with JWT authentication and writing clean, scalable code while collaborating in a team environment.',
  },
  {
    role: 'Full Stack Developer',
    company: 'College Projects',
    period: '2024 – Present',
    description:
      '💻 Developed multiple full-stack applications using the MERN stack. Designed and built end-to-end features including frontend UI, backend APIs, and database integration. 📦 Focused on performance, scalability, and clean architecture while solving real-world problems.',
  },
  {
    role: 'Freelance MERN Stack Developer',
    company: 'ThinkUni',
    period: '2025',
    description:
      '🔥 Delivered client-based web solutions using React, Node.js, and MongoDB. Built scalable features, handled API integrations, and ensured smooth user experience. 🤝 Collaborated with teams using Git and met client expectations on time.',
  },
  {
    role: 'Freelance Developer',
    company: 'Ajay Associates',
    period: '2025',
    description:
      '⚡ Developed and customized web solutions based on client requirements. Focused on delivering efficient, user-friendly applications with clean UI and reliable backend functionality.',
  },
];

const ExperienceSection = () => (
  <SectionBlock id="experience" title="Experience">
    <div className="space-y-12">
      {experiences.map((exp) => (
        <div
          key={exp.role}
          className="relative pl-8 md:pl-0 border-l md:border-l-0 border-black/20 md:grid md:grid-cols-[1fr_2fr] md:gap-8 pb-12 last:pb-0"
        >
          <div className="md:text-right md:pr-8 md:border-r border-black/20 relative">
            <div className="hidden md:block absolute top-1 -right-[5px] w-[9px] h-[9px] rounded-none bg-black"></div>
            <div className="md:hidden absolute top-1 -left-[5px] w-[9px] h-[9px] rounded-none bg-black"></div>

            <h4 className="font-mono text-xs tracking-widest text-foreground/60 uppercase mb-1">
              {exp.period}
            </h4>
            <h3 className="font-bold text-base md:text-lg">{exp.company}</h3>
          </div>

          <div className="mt-2 md:mt-0">
            <h3 className="text-base font-bold text-foreground md:hidden mb-2">
              {exp.role}
            </h3>
            <h3 className="text-lg font-bold text-foreground hidden md:block mb-3">
              {exp.role}
            </h3>
            <p className="body-text text-sm">{exp.description}</p>
          </div>
        </div>
      ))}
    </div>
  </SectionBlock>
);

export default ExperienceSection;
