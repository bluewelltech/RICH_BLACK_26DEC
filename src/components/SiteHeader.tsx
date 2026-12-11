import { useEffect, useRef, useState } from 'react';
import { ConsultLink } from './ConsultLink';
import { BrandLockup } from './BrandLockup';
import '../header-consult.css';

const links = [
  ['#patent', '로문의 전략'],
  ['#results', '실제 사례'], ['#pricing', '패키지 안내'],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    };
    const closeOnRoute = () => setOpen(false);
    const desktop = window.matchMedia('(min-width: 981px)');
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', escape);
    window.addEventListener('hashchange', closeOnRoute);
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      document.removeEventListener('pointerdown', closeOutside); document.removeEventListener('keydown', escape);
      window.removeEventListener('hashchange', closeOnRoute); desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [open]);
  return <header className={`site-header${open ? ' menu-is-open' : ''}`} ref={header}><div className="header-inner">
    <a className="brand" href="#intro" aria-label="로문특허법률사무소 처음으로" onClick={() => setOpen(false)}>
      <BrandLockup />
    </a>
    <nav id="site-navigation" className={`site-nav ${open ? 'is-open' : ''}`} aria-label="주요 메뉴"
      onClick={event => { if ((event.target as HTMLElement).closest('a')) setOpen(false); }}>
      {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
      <ConsultLink compact location="mobile-menu" className="site-nav__consult">내 제품 상담받기</ConsultLink>
    </nav>
    <ConsultLink compact location="header" className="header-consult">특허 마케팅 신청하기</ConsultLink>
    <button ref={toggle} type="button" className="nav-toggle" aria-label={open ? '메뉴 닫기' : '메뉴 열기'} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
      <span /><span /><span />
    </button>
  </div></header>;
}
