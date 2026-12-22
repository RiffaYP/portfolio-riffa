/**
 * Scroll smoothly to a section selector with an optional fixed-navbar offset.
 */
export function scrollToSection(href, offset = 88) {
  const element = document.querySelector(href);
  if (!element) return;

  const bodyRect = document.body.getBoundingClientRect().top;
  const elementRect = element.getBoundingClientRect().top;
  const offsetPosition = Math.max(0, elementRect - bodyRect - offset);

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth',
  });
}
