export function scrollToSection(sectionId: string): void {
  const id = sectionId.replace(/^#/, '');
  const target = document.getElementById(id);
  if (!target) return;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const header = document.querySelector('header');
  const headerHeight = header ? header.getBoundingClientRect().height : 64;
  const topOffset = Math.max(headerHeight + 12, 76);

  const elementTop = target.getBoundingClientRect().top + window.scrollY;
  const scrollTarget = Math.max(0, elementTop - topOffset);

  window.scrollTo({
    top: scrollTarget,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });

  if (window.location.hash !== `#${id}`) {
    window.history.replaceState(null, '', `#${id}`);
  }
}
