import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Icon, type IconName } from './Icon';
import '../motion.css';

/** Keep decorative work asleep outside the viewport, in background tabs, and for reduced motion. */
function useMotionVisibility() {
  const element = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const node = element.current;
    if (!node) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    const update = () => {
      setEnabled(!preference.matches);
      setActive(inView && !document.hidden && !preference.matches);
    };
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(entries => {
      inView = entries.some(entry => entry.isIntersecting);
      update();
    }, { rootMargin: '40px', threshold: 0 });
    if (observer) observer.observe(node);
    else inView = true;
    update();
    preference.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer?.disconnect();
      preference.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);
  return { element, enabled, active };
}

function ProductCube() {
  return <svg className="motion-stage__cube" viewBox="0 0 300 310" fill="none" aria-hidden="true">
    <path className="motion-stage__cube-shadow" d="m150 230 106 37-106 38-106-38Z" fill="#fff" opacity=".08" />
    <path d="m150 39 101 57-101 59L49 96Z" fill="#fff" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
    <path d="m49 96 101 59v122L49 218Z" fill="#f0f0f0" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
    <path d="m150 155 101-59v122l-101 59Z" fill="#090909" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
    <path d="m100 67 102 57v37l-18 10v-37L82 77Z" fill="#050505" />
    <path d="m80 157 39 23m-39-9 28 16m-28-2 18 11" stroke="#050505" strokeWidth="4" strokeLinecap="round" />
    <path d="m186 208 12 7 22-37" stroke="#00FF4B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="m49 96 101 59 101-59M150 155v122" stroke="#050505" strokeOpacity=".18" strokeWidth="2" />
  </svg>;
}

function PatentSymbol() {
  return <svg className="motion-stage__patent" viewBox="0 0 320 340" fill="none" aria-hidden="true">
    <path className="motion-stage__paper-back motion-stage__paper-back--far" d="M65 43h126l58 58v194H65V43Z" stroke="#fff" strokeOpacity=".12" strokeWidth="2" />
    <path className="motion-stage__paper-back" d="M56 34h126l58 58v194H56V34Z" stroke="#fff" strokeOpacity=".25" strokeWidth="2" />
    <path d="M45 22h134l58 58v196H45V22Z" fill="#080808" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
    <path d="M178 22v59h59" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
    <path d="M79 117h112M79 142h78M79 167h49" stroke="#fff" strokeOpacity=".75" strokeWidth="4" strokeLinecap="round" />
    <path d="m201 164 15 8 18-1 7 17 14 12-5 18 3 18-15 10-8 17-18-2-16 7-13-13-17-6 1-18-7-16 12-14 5-17 18-2Z" fill="#080808" stroke="#00FF4B" strokeWidth="3" strokeLinejoin="round" />
    <path d="m183 213 14 14 28-31" stroke="#00FF4B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="m189 260-8 43 22-13 14 19 8-46" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
  </svg>;
}

const brandIcons: { icon: IconName; x: number; y: number; angle: number; dark?: boolean }[] = [
  { icon: 'search', x: 16, y: 22, angle: -12 },
  { icon: 'chart', x: 49, y: 12, angle: 10, dark: true },
  { icon: 'message', x: 81, y: 23, angle: 14 },
  { icon: 'cursor', x: 89, y: 53, angle: -11, dark: true },
  { icon: 'eye', x: 77, y: 82, angle: 13 },
  { icon: 'package', x: 46, y: 89, angle: -8, dark: true },
  { icon: 'spark', x: 14, y: 76, angle: -15 },
  { icon: 'layers', x: 7, y: 48, angle: 11, dark: true },
];
const patentIcons: { icon: IconName; label: string; x: number; y: number; angle: number }[] = [
  { icon: 'flask', label: '성분', x: 14, y: 28, angle: -10 },
  { icon: 'layers', label: '배합', x: 85, y: 23, angle: 12 },
  { icon: 'fingerprint', label: '공법', x: 87, y: 73, angle: -9 },
  { icon: 'search', label: '원리', x: 13, y: 77, angle: 9 },
];

export function BrandStage({ variant }: { variant: 'brand' | 'patent' }) {
  const { element, enabled, active } = useMotionVisibility();
  const icons = variant === 'brand' ? brandIcons : patentIcons;
  return <div ref={element} className={`motion-stage motion-stage--${variant}${enabled ? ' is-motion-enabled' : ''}${active ? ' is-motion-active' : ''}`}
    role="img" aria-label={variant === 'brand'
      ? '제품을 둘러싼 검색, 광고, 고객 반응과 브랜드 운영의 여러 고민'
      : '제품의 성분, 배합, 공법과 원리를 분석해 특허출원 전략으로 연결하는 과정'}>
    <div className="motion-stage__scene" aria-hidden="true">
      <div className="motion-stage__grid" />
      <div className="motion-stage__ring motion-stage__ring--one" />
      <div className="motion-stage__ring motion-stage__ring--two" />
      <div className="motion-stage__flow"><i /><i /><i /></div>
      <div className="motion-stage__center">{variant === 'brand' ? <ProductCube /> : <PatentSymbol />}</div>
      {icons.map((item, index) => <div key={item.icon} className="motion-stage__satellite" style={{
        left: `${item.x}%`, top: `${item.y}%`, '--motion-tilt': `${item.angle}deg`,
        '--motion-delay': `${index * 85}ms`, '--motion-phase': `${index * -0.65}s`,
      } as CSSProperties}>
        <div className={`motion-stage__chip${'dark' in item && item.dark ? ' motion-stage__chip--dark' : ''}`}><Icon name={item.icon} /></div>
        {'label' in item && <span className="motion-stage__point-label">{item.label}</span>}
      </div>)}
      {[{ x: 29, y: 15 }, { x: 70, y: 9 }, { x: 91, y: 37 }, { x: 72, y: 66 }, { x: 28, y: 87 }, { x: 9, y: 63 }].map((point, index) =>
        <i key={index} data-particle="" className="motion-stage__particle" style={{ left: `${point.x}%`, top: `${point.y}%`, '--motion-phase': `${index * -0.9}s` } as CSSProperties} />)}
    </div>
  </div>;
}

