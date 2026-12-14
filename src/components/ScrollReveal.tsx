import React, { useRef, useState, useEffect } from 'react';

type ValidElement = 'div' | 'section' | 'article' | 'li' | 'header' | 'footer' | 'span' | 'aside' | 'ul';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  staggerIndex?: number;
  as?: ValidElement;
  id?: string;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delayMs = 0,
  direction = 'up',
  staggerIndex = 0,
  as: Component = 'div',
  id,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    // Detect mobile viewport (< 768px)
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });

    // Check reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const handleMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleMotionChange);

    if (mediaQuery.matches) {
      setIsVisible(true);
      return () => {
        window.removeEventListener('resize', checkMobile);
        mediaQuery.removeEventListener('change', handleMotionChange);
      };
    }

    const totalDelay = delayMs + staggerIndex * (window.innerWidth < 768 ? 60 : 90);

    let timerId: ReturnType<typeof setTimeout> | undefined;
    let rafId: number | undefined;
    let hasTriggered = false;

    const reveal = () => {
      if (hasTriggered) return;
      hasTriggered = true;
      if (totalDelay > 0) {
        timerId = setTimeout(() => {
          setIsVisible(true);
        }, totalDelay);
      } else {
        rafId = window.requestAnimationFrame(() => setIsVisible(true));
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight - 40) {
          reveal();
          observer.disconnect();
        }
      },
      {
        threshold: 0.02,
        rootMargin: '0px 0px -48px 0px',
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (timerId) clearTimeout(timerId);
      if (rafId !== undefined) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', checkMobile);
      mediaQuery.removeEventListener('change', handleMotionChange);
      observer.disconnect();
    };
  }, [delayMs, staggerIndex]);

  // If reduced motion is requested, render without transitions
  if (reducedMotion) {
    return React.createElement(
      Component,
      { id, className },
      children
    );
  }

  const durationClass = isMobile
    ? 'duration-[500ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
    : 'duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)]';

  const getTransformClasses = () => {
    if (isVisible) {
      return 'opacity-100 translate-y-0 translate-x-0 scale-100';
    }
    switch (direction) {
      case 'up':
        return isMobile ? 'opacity-0 translate-y-4' : 'opacity-0 translate-y-6';
      case 'down':
        return isMobile ? 'opacity-0 -translate-y-4' : 'opacity-0 -translate-y-6';
      case 'left':
        return isMobile ? 'opacity-0 translate-x-4' : 'opacity-0 translate-x-6';
      case 'right':
        return isMobile ? 'opacity-0 -translate-x-4' : 'opacity-0 -translate-x-6';
      case 'none':
      default:
        return 'opacity-0 scale-95';
    }
  };

  return React.createElement(
    Component,
    {
      id,
      ref,
      className: `transition-[transform,opacity] will-change-[transform,opacity] ${durationClass} ${getTransformClasses()} ${className}`,
    },
    children
  );
};

