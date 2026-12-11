import { useEffect, useState } from 'react';
import { ConsultLink } from './ConsultLink';

export function StickyConsult() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.getElementById('hero-cta');
    const final = document.getElementById('apply');
    if (!hero) return;
    const update = () => {
      const heroPassed = hero.getBoundingClientRect().bottom <= 0;
      const box = final?.getBoundingClientRect();
      const finalVisible = !!box && box.top < window.innerHeight && box.bottom > 0;
      setVisible(heroPassed && !finalVisible);
    };
    update();
    if (typeof window.IntersectionObserver === 'undefined') {
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
    }
    const observer = new IntersectionObserver(update, { threshold: 0 });
    observer.observe(hero);
    if (final) observer.observe(final);
    // Section links can jump past the hero CTA without it ever intersecting.
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { observer.disconnect(); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  return <aside className={`sticky-consult${visible ? ' is-visible' : ''}`} aria-label="빠른 제품 상담" aria-hidden={!visible} inert={!visible}>
    <p>제품명 또는 판매 링크만 준비하세요</p>
    <ConsultLink location="mobile-sticky">내 제품 상담받기</ConsultLink>
  </aside>;
}
