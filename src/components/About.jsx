import { motion } from 'framer-motion';
import { FiBookOpen, FiActivity, FiAward, FiCompass } from 'react-icons/fi';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="about" className="relative py-24 bg-background overflow-hidden border-t border-border/20">
      
      {/* Light glow effects */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[300px] h-[300px] rounded-full bg-secondary/5 blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-center md:text-left">
          <span className="font-mono text-xs text-primary tracking-widest uppercase mb-3 block">01 / About Me</span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold tracking-tight text-text">
            Architecting Solutions
          </h2>
          <div className="w-12 h-[2px] bg-gradient-to-r from-primary to-secondary mt-4 mx-auto md:mx-0 rounded-full" />
        </div>

        {/* Content Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start"
        >
          
          {/* Left Column: Bio / Story */}
          <div className="md:col-span-7 flex flex-col gap-6 text-muted leading-relaxed">
            <motion.p variants={itemVariants} className="text-lg text-text font-medium leading-relaxed">
              I am a Computer Science and Engineering student driven by a passion for solving complex programming challenges and building intelligent systems.
            </motion.p>
            
            <motion.p variants={itemVariants}>
              My journey in software engineering revolves around writing robust code, exploring advanced machine learning models, and designing modern, responsive user interfaces. Currently pursuing my Bachelor of Technology, I focus on applying data structures and algorithms in real-world scenarios to write optimized code.
            </motion.p>

            <motion.p variants={itemVariants}>
              I believe in continuous learning, whether it's diving into Explainable AI (XAI) algorithms to make machine learning models more transparent, writing object-oriented programs in Java, or developing fluid frontend applications using React and Tailwind CSS.
            </motion.p>

            {/* Core Pillars / Mindset */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              
              <div className="flex gap-4 p-4 rounded-xl border border-border/40 bg-surface/30 backdrop-blur-sm">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                  <FiBookOpen className="text-lg" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-text mb-1">Algorithmic Problem Solving</h4>
                  <p className="text-xs text-muted leading-normal">Regularly practicing DSA challenges to maintain strong problem-solving skills.</p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-xl border border-border/40 bg-surface/30 backdrop-blur-sm">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary border border-secondary/20">
                  <FiCompass className="text-lg" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-text mb-1">Explainable AI Focus</h4>
                  <p className="text-xs text-muted leading-normal">Deepening model interpretability to bridge the gap between machine decisions and humans.</p>
                </div>
              </div>

            </motion.div>
          </div>

          {/* Right Column: Education & Extras */}
          <div className="md:col-span-5 flex flex-col gap-8">
            
            {/* Education Box */}
            <motion.div 
              variants={itemVariants} 
              className="glass p-6 rounded-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-primary/5 blur-2xl pointer-events-none" />
              
              <h3 className="text-base font-heading font-semibold text-text mb-6 flex items-center gap-2">
                <FiAward className="text-primary text-lg" />
                Education
              </h3>
              
              <div className="flex flex-col gap-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-border/60">
                
                {/* B.Tech */}
                <div className="flex gap-4 relative">
                  <div className="w-6 h-6 rounded-full bg-background border-2 border-primary flex items-center justify-center z-10 flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-primary tracking-wider uppercase font-semibold">Expected 2028</span>
                    <h4 className="text-sm font-semibold text-text mt-0.5">B.Tech in Computer Science & Engineering</h4>
                    <p className="text-xs text-muted mt-1">Noida Institute of Engineering and Technology (NIET)</p>
                    <p className="text-xs text-muted/60 mt-0.5">Greater Noida</p>
                  </div>
                </div>

                {/* 12th Grade */}
                <div className="flex gap-4 relative">
                  <div className="w-6 h-6 rounded-full bg-background border-2 border-border flex items-center justify-center z-10 flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-muted" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-muted tracking-wider uppercase font-semibold">2021 - 2022</span>
                    <h4 className="text-sm font-semibold text-text mt-0.5">12th Grade (Intermediate)</h4>
                    <p className="text-xs text-muted mt-1">Kendriya Vidyalaya</p>
                    <p className="text-xs text-muted/60 mt-0.5">Raebareli</p>
                  </div>
                </div>

              </div>
            </motion.div>

            {/* Beyond Coding / Extracurriculars */}
            <motion.div 
              variants={itemVariants} 
              className="glass p-6 rounded-2xl"
            >
              <h3 className="text-base font-heading font-semibold text-text mb-5 flex items-center gap-2">
                <FiActivity className="text-secondary text-lg" />
                Beyond the Screen
              </h3>
              <p className="text-sm text-muted mb-4 leading-relaxed">
                When I am not debugging or researching machine learning algorithms, you can find me:
              </p>
              <ul className="flex flex-col gap-2.5">
                <li className="flex items-start gap-2.5 text-xs text-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                  <span>Actively playing <strong>football</strong>, fostering a strong sense of teamwork, tactical discipline, and leadership.</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 flex-shrink-0" />
                  <span>Solving data structures problems on online platforms to sharpen logical efficiency.</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                  <span>Participating in college technical workshops and self-driven open source contributions.</span>
                </li>
              </ul>
            </motion.div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}
