import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiYoutube } from 'react-icons/fi';
import explainableAiImg from '../assets/explainable_ai.png';
import flappyBirdImg from '../assets/flappy_bird.png';
import portfolioImg from '../assets/portfolio.png';

const projectsData = [
  {
    title: 'Explainable AI Research Project',
    desc: 'Researched Explainable AI (XAI) techniques to improve transparency and interpretability of complex machine learning models. Analyzed advanced methods (like SHAP, LIME) to understand model predictions and explain decision-making processes.',
    tech: ['Python', 'Machine Learning', 'XAI', 'Scikit-Learn', 'SHAP'],
    image: explainableAiImg,
    github: 'https://github.com',
    youtube: 'https://youtube.com',
    live: null,
  },
  {
    title: 'Flappy Bird Game',
    desc: 'Developed a fully functional, Java-based Flappy Bird game. Implemented collision detection algorithms, dynamic obstacle generation, real-time score tracking, and strict object-oriented programming principles to manage game logic, sprites, and physics.',
    tech: ['Java', 'AWT / Swing', 'OOP', 'Game Physics'],
    image: flappyBirdImg,
    github: 'https://github.com',
    youtube: null,
    live: null,
  },
  {
    title: 'Personal Portfolio Website',
    desc: 'Designed and deployed a highly polished, responsive portfolio website featuring a dark mode aesthetic, glassmorphism UI cards, and smooth animations. Showcases projects, skills, and professional experience in an interactive interface.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Lenis'],
    image: portfolioImg,
    github: 'https://github.com',
    youtube: null,
    live: '#',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 bg-background border-t border-border/20 overflow-hidden">
      
      {/* Background glow flares */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[350px] h-[350px] rounded-full bg-secondary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="mb-20 text-center md:text-left">
          <span className="font-mono text-xs text-primary tracking-widest uppercase mb-3 block">03 / Selected Creations</span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold tracking-tight text-text">
            Featured Projects
          </h2>
          <p className="text-sm text-muted mt-3 max-w-md">
            A selection of research projects, games, and web applications representing my engineering skills.
          </p>
          <div className="w-12 h-[2px] bg-gradient-to-r from-primary to-secondary mt-4 mx-auto md:mx-0 rounded-full" />
        </div>

        {/* Projects Alternating Layout */}
        <div className="flex flex-col gap-24 md:gap-32">
          {projectsData.map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                
                {/* Image Section (Desktop Alternating) */}
                <div className={`lg:col-span-7 ${isEven ? 'lg:order-1' : 'lg:order-2'} group`}>
                  <div className="relative rounded-2xl p-[1px] bg-gradient-to-tr from-border/50 to-border/10 overflow-hidden shadow-2xl shadow-black/40">
                    
                    {/* Inner container */}
                    <div className="relative rounded-2xl bg-surface overflow-hidden aspect-[16/10]">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-center transition-transform duration-700 ease-[0.16, 1, 0.3, 1] group-hover:scale-[1.025]"
                        loading="lazy"
                      />
                      
                      {/* Gradient overlay for premium glow depth */}
                      <div className="absolute inset-0 bg-gradient-to-t from-background/45 via-transparent to-transparent opacity-60 pointer-events-none" />
                      
                      {/* Ambient hover border highlight */}
                      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-primary/20 transition-colors duration-500 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Text Content Section */}
                <div className={`lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'} flex flex-col`}>
                  
                  {/* Category Label */}
                  <span className="font-mono text-[10px] text-secondary tracking-widest uppercase mb-2 font-semibold select-none">
                    Project {idx + 1}
                  </span>

                  {/* Project Title */}
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-text mb-4 hover:text-primary transition-colors select-none">
                    {project.title}
                  </h3>

                  {/* Description Box */}
                  <div className="glass p-5 rounded-2xl mb-6 relative border-border/40 hover:border-primary/10 transition-colors duration-300">
                    <p className="text-xs sm:text-sm text-muted leading-relaxed select-none">
                      {project.desc}
                    </p>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((techItem, techIdx) => (
                      <span
                        key={techIdx}
                        className="px-2.5 py-1 rounded-md text-[10px] font-mono text-muted border border-border bg-surface/30 select-none"
                      >
                        {techItem}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-4">
                    {/* GitHub Button */}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass hover:bg-surface/90 hover:border-primary/30 text-text px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all hover:-translate-y-[1px] active:translate-y-0 shadow-sm"
                    >
                      <FiGithub className="text-sm" />
                      Code
                    </a>

                    {/* YouTube Button (Conditional) */}
                    {project.youtube && (
                      <a
                        href={project.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass hover:bg-surface/90 hover:border-primary/30 text-text px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all hover:-translate-y-[1px] active:translate-y-0 shadow-sm"
                      >
                        <FiYoutube className="text-sm text-red-500" />
                        Demo Video
                      </a>
                    )}

                    {/* Live Demo Button (Conditional) */}
                    {project.live && (
                      <a
                        href={project.live}
                        className="bg-gradient-to-r from-primary to-secondary text-text px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all hover:-translate-y-[1px] active:translate-y-0 shadow-md shadow-primary/15 hover:shadow-primary/25"
                      >
                        <FiExternalLink className="text-sm" />
                        Live Demo
                      </a>
                    )}
                  </div>

                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