export function CountUp({ value, decimals = 0, suffix = '', className = '' }: { value: number; decimals?: number; suffix?: string; className?: string }) {
  const element = useRef<HTMLSpanElement>(null);
  const target = Number.isFinite(value) ? value : 0;
  const precision = Math.max(0, Math.min(6, decimals));
  const [display, setDisplay] = useState(target);
  useEffect(() => {
    const node = element.current;
    if (!node) return;
    let frame = 0;
    let started = false;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    setDisplay(target);
    const stopForPreference = () => {
      if (preference.matches) { cancelAnimationFrame(frame); setDisplay(target); }
    };
    const start = () => {
      if (started || preference.matches) return;
      started = true;
      const beginning = performance.now();
      const animate = (time: number) => {
        const progress = Math.min(1, (time - beginning) / 1350);
        setDisplay(target * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    };
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { start(); observer?.disconnect(); }
    }, { threshold: 0.6 });
    observer?.observe(node);
    if (!observer) start();
    preference.addEventListener('change', stopForPreference);
    return () => { observer?.disconnect(); cancelAnimationFrame(frame); preference.removeEventListener('change', stopForPreference); };
  }, [target]);
  const format = (number: number) => `${number.toLocaleString('en-US', { minimumFractionDigits: precision, maximumFractionDigits: precision })}${suffix}`;
  const final = format(target);
  return <span ref={element} className={`motion-count${className ? ` ${className}` : ''}`}>
    <span className="motion-count__accessible">{final}</span>
    <span className="motion-count__measure" aria-hidden="true">{final}</span><span className="motion-count__value" aria-hidden="true">{format(display)}</span>
  </span>;
}

type CreativeItem = { src: string; alt: string; label?: string };
export function CreativeRail({ items, label, variant = 'default', showLabel = false, speed = 1 }: { items: CreativeItem[]; label: string; variant?: 'default' | 'documents'; showLabel?: boolean; speed?: number }) {
  const { element, enabled, active } = useMotionVisibility();
  const viewport = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [copies, setCopies] = useState(1);
  const [preloadImages, setPreloadImages] = useState(false);
  useEffect(() => {
    const node = element.current;
    if (variant !== 'documents' || !node) return;
    if (typeof IntersectionObserver === 'undefined') { setPreloadImages(true); return; }
    // Load the complete loop before it arrives, including cards outside the horizontal viewport.
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setPreloadImages(true);
        observer.disconnect();
      }
    }, { rootMargin: '700px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, [element, variant]);
  useEffect(() => {
    const node = viewport.current;
    if (!node || !items.length) return;
    const measure = () => {
      const card = node.querySelector<HTMLElement>('.motion-rail__card');
      const group = node.querySelector<HTMLElement>('.motion-rail__group');
      if (!card || !group) return;
      const gap = parseFloat(getComputedStyle(group).columnGap) || 0;
      const groupWidth = (card.getBoundingClientRect().width + gap) * items.length;
      if (groupWidth > 0) setCopies(Math.max(1, Math.ceil(node.clientWidth / groupWidth)));
    };
    measure();
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    observer?.observe(node);
    window.addEventListener('resize', measure);
    return () => { observer?.disconnect(); window.removeEventListener('resize', measure); };
  }, [items.length]);
  if (!items.length) return null;
  const moving = enabled && !paused;
  const repeated = Array.from({ length: copies }, () => items).flat();
  return <div ref={element} className={`motion-rail${variant === 'documents' ? ' motion-rail--documents' : ''}${enabled ? ' is-motion-enabled' : ''}${active ? ' is-motion-active' : ''}${paused ? ' is-user-paused' : ''}`} role="region" aria-label={label}>
    <div className="motion-rail__toolbar">{showLabel && <p>{label}</p>}<button className="motion-rail__toggle" type="button" onClick={() => setPaused(value => !value)}
      disabled={!enabled} aria-pressed={paused} aria-label={enabled ? `${label} 자동 이동 ${paused ? '재생' : '일시정지'}` : `${label} 자동 이동 꺼짐`}>
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">{moving ? <path d="M7 5v10M13 5v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /> : <path d="m7 4 9 6-9 6V4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />}</svg>
      <span>{enabled ? paused ? '재생' : '일시정지' : '자동 이동 꺼짐'}</span>
    </button></div>
    <div ref={viewport} className="motion-rail__viewport" tabIndex={0} aria-label={`${label}. 마우스를 올리거나 키보드로 선택하면 자동 이동이 멈춥니다.`}>
      <div className="motion-rail__track" style={{ '--motion-rail-duration': `${Math.max(26, items.length * 7) / speed}s` } as CSSProperties}>
        {[false, true].map(duplicate => <ul className="motion-rail__group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
          {repeated.map((item, index) => <li className="motion-rail__card" key={`${item.src}-${index}`} aria-hidden={index >= items.length || undefined}>
            <img src={item.src} alt={duplicate || index >= items.length ? '' : item.alt} loading={preloadImages ? 'eager' : 'lazy'} decoding="async" />
            {item.label && <span>{item.label}</span>}
          </li>)}
        </ul>)}
      </div>
    </div>
  </div>;
}
