export const HERO_EASE = [0.2, 0.7, 0.2, 1] as const;
export const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
} as const;

export const SECTION_REVEAL_TRANSITION = {
  duration: 0.8,
  ease: REVEAL_EASE,
} as const;
