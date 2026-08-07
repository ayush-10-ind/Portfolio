import { Variants } from "framer-motion";

export const transitionPremium = {
  duration: 0.8,
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number], // easeOutExpo
};

export const revealUp: Variants = {
  hidden: { y: 40, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: transitionPremium },
};

export const revealDown: Variants = {
  hidden: { y: -40, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: transitionPremium },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: "easeInOut" } },
};

export const scaleUp: Variants = {
  hidden: { scale: 0.95, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: transitionPremium },
};
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};
