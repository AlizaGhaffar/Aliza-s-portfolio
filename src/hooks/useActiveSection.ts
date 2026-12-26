import { useEffect, useState } from 'react';

const isAtBottom = () =>
  window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;

const userInput = ['wheel', 'touchmove', 'keydown', 'pointerdown'] as const;

// Which home page section is on screen ('' means the hero). It also keeps the address
// bar in step (/#projects, /#about ...) without adding browser history entries.
export function useActiveSection(ids: readonly string[], enabled: boolean) {
  const [active, setActive] = useState('');

  useEffect(() => {
    if (!enabled) {
      setActive('');
      return;
    }

    let frame = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let last: string | null = null;

    const currentHash = () => decodeURIComponent(window.location.hash.slice(1));

    // The last hash the page finished scrolling to, or that the visitor scrolled away
    // from. Until then the address belongs to the link and must not be replaced.
    let settled = '';
    const release = () => {
      settled = currentHash();
    };

    const syncUrl = (id: string) => {
      const hash = currentHash();
      if (hash !== settled) {
        const el = document.getElementById(hash);
        const offset = el ? el.getBoundingClientRect().top - parseFloat(getComputedStyle(el).scrollMarginTop) : 0;
        if (Math.abs(offset) > 24 && !isAtBottom()) return;
        settled = hash;
      }
      if (hash === id) return;
      // Keep deeper links such as /#skills while their section is on screen.
      const target = hash ? document.getElementById(hash) : null;
      if (id && target && document.getElementById(id)?.contains(target)) return;
      // Passing Next's own state back keeps its router out of this. With null it would
      // treat the change as a navigation and drop a link click that is still loading.
      window.history.replaceState(window.history.state, '', id ? `/#${id}` : '/');
      settled = id;
    };

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      if (isAtBottom()) current = ids[ids.length - 1];
      if (current === last) return;

      last = current;
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
      // Once per pause in scrolling, not on every frame.
      clearTimeout(timer);
      timer = setTimeout(() => syncUrl(last ?? ''), 120);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    userInput.forEach((type) => window.addEventListener(type, release, { passive: true }));
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      userInput.forEach((type) => window.removeEventListener(type, release));
      if (frame) cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [ids, enabled]);

  return active;
}
