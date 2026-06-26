import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Background shading on scroll
      setIsScrolled(window.scrollY > 20);

      // Scroll spy logic
      const scrollPosition = window.scrollY + 120;
      const sections = navLinks.map(link => document.querySelector(link.href));
      
      let currentSection = '';
      for (const section of sections) {
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;
          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSection = section.id;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once initially
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'glass-navbar py-3 shadow-lg' : 'bg-transparent py-5'}`}>
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          
          {/* Brand Logo */}
          <a 
            href="#hero" 
            onClick={(e) => scrollToSection(e, '#hero')}
            className="flex items-center gap-2 group"
          >
            <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-heading font-bold text-text text-sm shadow-md shadow-primary/10 transition-transform group-hover:scale-105">
              AT
            </span>
            <span className="font-heading font-semibold tracking-tight text-text group-hover:text-primary transition-colors">
              Ayush Trivedi
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors rounded-lg ${isActive ? 'text-text' : 'text-muted hover:text-text'}`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span 
                      layoutId="activeNav"
                      className="absolute bottom-0 left-4 right-4 h-[2px] bg-gradient-to-r from-primary to-secondary rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* CTA / Resume Button (Desktop) */}
          <div className="hidden md:flex items-center">
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              className="glass px-4 py-2 rounded-xl text-xs font-mono tracking-widest text-text hover:border-primary/50 transition-all hover:-translate-y-[1px] active:translate-y-0 flex items-center gap-1.5"
            >
              HIRE ME <FiArrowUpRight className="text-primary text-sm" />
            </a>
          </div>

          {/* Hamburger Menu Icon (Mobile) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-muted hover:text-text hover:bg-surface/50 rounded-lg border border-border transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
          </button>

        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[72px] bottom-0 z-30 bg-background/95 backdrop-blur-xl md:hidden flex flex-col px-6 py-8 border-t border-border/40 justify-between"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <motion.a
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={link.name}
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className={`flex items-center justify-between p-4 rounded-xl border transition-all ${isActive ? 'bg-surface/60 border-primary/30 text-text font-semibold' : 'bg-surface/20 border-border/30 text-muted hover:text-text'}`}
                  >
                    <span className="text-base tracking-wide">{link.name}</span>
                    <FiArrowUpRight className={isActive ? 'text-primary' : 'text-muted/30'} />
                  </motion.a>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col gap-4 mb-8"
            >
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                className="w-full bg-gradient-to-r from-primary to-secondary py-3.5 rounded-xl text-center text-sm font-semibold text-text shadow-lg shadow-primary/10 hover:shadow-primary/20 active:scale-[0.99] transition-all"
              >
                Get in Touch
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
