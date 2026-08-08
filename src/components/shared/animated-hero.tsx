"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, Sparkles } from "lucide-react";

import { Container } from "@/components/shared/container";
import { siteConfig } from "@/config/site";

const roles = [
  "Software Engineer",
  "AI Enthusiast",
  "Full-Stack Developer",
  "Modern Web Builder",
];

const particles = [
  { left: "8%", top: "18%", delay: 0, duration: 6 },
  { left: "18%", top: "72%", delay: 1.2, duration: 7 },
  { left: "32%", top: "28%", delay: 0.6, duration: 5.5 },
  { left: "52%", top: "76%", delay: 1.8, duration: 6.5 },
  { left: "68%", top: "20%", delay: 0.9, duration: 7.5 },
  { left: "82%", top: "62%", delay: 1.5, duration: 6 },
  { left: "92%", top: "34%", delay: 0.3, duration: 5.8 },
];

export function AnimatedHero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const activeRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 45 : 85;
    const pauseDuration = isDeleting ? typingSpeed : 1400;

    const timeout = window.setTimeout(
      () => {
        if (!isDeleting && displayedRole === activeRole) {
          setIsDeleting(true);
          return;
        }

        if (isDeleting && displayedRole === "") {
          setIsDeleting(false);
          setRoleIndex((currentIndex) => (currentIndex + 1) % roles.length);
          return;
        }

        setDisplayedRole((currentText) =>
          isDeleting
            ? activeRole.slice(0, currentText.length - 1)
            : activeRole.slice(0, currentText.length + 1)
        );
      },
      displayedRole === activeRole && !isDeleting ? pauseDuration : typingSpeed
    );

    return () => window.clearTimeout(timeout);
  }, [displayedRole, isDeleting, roleIndex]);

  return (
    <section className="relative flex min-h-screen w-full items-center overflow-hidden bg-background px-0 py-24 text-foreground">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(139,92,246,0.28),transparent_34%),radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.22),transparent_30%),linear-gradient(135deg,rgba(3,3,3,1),rgba(15,15,17,0.96))]" />
      <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10 bg-primary/5 blur-3xl" />

      <motion.div
        aria-hidden="true"
        className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
        animate={{ y: [0, 36, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute -right-20 bottom-24 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl"
        animate={{ y: [0, -42, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {particles.map((particle) => (
        <motion.span
          key={`${particle.left}-${particle.top}`}
          aria-hidden="true"
          className="absolute h-1.5 w-1.5 rounded-full bg-primary/70 shadow-[0_0_18px_rgba(139,92,246,0.75)]"
          style={{ left: particle.left, top: particle.top }}
          animate={{ opacity: [0.2, 1, 0.2], y: [0, -24, 0] }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <Container className="relative z-10 max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/5 px-4 py-2 text-xs font-medium text-primary shadow-glow backdrop-blur-xl"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Portfolio system online
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
          className="mt-8 rounded-4xl border border-white/10 bg-white/[0.04] px-6 py-10 shadow-premium backdrop-blur-2xl sm:px-10 md:py-14"
        >
          <p className="text-sm font-medium uppercase tracking-[0.35em] text-muted-foreground">
            Hello, I am
          </p>

          <h1 className="mt-4 bg-gradient-to-r from-white via-primary to-blue-300 bg-clip-text font-display text-5xl font-bold tracking-tight text-transparent sm:text-6xl md:text-7xl">
            {siteConfig.name}
          </h1>

          <div className="mx-auto mt-5 flex min-h-10 items-center justify-center text-lg font-semibold text-primary sm:text-2xl">
            <span>{displayedRole}</span>
            <span className="ml-1 h-7 w-[2px] animate-pulse bg-primary" />
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-balance text-sm leading-7 text-muted-foreground sm:text-base">
            {siteConfig.description}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow-bright transition duration-300 hover:-translate-y-0.5 hover:bg-primary/90 sm:w-auto"
            >
              <Github className="h-4 w-4 transition group-hover:rotate-6" />
              View GitHub
            </a>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/10 sm:w-auto"
            >
              <Linkedin className="h-4 w-4" />
              Connect on LinkedIn
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-muted-foreground transition duration-300 hover:-translate-y-0.5 hover:text-foreground sm:w-auto"
            >
              <Mail className="h-4 w-4" />
              Email me
            </a>
          </div>
        </motion.div>

        <motion.a
          href="#projects"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mx-auto mt-10 inline-flex flex-col items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground transition hover:text-primary"
        >
          Scroll
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-10 w-6 items-start justify-center rounded-full border border-white/15 p-1"
          >
            <ArrowDown className="h-4 w-4" />
          </motion.span>
        </motion.a>
      </Container>
    </section>
  );
}
