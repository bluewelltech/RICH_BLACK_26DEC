import { Icon, type IconName } from './Icon';
import '../concerns.css';

const concerns: [IconName, string, string][] = [
  ['document', '상세페이지에 담고 싶은 이야기는 많은데,', '좀 더 신뢰감 있게 설득하고 싶어요.'],
  ['search', '시장의 다른 제품들보다 좋다고 자신하는데,', '그 차이를 어떻게 보여줄지 모르겠어요.'],
  ['layers', '광고 소재를 끊임없이 만들고 있지만,', '소비자에게 어필할 새로운 포인트가 필요해요.'],
  ['shield', '우리 브랜드만의 전문성과 기술력을', '소비자에게 확실히 인식시키고 싶어요.'],
];

export function ConcernConversation() {
  return <div className="concerns">
    {concerns.map(([icon, lead, point], index) => <div key={point}
      className={`concern-step${index === 0 ? ' is-current' : ''}`}>
      <div className="concern">
        <div className="concern-lead"><Icon name={icon}/><p>{lead}</p></div>
        <p className="concern-point"><strong>{point}</strong></p>
      </div>
    </div>)}
  </div>;
}
