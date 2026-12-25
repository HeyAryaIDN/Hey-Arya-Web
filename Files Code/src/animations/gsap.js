/**
 * Central GSAP setup. Every animation in the site imports gsap from here so
 * the plugins are registered exactly once. No other animation library is used.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin);

gsap.defaults({
  ease: 'power3.out',
  duration: 0.7,
});

export { gsap, ScrollTrigger, ScrollToPlugin, useGSAP };
