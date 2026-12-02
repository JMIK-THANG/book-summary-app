const entranceEase = [0.22, 1, 0.36, 1];

export const editorialCardMotion = {
  rest: { y: 0 },
  hover: { y: -5, transition: { duration: 0.22, ease: "easeOut" } },
};

export const editorialArrowMotion = {
  rest: { x: 0 },
  hover: { x: 4, transition: { duration: 0.22, ease: "easeOut" } },
};

export function editorialEntrance(index, reducedMotion) {
  return {
    initial: reducedMotion ? false : { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: reducedMotion
      ? { duration: 0 }
      : { duration: 0.46, delay: index * 0.065, ease: entranceEase },
    whileHover: reducedMotion ? undefined : "hover",
  };
}
