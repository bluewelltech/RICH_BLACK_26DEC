import { useEffect, useRef, useState, type ReactNode } from 'react';

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const element = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = element.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setVisible(true); return;
    }
    if (el.getBoundingClientRect().top < window.innerHeight * 0.94) {
      setVisible(true); return;
    }
    setReady(true);
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting || entry.boundingClientRect.top < 0)) {
        setVisible(true); observer.disconnect();
      }
    }, { rootMargin: '0px 0px -5% 0px', threshold: 0 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <div ref={element} className={`reveal${ready ? ' is-ready' : ''}${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}>{children}</div>;
}
