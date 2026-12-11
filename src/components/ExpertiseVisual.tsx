import '../expertise-visual.css';

export function ExpertiseVisual() {
  return <figure className="expertise-visual" role="img" aria-label="왼쪽 PATENT와 오른쪽 BRAND의 두 원이 만나 특허와 브랜드의 시너지를 만드는 그래픽">
    <img className="expertise-visual__art" src={`${import.meta.env.BASE_URL}media/expertise-patent-brand.png`} width="1122" height="1402" alt="" loading="lazy" decoding="async"/>
    <span className="expertise-visual__label expertise-visual__label--patent" aria-hidden="true">PATENT</span>
    <span className="expertise-visual__label expertise-visual__label--brand" aria-hidden="true">BRAND</span>
  </figure>;
}
