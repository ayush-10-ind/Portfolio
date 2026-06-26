import { motion } from 'framer-motion';
import { FiAward, FiExternalLink } from 'react-icons/fi';

const certificationsData = [
  {
    title: 'Python Developer Internship',
    issuer: 'AICTE Code Technologies',
    date: 'July 2025',
    link: 'https://drive.google.com/file/d/1EJdGyd7JQjvnaKD1s6nJcMigGpukWyed/view?usp=drive_link',
  },
  {
    title: 'Infosys Twitter Bootstrap',
    issuer: 'Infosys Springboard',
    date: '2024',
    link: 'https://drive.google.com/file/d/1ri2YF_95AvxadpfpUgSzs5E-fQiqlS45/view?usp=drive_link',
  },
  {
    title: 'Infosys Database Management System',
    issuer: 'Infosys Springboard',
    date: '2024',
    link: 'https://drive.google.com/file/d/18wgagAnFu67JZXRWypOzHBQe8DxnOIHF/view?usp=drive_link',
  },
];

export default function Certifications() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section id="certifications" className="relative py-24 bg-background border-t border-border/20 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-secondary/5 blur-[90px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[250px] h-[250px] rounded-full bg-primary/5 blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-center md:text-left">
          <span className="font-mono text-xs text-secondary tracking-widest uppercase mb-3 block">05 / Verifiable Badges</span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold tracking-tight text-text">
            Certifications
          </h2>
          <div className="w-12 h-[2px] bg-gradient-to-r from-primary to-secondary mt-4 mx-auto md:mx-0 rounded-full" />
        </div>

        {/* Responsive Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="glass hover-glow-card p-6 rounded-2xl flex flex-col justify-between group transition-all duration-300 relative overflow-hidden"
            >
              {/* Top ambient highlight in card */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
              
              <div>
                {/* Icon & Date */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-9 h-9 rounded-xl bg-surface border border-border flex items-center justify-center text-primary group-hover:text-secondary transition-colors shadow-inner">
                    <FiAward className="text-base" />
                  </div>
                  <span className="font-mono text-[9px] text-muted tracking-widest uppercase">
                    {cert.date}
                  </span>
                </div>

                {/* Title & Issuer */}
                <h3 className="text-sm sm:text-base font-heading font-bold text-text mb-2 group-hover:text-primary transition-colors leading-snug">
                  {cert.title}
                </h3>
                <p className="text-xs text-muted mb-6">
                  {cert.issuer}
                </p>
              </div>

              {/* Bottom Credentials Link */}
              <div className="mt-auto">
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted group-hover:text-text hover:underline tracking-wider uppercase transition-colors"
                >
                  View Credentials
                  <FiExternalLink className="text-xs text-primary group-hover:translate-x-[1px] group-hover:-translate-y-[1px] transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
