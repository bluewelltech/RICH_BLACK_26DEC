import { useEffect, useRef, useState } from 'react';
import { Icon, type IconName } from './Icon';
import '../concerns.css';

const concerns: [IconName, string, string][] = [
  ['document', '상세페이지에 담고 싶은 이야기는 많은데,', '좀 더 신뢰감 있게 설득하고 싶어요.'],
  ['search', '시장의 다른 제품들보다 좋다고 자신하는데,', '그 차이를 어떻게 보여줄지 모르겠어요.'],
  ['layers', '광고 소재를 끊임없이 만들고 있지만,', '소비자에게 어필할 새로운 포인트가 필요해요.'],
  ['shield', '우리 브랜드만의 전문성과 기술력을', '소비자에게 확실히 인식시키고 싶어요.'],
];

export function ConcernConversation() {
  const container = useRef<HTMLDivElement>(null);
  // The prerendered page keeps every message readable before JavaScript runs.
  const [progress, setProgress] = useState({ enabled: false, revealed: concerns.length, current: -1 });

  useEffect(() => {
    const steps = Array.from(container.current?.querySelectorAll<HTMLElement>('.concern-step') ?? []);
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const update = () => {
      frame = 0;
      const enabled = !preference.matches;
      const readingLine = window.innerHeight * 0.52;
      let reached = 0;
      for (const step of steps) {
        const box = step.getBoundingClientRect();
        if (box.top + Math.min(box.height * 0.25, 48) <= readingLine) reached++;
      }
      setProgress(previous => {
        const revealed = enabled ? Math.max(previous.enabled ? previous.revealed : 0, reached) : concerns.length;
        const current = enabled ? reached - 1 : -1;
        if (previous.enabled === enabled && previous.revealed === revealed && previous.current === current) return previous;
        return { enabled, revealed, current };
      });
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    preference.addEventListener('change', schedule);
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule);
    if (container.current) observer?.observe(container.current);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      preference.removeEventListener('change', schedule);
      observer?.disconnect();
    };
  }, []);

  return <div ref={container} className={`concerns${progress.enabled ? ' is-animated' : ''}`}>
    {concerns.map(([icon, lead, point], index) => <div key={point}
      className={`concern-step${index < progress.revealed ? ' is-revealed' : ''}${index === progress.current ? ' is-current' : ''}`}>
      <div className="concern">
        <div className="concern-lead"><Icon name={icon}/><p>{lead}</p></div>
        <p className="concern-point"><strong>{point}</strong></p>
      </div>
    </div>)}
  </div>;
}
