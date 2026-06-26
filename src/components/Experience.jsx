import { motion } from 'framer-motion';
import { FiBriefcase, FiCompass, FiTerminal, FiChevronRight } from 'react-icons/fi';

const experienceData = [
  {
    type: 'work',
    role: 'Python Developer Intern',
    company: 'AICTE Code Technologies',
    duration: 'June 2025 - July 2025',
    bullets: [
      'Developed modular Python programs using file handling, functions, loops, and Object-Oriented Programming (OOP) concepts.',
      'Solved complex programming challenges, focusing on structural logic and refining debugging capabilities.',
      'Built software applications following production best practices, ensuring readability and modularity.',
      'Applied advanced code optimization techniques, significantly improving script execution speed and resource management.'
    ],
  },
  {
    type: 'academic',
    role: 'Computer Science Engineering Student',
    company: 'NIET Gr. Noida',
    duration: '2024 - Present',
    bullets: [
      'Currently maintaining strong academic standing in B.Tech Computer Science & Engineering.',
      'Focusing core study on data structures, algorithms, object-oriented analysis, and database management systems.',
      'Participating in college technical hackathons, programming workshops, and collaborative coding labs.'
    ],
  }
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 bg-background border-t border-border/20 overflow-hidden">
      
      {/* Background radial glow */}
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-0 right-10 w-[300px] h-[300px] rounded-full bg-secondary/5 blur-[90px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="mb-20 text-center">
          <span className="font-mono text-xs text-primary tracking-widest uppercase mb-3 block">04 / My Journey</span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold tracking-tight text-text">
            Experience &amp; Milestones
          </h2>
          <div className="w-12 h-[2px] bg-gradient-to-r from-primary to-secondary mt-4 mx-auto rounded-full" />
        </div>

        {/* Timeline Layout */}
        <div className="relative before:absolute before:left-4 md:before:left-1/2 before:top-0 before:bottom-0 before:w-[2px] before:bg-border/60">
          
          {experienceData.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div 
                key={idx}
                className={`relative flex flex-col md:flex-row items-stretch gap-8 md:gap-0 mb-12 last:mb-0 ${isEven ? 'md:flex-row-reverse' : ''}`}
              >
                
                {/* 1. Timeline Center Bullet */}
                <div className="absolute left-4 md:left-1/2 -translate-x-[11px] top-1.5 z-10 flex items-center justify-center">
                  <div className="relative flex h-6 w-6 items-center justify-center rounded-full bg-background border-2 border-primary">
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary animate-pulse" />
                  </div>
                </div>

                {/* 2. Experience Card */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className={`w-full md:w-[46%] ml-12 md:ml-0 ${isEven ? 'md:pr-0' : 'md:pl-0'}`}
                >
                  <div className="glass hover:border-primary/20 p-6 rounded-2xl relative overflow-hidden group transition-colors duration-300">
                    
                    {/* Floating Glow Indicator */}
                    <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-primary/5 blur-xl group-hover:bg-primary/10 transition-colors" />

                    {/* Metadata Header */}
                    <span className="font-mono text-[9px] text-secondary tracking-widest uppercase font-semibold block mb-2">
                      {item.duration}
                    </span>

                    <div className="flex items-start gap-3.5 mb-5">
                      <div className="w-10 h-10 rounded-xl bg-surface border border-border/60 flex items-center justify-center text-primary shadow-sm flex-shrink-0">
                        {item.type === 'work' ? <FiBriefcase className="text-base" /> : <FiTerminal className="text-base" />}
                      </div>
                      <div>
                        <h3 className="text-base font-heading font-bold text-text group-hover:text-primary transition-colors">
                          {item.role}
                        </h3>
                        <p className="text-xs text-muted mt-0.5">{item.company}</p>
                      </div>
                    </div>

                    {/* Accomplishments */}
                    <ul className="flex flex-col gap-3">
                      {item.bullets.map((bullet, bulletIdx) => (
                        <li key={bulletIdx} className="flex items-start gap-2.5 text-xs text-muted leading-relaxed">
                          <FiChevronRight className="text-primary mt-0.5 flex-shrink-0 text-sm opacity-70" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                  </div>
                </motion.div>

                {/* Spacing Placeholder for Desktop Grid alignment */}
                <div className="hidden md:block w-[46%]" />

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
