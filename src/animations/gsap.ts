import { gsap } from "gsap";

let ScrollTrigger: any;

if (typeof window !== "undefined") {
  // Dynamic import or registration to avoid SSR issues
  const { ScrollTrigger: ST } = require("gsap/ScrollTrigger");
  gsap.registerPlugin(ST);
  ScrollTrigger = ST;
}

export { gsap, ScrollTrigger };
export const gsapEasePremium = "expo.out";
