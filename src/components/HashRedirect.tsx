"use client";

import { useEffect } from 'react';

// The old single-page site used anchors like /#projects. The part after # never
// reaches the server, so old links are forwarded here, in the browser.
const routes: Record<string, string> = {
  projects: '/projects',
  about: '/about',
  education: '/about#education',
  skills: '/about#skills',
  certificates: '/about#certificates',
  approach: '/about#approach',
  interests: '/about#approach',
  contact: '/contact',
};

export default function HashRedirect() {
  useEffect(() => {
    const key = window.location.hash.replace('#', '').toLowerCase();
    const target = routes[key];
    if (target) window.location.replace(target);
  }, []);

  return null;
}
