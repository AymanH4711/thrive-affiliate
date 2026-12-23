// src/components/layout/ScrollManager.tsx
//
// React Router keeps the old scroll position when you follow a link, so a
// reader who clicked a link near the bottom of a page landed at the bottom of
// the next one. Start new pages at the top, honour #anchors, and leave
// Back/Forward to the browser's own scroll restoration.
import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

export function ScrollManager() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) target.scrollIntoView();
      return;
    }
    if (navigationType !== 'POP') window.scrollTo(0, 0);
  }, [pathname, hash, navigationType]);

  return null;
}
