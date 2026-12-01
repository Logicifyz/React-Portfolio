// Shared framer-motion variants so every section animates in the same language.
// All variants use the state names "hidden" / "visible", which lets parents
// orchestrate children (stagger) without repeating initial/animate props.

const EASE_OUT = [0.22, 1, 0.36, 1];

// Spread onto scroll-triggered elements: animate once, when ~20% is visible.
export const inView = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, amount: 0.2 },
};

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: EASE_OUT } },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: EASE_OUT } },
};

export const slideIn = (direction = "left") => ({
  hidden: { opacity: 0, x: direction === "left" ? -30 : 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE_OUT } },
});

// Vertical line that draws downward (used by the Experience timeline).
export const drawLine = {
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: { duration: 0.8, ease: EASE_OUT } },
};

// Parent that reveals its children one after another.
export const stagger = (staggerChildren = 0.08, delayChildren = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});
