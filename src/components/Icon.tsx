export type IconName = 'spark' | 'search' | 'flask' | 'fingerprint' | 'document' | 'layers' | 'cursor' | 'chart' | 'shield' | 'eye' | 'package' | 'message' | 'check' | 'plus' | 'brand' | 'play' | 'link';
const paths: Record<IconName, string> = {
  spark: 'm12 2 2.8 7.2L22 12l-7.2 2.8L12 22l-2.8-7.2L2 12l7.2-2.8Z',
  search: 'M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Zm5.5-2 6 6',
  flask: 'M9 3h6M10 3v6L4 19a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7 14h10M10 17h.01M14 18h.01',
  fingerprint: 'M4 10a8 8 0 0 1 16 0M7 21a22 22 0 0 0 1-9 4 4 0 0 1 8 0c0 5-1 8-1 9M4 14c0 3-.5 5-1 6M12 11v3c0 3-.5 6-1 8M20 14c0 3-.3 5-.7 6',
  document: 'M5 2h9l5 5v15H5V2Zm9 0v6h5M9 12h6M9 16h6M9 19h3',
  layers: 'm12 2 10 5-10 5L2 7l10-5ZM2 12l10 5 10-5M2 17l10 5 10-5',
  cursor: 'M4 2v18l5-5 4 7 3-2-4-7h8L4 2Z', chart: 'M3 3v18h18M7 15l5-5 4 2 6-8M17 4h5v5',
  shield: 'm12 2 8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5l8-3Zm-4 9 3 3 5-6',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm13 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z',
  package: 'm12 2 9 5v10l-9 5-9-5V7l9-5ZM3 7l9 5 9-5M12 12v10M7 4.5l9 5',
  message: 'M4 3h16v14H9l-5 4V3ZM8 7h8M8 11h6', check: 'm5 12 4 4L19 6', plus: 'M12 5v14M5 12h14',
  brand: 'M4 20V4h7a4 4 0 0 1 0 8H4m7 0h2a4 4 0 0 1 0 8H4', play: 'm8 4 12 8-12 8V4Z',
  link: 'm10 13 4-4M8 16l-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0M16 8l2-2a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0',
};
export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  return <svg className={`icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}
