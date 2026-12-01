export const animation = {
  enabled: true,
  duration: { fast: 0.18, base: 0.42, slow: 0.8, loader: 0.95 },
  delay: { short: 0.08, base: 0.16 },
  stagger: 0.09,
  ease: [0.22, 1, 0.36, 1] as const,
  spring: { type: 'spring' as const, stiffness: 260, damping: 24, mass: 0.7 },
  hoverScale: 1.025,
  pageTransition: 0.32,
} as const;

export const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: animation.duration.slow, ease: animation.ease } },
};
