import React, { useRef, useState, useEffect } from 'react';

interface EntranceSectionProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  id?: string;
}

export const EntranceSection: React.FC<EntranceSectionProps> = ({
  children,
  className = '',
  delayMs = 0,
  id,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const handleMotionChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) setIsVisible(true);
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    if (mediaQuery.matches) {
      setIsVisible(true);
      return () => {
        window.removeEventListener('resize', checkMobile);
        mediaQuery.removeEventListener('change', handleMotionChange);
      };
    }

    let timerId: ReturnType<typeof setTimeout> | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (delayMs > 0) {
            timerId = setTimeout(() => setIsVisible(true), delayMs);
          } else {
            setIsVisible(true);
          }
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px -12px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (timerId) clearTimeout(timerId);
      window.removeEventListener('resize', checkMobile);
      mediaQuery.removeEventListener('change', handleMotionChange);
      observer.disconnect();
    };
  }, [delayMs]);

  if (reducedMotion) {
    return (
      <div id={id} className={className}>
        {children}
      </div>
    );
  }

  const durationClass = isMobile
    ? 'duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
    : 'duration-[620ms] ease-[cubic-bezier(0.16,1,0.3,1)]';
  const transformClass = isVisible
    ? 'opacity-100 translate-y-0'
    : isMobile
    ? 'opacity-0 translate-y-4'
    : 'opacity-0 translate-y-6';

  return (
    <div
      id={id}
      ref={ref}
      className={`transition-[transform,opacity] will-change-[transform,opacity] ${durationClass} ${transformClass} ${className}`}
    >
      {children}
    </div>
  );
};
