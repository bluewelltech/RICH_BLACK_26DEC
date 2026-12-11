import type { ReactNode } from 'react';
import { CONSULT_URL } from '../data';
import { trackConsultClick } from '../analytics';

type Props = {
  children?: ReactNode;
  label?: string;
  location?: string;
  tone?: 'blue' | 'light' | 'outline';
  compact?: boolean;
  className?: string;
};

export function ConsultLink({ children, label, location = 'content', tone = 'blue', compact = false, className = '' }: Props) {
  return <a href={CONSULT_URL} target="_blank" rel="noopener noreferrer"
    data-consult-placement={location}
    onClick={() => trackConsultClick(location)}
    className={`consult-link consult-link--${tone}${compact ? ' consult-link--compact' : ''}${className ? ` ${className}` : ''}`}>
    <span>{children ?? label ?? '내 제품 특허 포인트 상담하기'}</span>
    <span className="sr-only"> (새 창)</span>
  </a>;
}
