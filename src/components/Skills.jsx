import { motion } from 'framer-motion';
import { SiPython, SiJavascript, SiReact, SiHtml5, SiGit, SiGithub } from 'react-icons/si';
import { FaJava, FaCss3Alt } from 'react-icons/fa';
import { FiCode, FiLayers, FiDatabase, FiCpu } from 'react-icons/fi';

const skillsData = [
  {
    category: 'Languages',
    icon: <FiCode className="text-xl text-primary" />,
    borderColor: 'group-hover:border-primary/50',
    skills: [
      { name: 'Java', icon: <FaJava className="text-amber-500" />, desc: 'OOP, Game Dev, Logic' },
      { name: 'Python', icon: <SiPython className="text-sky-500" />, desc: 'AI, Scripting, Automation' },
      { name: 'Javascript', icon: <SiJavascript className="text-yellow-500" />, desc: 'Interactive logic' },
    ],
  },
  {
    category: 'Frontend Development',
    icon: <FiLayers className="text-xl text-secondary" />,
    borderColor: 'group-hover:border-secondary/50',
    skills: [
      { name: 'React.js', icon: <SiReact className="text-sky-400" />, desc: 'SPA, Hooks, State' },
      { name: 'HTML5', icon: <SiHtml5 className="text-orange-500" />, desc: 'Semantic layout' },
      { name: 'CSS3', icon: <FaCss3Alt className="text-blue-500" />, desc: 'Flexbox, Grid, Styles' },
    ],
  },
  {
    category: 'Database Management',
    icon: <FiDatabase className="text-xl text-primary" />,
    borderColor: 'group-hover:border-primary/50',
    skills: [
      { name: 'Oracle SQL', icon: <FiDatabase className="text-red-500" />, desc: 'RDBMS, Queries, Joins' },
    ],
  },
  {
    category: 'Developer Tools',
    icon: <FiCpu className="text-xl text-secondary" />,
    borderColor: 'group-hover:border-secondary/50',
    skills: [
      { name: 'VS Code', icon: <FiCode className="text-sky-600" />, desc: 'Primary IDE, Extensions' },
      { name: 'Git', icon: <SiGit className="text-orange-600" />, desc: 'Version control' },
      { name: 'GitHub', icon: <SiGithub className="text-text" />, desc: 'Collaboration, Hosting' },
    ],
  },
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section id="skills" className="relative py-24 bg-background border-t border-border/20 overflow-hidden">
      
      {/* Background flare glows */}
      <div className="absolute top-1/4 left-0 w-[450px] h-[450px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[450px] h-[450px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-center">
          <span className="font-mono text-xs text-secondary tracking-widest uppercase mb-3 block">02 / Technical Arsenal</span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold tracking-tight text-text">
            Skills &amp; Capabilities
          </h2>
          <p className="text-sm text-muted mt-3 max-w-md mx-auto">
            A curated stack of programming languages, frameworks, databases, and development tools I work with.
          </p>
          <div className="w-12 h-[2px] bg-gradient-to-r from-primary to-secondary mt-4 mx-auto rounded-full" />
        </div>

        {/* Categories Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {skillsData.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              variants={cardVariants}
              className="glass hover-glow-card p-6 rounded-2xl flex flex-col justify-between group transition-all duration-300"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-surface border border-border flex items-center justify-center shadow-inner group-hover:border-primary/30 transition-colors">
                    {category.icon}
                  </div>
                  <h3 className="font-heading font-semibold text-text text-base tracking-wide select-none">
                    {category.category}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="flex flex-col gap-4">
                  {category.skills.map((skill, sIdx) => (
                    <div 
                      key={sIdx}
                      className="flex items-center justify-between p-3 rounded-xl border border-border/20 bg-surface/20 hover:bg-surface/40 transition-colors"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="text-xl transition-transform duration-300 group-hover:scale-110">
                          {skill.icon}
                        </span>
                        <div>
                          <h4 className="text-xs font-semibold text-text tracking-wide">{skill.name}</h4>
                          <p className="text-[10px] text-muted font-mono mt-0.5">{skill.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Decorative bottom line */}
              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-border/20 to-transparent mt-6" />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
