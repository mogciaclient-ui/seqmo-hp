'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

function scrollToSection(hash, behavior) {
  let id;
  try { id = decodeURIComponent(hash.slice(1)); } catch { return false; }
  const target = document.getElementById(id);
  if (!target) return false;
  target.scrollIntoView({ behavior, block: 'start' });
  return true;
}

export function CleanSectionUrl() {
  const pathname = usePathname();
  useEffect(() => {
    const clearHash = () => {
      if (window.location.hash && scrollToSection(window.location.hash, 'instant')) {
        window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
      }
    };
    const frame = requestAnimationFrame(clearHash);
    window.addEventListener('hashchange', clearHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', clearHash);
    };
  }, [pathname]);
  return null;
}

export default function SectionLink({ href, onClick, ...props }) {
  return <Link href={href} {...props} onClick={event => {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || url.search !== window.location.search || !url.hash) return;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    if (scrollToSection(url.hash, behavior)) {
      event.preventDefault();
      if (window.location.hash) window.history.replaceState(window.history.state, '', url.pathname + url.search);
    }
  }} />;
}
