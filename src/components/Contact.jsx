import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiCopy, FiCheck, FiGithub, FiLinkedin, FiFileText, FiArrowUp } from 'react-icons/fi';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const emailAddress = 'ayushtrivediayushtrivedi2@gmail.com';

  const handleCopy = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <section id="contact" className="relative pt-24 pb-12 bg-background border-t border-border/20 overflow-hidden">
      
      {/* Background ambient flares */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10 flex flex-col items-center">
        
        {/* Section Title */}
        <span className="font-mono text-xs text-primary tracking-widest uppercase mb-3 block text-center">06 / Connect</span>
        <h2 className="text-3xl sm:text-4xl font-heading font-bold tracking-tight text-text text-center mb-4 select-none">
          Let's Build Something Together
        </h2>
        <p className="text-sm text-muted text-center max-w-md mb-12 select-none">
          I am currently seeking software engineering internships and collaborative projects. Feel free to reach out!
        </p>

        {/* Dynamic Click-to-Copy Email Card */}
        <motion.div
          whileHover={{ y: -2 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          className="glass p-6 sm:p-8 rounded-2xl w-full max-w-xl border-border/60 hover:border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-6 mb-16 relative overflow-hidden"
        >
          {/* Ambient card highlight */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 pointer-events-none" />

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-surface border border-border flex items-center justify-center text-primary shadow-inner">
              <FiMail className="text-lg animate-pulse-slow" />
            </div>
            <div className="text-center sm:text-left">
              <span className="font-mono text-[9px] text-muted tracking-wider uppercase font-semibold block mb-0.5">Direct Inquiry</span>
              <span className="text-sm sm:text-base font-semibold text-text select-all">{emailAddress}</span>
            </div>
          </div>

          {/* Copy Button */}
          <button
            onClick={handleCopy}
            className={`w-full sm:w-auto px-5 py-3 rounded-xl font-mono text-xs tracking-widest uppercase font-bold border flex items-center justify-center gap-2.5 transition-all active:scale-[0.98] ${
              copied 
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                : 'glass hover:bg-surface/90 hover:border-primary/30 text-text'
            }`}
          >
            {copied ? (
              <>
                <FiCheck className="text-sm text-emerald-400" />
                Copied!
              </>
            ) : (
              <>
                <FiCopy className="text-sm text-muted" />
                Copy Email
              </>
            )}
          </button>
        </motion.div>

        {/* Social Networks Links */}
        <div className="flex items-center justify-center gap-6 mb-20">
          
          {/* GitHub */}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-xl glass hover:bg-surface/90 hover:border-primary/30 flex items-center justify-center text-muted hover:text-text text-lg transition-all hover:-translate-y-[2px]"
            title="GitHub Profile"
          >
            <FiGithub />
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-xl glass hover:bg-surface/90 hover:border-primary/30 flex items-center justify-center text-muted hover:text-text text-lg transition-all hover:-translate-y-[2px]"
            title="LinkedIn Profile"
          >
            <FiLinkedin />
          </a>

          {/* Resume */}
          <a
            href="https://drive.google.com/file/d/15KgGe7jzHerJKjki1_ZnF3erP7soDc5O/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-xl glass hover:bg-surface/90 hover:border-primary/30 flex items-center justify-center text-muted hover:text-text text-lg transition-all hover:-translate-y-[2px]"
            title="Resume Document"
          >
            <FiFileText />
          </a>

        </div>

        {/* Horizontal separator */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-border/40 to-transparent mb-8" />

        {/* Footer info & Attributions */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-muted">
          <p className="select-none">
            &copy; {new Date().getFullYear()} Ayush Trivedi. All rights reserved.
          </p>
          
          {/* Technical credit line */}
          <p className="font-mono text-[10px] tracking-wide select-none">
            Built with <span className="text-primary font-bold">React</span>, <span className="text-secondary font-bold">Tailwind</span> &amp; <span className="text-primary font-bold">Framer Motion</span>.
          </p>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-surface/30 hover:border-primary/30 text-muted hover:text-text transition-colors select-none font-mono text-[9px] tracking-widest uppercase"
          >
            Back to Top
            <FiArrowUp className="text-xs text-primary animate-bounce" />
          </button>
        </div>

      </div>
    </section>
  );
}
