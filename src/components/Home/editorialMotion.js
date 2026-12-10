export function editorialEntrance(reducedMotion, delay = 0, distance = 10) {
  if (reducedMotion) return { initial: false };

  return {
    initial: { opacity: 0, y: distance },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.65, delay, ease: "easeOut" },
  };
}
