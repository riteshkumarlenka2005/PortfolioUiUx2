/**
 * Custom easing curves for animations
 * Based on the philosophy of "invisible excellence"
 */

// Standard easing - smooth and professional
export const easeSmooth = [0.4, 0, 0.2, 1] as const;

// Ease out - quick start, gentle end
export const easeOut = [0, 0, 0.2, 1] as const;

// Ease in - gentle start, quick end
export const easeIn = [0.4, 0, 1, 1] as const;

// Ease in-out - symmetric acceleration
export const easeInOut = [0.4, 0, 0.6, 1] as const;

// Soft bounce - subtle overshoot
export const easeBounce = [0.34, 1.56, 0.64, 1] as const;

// Anticipation - brief pullback before motion
export const easeAnticipate = [0.68, -0.55, 0.265, 1.55] as const;

// Gentle - very subtle easing
export const easeGentle = [0.25, 0.1, 0.25, 1] as const;

// Spring-like easing for CSS
export const springEasing = 'cubic-bezier(0.34, 1.56, 0.64, 1)';

// Smooth easing for CSS
export const smoothEasing = 'cubic-bezier(0.4, 0, 0.2, 1)';
