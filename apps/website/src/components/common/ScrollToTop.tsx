import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Universal scroll-to-top helper that resets scroll position on
 * window, documentElement, body, and all scrollable layout containers.
 */
export const scrollToPageTop = (smooth = false) => {
  try {
    const behavior = smooth ? 'smooth' : 'instant';
    window.scrollTo({ top: 0, left: 0, behavior });
    if (document.documentElement) {
      document.documentElement.scrollTop = 0;
    }
    if (document.body) {
      document.body.scrollTop = 0;
    }
    // Also reset scroll on scrollable layout containers (main, #root, etc.)
    const scrollables = document.querySelectorAll(
      'main, #root, [data-scrollable="true"], .overflow-y-auto, .overflow-auto'
    );
    scrollables.forEach(el => {
      el.scrollTop = 0;
    });
  } catch {
    window.scrollTo(0, 0);
  }
};

export const ScrollToTop = () => {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
          scrollToPageTop(false);
        }
      }, 50);
      return () => clearTimeout(timer);
    } else {
      // Immediate reset
      scrollToPageTop(false);
      // Scheduled resets to guarantee top view after React finishes rendering and layout shifts
      const t1 = setTimeout(() => scrollToPageTop(false), 20);
      const t2 = setTimeout(() => scrollToPageTop(false), 80);
      const t3 = setTimeout(() => scrollToPageTop(false), 160);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }
  }, [pathname, search, hash]);

  // Global listener for tab button clicks anywhere in the app
  useEffect(() => {
    const handleTabClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('button, [role="tab"], a');
      if (!target) return;

      // Check if button is part of a tab bar or has tab characteristics
      const isTab = 
        target.getAttribute('role') === 'tab' ||
        target.hasAttribute('data-tab') ||
        target.closest('[role="tablist"]') ||
        target.classList.contains('tab-btn') ||
        target.closest('.tab-nav') ||
        // Tab buttons in admin CMS or sub-pages with horizontal border/nav
        (target.tagName === 'BUTTON' && (
          target.closest('nav') ||
          target.closest('.border-b') ||
          target.closest('.no-scrollbar') ||
          target.closest('.overflow-x-auto')
        ));

      if (isTab) {
        // Delay slightly so tab state update commits and renders before scrolling
        setTimeout(() => {
          scrollToPageTop(false);
        }, 10);
      }
    };

    document.addEventListener('click', handleTabClick, { passive: true });
    return () => {
      document.removeEventListener('click', handleTabClick);
    };
  }, []);

  return null;
};
