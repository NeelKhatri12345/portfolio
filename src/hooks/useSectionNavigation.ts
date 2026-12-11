import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router';

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function scrollToSection(id: string) {
  const behavior: ScrollBehavior = prefersReducedMotion() ? 'instant' : 'smooth';
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior });
    return true;
  }
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior, block: 'start' });
  return true;
}

/**
 * Navigates to a homepage section. On the homepage it scrolls smoothly;
 * elsewhere it routes to `/#id` and the layout scrolls once the page renders.
 */
export function useSectionNavigation() {
  const location = useLocation();
  const navigate = useNavigate();

  return useCallback(
    (id: string) => {
      if (location.pathname === '/') {
        scrollToSection(id);
        const url = id === 'top' ? '/' : `/#${id}`;
        window.history.replaceState(window.history.state, '', url);
        if (id !== 'top') {
          const target = document.getElementById(id);
          target?.focus({ preventScroll: true });
        }
      } else {
        navigate(id === 'top' ? '/' : `/#${id}`);
      }
    },
    [location.pathname, navigate],
  );
}
