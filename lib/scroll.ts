/**
 * Easing function for smooth scroll (ease-in-out cubic)
 */
const easeInOutCubic = (t: number): number => {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

/**
 * Smoothly scrolls to a DOM element by ID over a defined duration (in ms).
 */
export function scrollToElement(elementId: string, duration = 600) {
  const element = document.getElementById(elementId);
  if (!element) return;

  const start = window.scrollY;
  // Account for element's position relative to current viewport scroll
  const target = start + element.getBoundingClientRect().top;
  const distance = target - start;
  let startTime: number | null = null;

  function animation(currentTime: number) {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);
    const ease = easeInOutCubic(progress);

    window.scrollTo(0, start + distance * ease);

    if (timeElapsed < duration) {
      requestAnimationFrame(animation);
    }
  }

  requestAnimationFrame(animation);
}
