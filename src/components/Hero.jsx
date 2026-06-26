import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiFileText } from 'react-icons/fi';
import profileImg from '../assets/profile.jpg';

export default function Hero() {
  // Magnetic hover animation configuration
  const buttonTransition = { type: 'spring', stiffness: 400, damping: 15 };

  const scrollToContact = (e) => {
    e.preventDefault();
    const target = document.querySelector('#contact');
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      
      {/* 1. Background Grid and Glows */}
      <div className="absolute inset-0 bg-grid opacity-100 z-0 pointer-events-none" />
      
      {/* Ambient Lighting Spheres */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full ambient-glow-violet opacity-60 z-0 pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] rounded-full ambient-glow-blue opacity-50 z-0 pointer-events-none" />

      {/* Subtle top light bar */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent z-1 pointer-events-none" />

      {/* 2. Main Hero Container */}
      <div className="relative w-full max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Side: Text and Buttons */}
        <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left order-2 md:order-1">
          
          {/* Label / Status */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-surface/50 backdrop-blur-sm mb-6 shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-mono text-xs text-muted tracking-wider">Available for Internships</span>
          </motion.div>

          {/* Name & Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold tracking-tight text-text leading-[1.1] mb-2 select-none"
          >
            Ayush Trivedi
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl sm:text-3xl font-heading font-medium tracking-tight text-gradient-accent mb-6 select-none"
          >
            Software Engineer
          </motion.h2>

          {/* Bio / Objective */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-lg text-base sm:text-lg text-muted font-normal leading-relaxed mb-10 select-none"
          >
            Building thoughtful, high-performance digital products with Java, React and AI. Engineering student focused on clean architecture and smart integrations.
          </motion.p>

          {/* Action Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center md:justify-start gap-4"
          >
            {/* Resume button (Sleek filled) */}
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={buttonTransition}
              href="https://drive.google.com/file/d/15KgGe7jzHerJKjki1_ZnF3erP7soDc5O/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-primary to-secondary text-text font-semibold px-6 py-3.5 rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/35 flex items-center gap-2 tracking-wide text-sm"
            >
              <FiFileText className="text-base" />
              Get Resume
            </motion.a>

            {/* GitHub Link */}
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={buttonTransition}
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="glass hover:bg-surface/90 hover:border-muted/30 text-text px-5 py-3.5 rounded-xl flex items-center justify-center gap-2 text-sm font-medium transition-colors"
            >
              <FiGithub className="text-base text-muted group-hover:text-text" />
              GitHub
            </motion.a>

            {/* LinkedIn Link */}
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={buttonTransition}
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="glass hover:bg-surface/90 hover:border-muted/30 text-text px-5 py-3.5 rounded-xl flex items-center justify-center gap-2 text-sm font-medium transition-colors"
            >
              <FiLinkedin className="text-base text-muted group-hover:text-text" />
              LinkedIn
            </motion.a>

            {/* Contact Button */}
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={buttonTransition}
              href="#contact"
              onClick={scrollToContact}
              className="glass hover:bg-surface/90 hover:border-muted/30 text-text px-5 py-3.5 rounded-xl flex items-center justify-center gap-2 text-sm font-medium transition-colors"
            >
              <FiMail className="text-base text-muted group-hover:text-text" />
              Contact
            </motion.a>
          </motion.div>
        </div>

        {/* Right Side: Circular Frame Profile with Rotating Ring */}
        <div className="md:col-span-5 flex justify-center order-1 md:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-88 md:h-88 flex items-center justify-center"
          >
            
            {/* Outer Rotating Subtle SVG Rings */}
            <svg className="absolute w-[110%] h-[110%] pointer-events-none" viewBox="0 0 100 100">
              {/* Outer Dashed Ring (clockwise slow rotation) */}
              <motion.circle
                cx="50"
                cy="50"
                r="46"
                fill="none"
                stroke="url(#gradient-ring)"
                strokeWidth="0.4"
                strokeDasharray="10 12 4 8"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
                className="origin-center"
              />
              
              {/* Inner Dashed Ring (counter-clockwise slow rotation) */}
              <motion.circle
                cx="50"
                cy="50"
                r="43"
                fill="none"
                stroke="url(#gradient-ring-alt)"
                strokeWidth="0.3"
                strokeDasharray="12 6 6 12"
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
                className="origin-center"
              />

              <defs>
                <linearGradient id="gradient-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.8" />
                </linearGradient>
                <linearGradient id="gradient-ring-alt" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.1" />
                </linearGradient>
              </defs>
            </svg>

            {/* Glowing Backdrop behind Avatar */}
            <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-primary/30 to-secondary/30 blur-[25px] opacity-70 animate-pulse-slow pointer-events-none" />

            {/* Actual Circular Avatar Frame */}
            <div className="relative w-full h-full rounded-full p-[3px] bg-gradient-to-tr from-primary/40 to-secondary/40 shadow-2xl overflow-hidden group">
              <div className="w-full h-full rounded-full bg-background overflow-hidden relative">
                
                {/* Profile Image with Hover Zoom */}
                <img
                  src={profileImg}
                  alt="Ayush Trivedi"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-[0.16, 1, 0.3, 1] group-hover:scale-105"
                  loading="eager"
                />

                {/* Subtle glass overlay on image */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Floating technology labels (Micro decoration) */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-1 -left-1 glass px-2.5 py-1 rounded-lg text-[10px] font-mono text-primary tracking-widest uppercase border-primary/20 select-none shadow-sm shadow-primary/5"
            >
              &lt;/&gt; Code
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
              className="absolute -bottom-1 -right-1 glass px-2.5 py-1 rounded-lg text-[10px] font-mono text-secondary tracking-widest uppercase border-secondary/20 select-none shadow-sm shadow-secondary/5"
            >
              Artificial Intelligence
            </motion.div>
            
          </motion.div>
        </div>

      </div>
      
      {/* Down arrow scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 pointer-events-none opacity-40 hover:opacity-80 transition-opacity">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1"
        >
          <span className="font-mono text-[9px] tracking-widest uppercase text-muted">Scroll</span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-muted to-transparent" />
        </motion.div>
      </div>

    </section>
  );
}
