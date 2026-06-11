import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

/**
 * Single GSAP entrypoint for the app. Registering here (once) keeps plugin
 * registration out of components and guarantees it runs before any animation.
 *
 * - ScrollTrigger: scroll-driven reveals, parallax, and the process route line.
 * - useGSAP: React-aware scoping + automatic cleanup (revert on unmount).
 */
gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * Shared easing language for the whole page. Matches the cubic-bezier
 * (0.16, 1, 0.3, 1) the Taste pass used in Framer Motion, so the motion
 * "voice" is unchanged — just driven by GSAP now. Expo-out: fast commit,
 * long graceful settle. Premium, never bouncy.
 */
export const EASE = 'power4.out'
export const EASE_SOFT = 'power3.out'

/** Honors the user's OS-level reduced-motion setting (read once at module load). */
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export { gsap, ScrollTrigger, useGSAP }
