export const animationConfig = {
  timings: {
    instant: 100, // ms
    fast: 200,    // ms
    normal: 300,  // ms
    slow: 500,    // ms
    deliberate: 800, // ms
  },
  easings: {
    standard: [0.4, 0, 0.2, 1] as [number, number, number, number],
    decelerate: [0, 0, 0.2, 1] as [number, number, number, number],
    accelerate: [0.4, 0, 1, 1] as [number, number, number, number],
    premium: [0.16, 1, 0.3, 1] as [number, number, number, number], // easeOutExpo
    magnetic: [0.25, 1, 0.5, 1] as [number, number, number, number],
  },
};

export type AnimationConfig = typeof animationConfig;
