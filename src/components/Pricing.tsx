import { ConsultLink } from './ConsultLink';

const plans = [
  { count: 1, perPatent: 40, name: '특허 소재 1건', label: '단품', basis: '특허출원 1건', summaryLabel: '단품 구성', summary: '1건 기준' },
  { count: 4, perPatent: 25, name: 'IP 마케팅 패키지', label: '4건 패키지', basis: '특허출원 건당 금액', summaryLabel: '4건 패키지', summary: '총 100만원' },
];

export function Pricing() {
  return <div className="pricing-grid">{plans.map(plan => <article key={plan.count} className={`pricing-card${plan.count === 4 ? ' pricing-card--recommended' : ''}`}>
    <div className="pricing-card__top"><span className="line-label">{plan.label}</span>{plan.count === 4 && <span className="recommend-tag">브랜드사 추천</span>}</div>
    <h3>{plan.name}</h3>
    <div className="price"><strong>{plan.perPatent}</strong><span>만원</span></div>
    <p className="price-basis">{plan.basis}</p>
    <div className="pricing-summary"><span>{plan.summaryLabel}</span><strong>{plan.summary}</strong></div>
    <ConsultLink location={`package-${plan.count}`} tone={plan.count === 1 ? 'outline' : 'blue'}>{plan.count === 1 ? '내 제품에 맞는 출원 상담' : '브랜드 특허 전략 상담'}</ConsultLink>
  </article>)}</div>;
}
