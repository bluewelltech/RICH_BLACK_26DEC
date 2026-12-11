import { ConsultLink } from './ConsultLink';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import '../marketing-story.css';

export function MarketingStory() {
  return <>
    <section id="consumer-response" className="section marketing-story story-response" aria-labelledby="consumer-response-title">
      <div className="container">
        <Reveal><div className="section-heading centered">
          <p className="eyebrow story-eyebrow">소비자의 시선</p>
          <h2 id="consumer-response-title">소비자는 이렇게 <span className="marker">반응합니다.</span></h2>
        </div></Reveal>
        <div className="story-response-grid">
          <Reveal><article className="story-response-card">
            <div className="story-card-top"><span className="story-card-icon"><Icon name="spark"/></span><span className="story-card-number">01</span></div>
            <h3>“<em>특허출원 기술</em>이라고?”</h3>
            <p>제품의 차별점을 <strong>실제 특허출원 내용으로 구체화</strong>합니다.</p>
          </article></Reveal>
          <Reveal><article className="story-response-card">
            <div className="story-card-top"><span className="story-card-icon"><Icon name="document"/></span><span className="story-card-number">02</span></div>
            <h3>“이 제품에<br/><em>특허까지 출원</em>했다고?”</h3>
            <p><strong>성분·배합·작용원리</strong>를 기술적 관점으로 설명합니다.</p>
          </article></Reveal>
          <Reveal><article className="story-response-card">
            <div className="story-card-top"><span className="story-card-icon"><Icon name="search"/></span><span className="story-card-number">03</span></div>
            <h3>“제품의 특징을 <em>특허 관점으로</em> 설명합니다.”</h3>
          </article></Reveal>
          <Reveal><article className="story-response-card">
            <div className="story-card-top"><span className="story-card-icon"><Icon name="package"/></span><span className="story-card-number">04</span></div>
            <h3>“광고만 하는<br/>제품은 아니네”</h3>
            <p>제품의 구매 이유를 <strong>기술적 관점</strong>으로 보여줍니다.</p>
          </article></Reveal>
        </div>
        <Reveal><p className="story-patent-note">* 특허출원은 특허청에 정식으로 진행되는 공식 절차이며, 제품의 기술적 특징과 차별화 요소를 특허문서로 구체화하는 과정입니다. 다만, 출원 사실만으로 기술적 우수성이 공식 인정되거나 독점적인 권리가 발생하는 것은 아닙니다.</p></Reveal>
      </div>
    </section>

    <section id="brand-positioning" className="section marketing-story story-positioning" aria-labelledby="brand-positioning-title">
      <div className="container">
        <Reveal><div className="section-heading centered">
          <p className="eyebrow story-eyebrow">브랜드 포지셔닝</p>
          <h2 id="brand-positioning-title">같은 제품이라도,<br/>소비자가 받아들이는<br/><span className="marker">인식이 달라집니다.</span></h2>
        </div></Reveal>
        <div className="story-positioning-grid">
          <Reveal><article className="story-positioning-card">
            <div className="story-positioning-label"><Icon name="package"/><h3>소비자는 제품을 이렇게 봅니다</h3></div>
            <p>“성분을 조합해 만든 일반적인 제품”이 아니라</p>
            <blockquote>“효능과 작용원리까지<br/>연구해 설계한 <em>기술제품</em>”</blockquote>
          </article></Reveal>
          <Reveal><article className="story-positioning-card">
            <div className="story-positioning-label"><Icon name="brand"/><h3>소비자는 브랜드를 이렇게 인식합니다</h3></div>
            <p>단순히 제품을 광고/판매하는 브랜드가 아니라</p>
            <blockquote>“해당 분야의 효능을 집중적으로<br/>연구하는 <em>전문 브랜드</em>”</blockquote>
          </article></Reveal>
        </div>
        <Reveal><div className="story-positioning-outcome">
          <p>그리고 그 인식의 차이는</p>
          <p><strong>“제품에 대한 호기심”</strong>과<br/><strong>“효능에 대한 기대감”</strong>을 높여,</p>
          <p>첫 구매 전환을 만들고<br/><strong>기존 타제품 사용자의 전환</strong>까지 유도합니다.</p>
        </div></Reveal>
      </div>
    </section>

    <section id="product-consultation" className="section marketing-story story-consultation" aria-labelledby="product-consultation-title">
      <div className="container">
        <Reveal><div className="story-consultation-panel">
          <div className="section-heading centered">
            <p className="eyebrow">제품에서 시작하는 상담</p>
            <h2 id="product-consultation-title">“우리도 <span className="marker">특허 낼 수 있을까요?</span>”</h2>
            <p>제품명이나 판매 링크만 보내주세요.<br/>제품을 분석해 <strong>어떤 포인트를 강조할지부터<br className="story-consultation-break"/> 어떤 특허를 출원하면 좋을지까지</strong> 설계해드립니다.</p>
          </div>
          <ol className="story-consultation-steps">
            <li><span>01</span><h3>제품 분석</h3><Icon name="search"/></li>
            <li><span>02</span><h3>소구점 발굴</h3><Icon name="spark"/></li>
            <li><span>03</span><h3>특허명칭·출원방향 제안</h3><Icon name="document"/></li>
          </ol>
          <p className="story-consultation-reassurance">직접 특허 아이디어를 준비하실 필요 없습니다.</p>
          <ul className="story-consultation-facts">
            <li><Icon name="check"/><span className="story-fact-text">평균 24시간 이내</span></li>
            <li><Icon name="check"/><span className="story-fact-text">광고 소재 삽입 가능</span></li>
            <li><Icon name="check"/><span className="story-fact-text">상세페이지 삽입 가능</span></li>
            <li><Icon name="check"/><span className="story-fact-text">개인/회사 명의 출원 가능</span></li>
          </ul>
          <p className="story-consultation-eligibility">ODM, OEM 대표님도<br/>제품에서 특허출원할 수 있는 포인트를 발굴해드립니다.</p>
          <div className="story-consultation-action">
            <ConsultLink location="product-consultation"><span className="story-consultation-button-label">특허 마케팅 신청하기<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></ConsultLink>
            <p>평일·주말 접수 가능</p>
          </div>
        </div></Reveal>
      </div>
    </section>
  </>;
}
