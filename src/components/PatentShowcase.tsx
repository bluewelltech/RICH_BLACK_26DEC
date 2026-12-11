import { CreativeRail } from './Motion';
import { patentImages } from '../data';
import '../patent-showcase.css';

export function PatentShowcase() {
  return <div className="patent-showcase">
    <CreativeRail items={patentImages} label="고객사 실제 적용 사례" variant="documents" speed={1.2}/>
    <p className="patent-showcase__description">광고 영상과 상세페이지에서<br/><strong>“이 제품은 뭔가 다른가?”</strong>라는 호기심을 만들고,<br/>제품에 대한 기대감을 주는 새로운 소구 포인트.</p>
  </div>;
}
