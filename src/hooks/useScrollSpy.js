import { useEffect, useState } from 'react';

export function useScrollSpy(sectionIds) {
  const [activeSection, setActiveSection] = useState(() => sectionIds[0] || '');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (!sectionIds.length) return undefined;

    let frameId = 0;

    const updateScrollState = () => {
      frameId = 0;

      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollY / maxScroll) * 100)) : 0;
      setScrollProgress(progress);

      const isAtBottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24;
      if (isAtBottom) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      let current = sectionIds[0];
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top + scrollY <= scrollY + 140) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const scheduleUpdate = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(updateScrollState);
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    let resizeObserver;
    if (typeof ResizeObserver !== 'undefined' && document.body) {
      resizeObserver = new ResizeObserver(() => scheduleUpdate());
      resizeObserver.observe(document.body);
    }

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [sectionIds]);

  return { activeSection, scrollProgress };
}
