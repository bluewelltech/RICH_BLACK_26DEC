import { useState } from 'react';
import { SiteHeader } from './components/SiteHeader';
import { ConsultLink } from './components/ConsultLink';
import { StickyConsult } from './components/StickyConsult';
import { ImageZoom, MediaImage } from './components/MediaViewer';
import { Reveal } from './components/Reveal';
import { Icon, type IconName } from './components/Icon';
import { BrandLockup } from './components/BrandLockup';
import { CountUp, CreativeRail } from './components/Motion';
import { Pricing } from './components/Pricing';
import { ConcernConversation } from './components/ConcernConversation';
import { PatentShowcase } from './components/PatentShowcase';
import { ExpertiseVisual } from './components/ExpertiseVisual';
import { MarketingStory } from './components/MarketingStory';
import { media, heroImages } from './data';

const faq = [
  {question:'특허 아이디어가 없어도 되나요?',answer:'직접 특허 아이디어를 준비하실 필요 없습니다. 제품명이나 판매 링크를 보내주시면 어떤 포인트를 강조할지부터 어떤 특허를 출원하면 좋을지까지 설계해드립니다.'},
  {question:'직접 만든 제품이 아니어도 상담할 수 있나요?',answer:'ODM·OEM, 사입, 위탁판매, 병행수입 제품도 상담할 수 있습니다. 제품을 분석해 특허출원으로 구체화할 수 있는 포인트를 함께 살펴봅니다.'},
  {question:'어디에 활용할 수 있나요?',answer:'상세페이지에서 제품의 기술적 특징을 소개하거나, 광고 영상 첫 장면의 후킹 소재와 브랜드 콘텐츠로 활용할 수 있습니다. 제품에 맞는 특허출원 전략과 마케팅 활용 방향을 제안합니다.'},
];

function Eyebrow({children}:{children:string}){return <p className="eyebrow">{children}</p>;}
function Applications(){
  const [active,setActive]=useState<'detail'|'video'>('detail');
  return <div className="applications">
    <div className="application-tabs" role="tablist" aria-label="실제 마케팅 활용 예시">{(['detail','video'] as const).map(type=><button key={type} id={`${type}-tab`} role="tab" aria-selected={active===type} tabIndex={active===type?0:-1} aria-controls="application-panel" onClick={()=>setActive(type)} onKeyDown={event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();const next=active==='detail'?'video':'detail';setActive(next);document.getElementById(`${next}-tab`)?.focus();}}}><Icon name={type==='detail'?'document':'play'}/>{type==='detail'?'상세페이지 활용':'광고 영상 활용'}</button>)}</div>
    <div id="application-panel" className="application-panel" role="tabpanel" aria-labelledby={`${active}-tab`} tabIndex={0}>
      <div className={`application-media application-media--${active}`}><MediaImage key={active} src={active==='detail'?media.detail:media.video} alt={active==='detail'?'특허출원 기술을 소개한 실제 상세페이지':'특허출원 기술을 활용한 실제 광고 영상'} width={active==='detail'?810:400} height={active==='detail'?1392:711}/></div>
      <div className="application-copy"><p className="eyebrow">광고·상세페이지에 활용하는 IP 마케팅</p><h3>{active==='detail'?<>“이 제품은<br/>뭔가 다른가?”</>:<>한 번 더 멈춰보고,<br/>한 번 더 들여다보게.</>}</h3><p>특허출원서는 단순한 서류가 아닙니다.<br/>대표님 상품이 왜 다른지 보여주는<br/>강력한 마케팅 무기가 됩니다.</p><ul className="check-list"><li><Icon name="check"/>상세페이지에 “특허출원 기술” 문구 삽입</li><li><Icon name="check"/>광고 영상 첫 장면의 후킹 소재로 활용</li><li><Icon name="check"/>경쟁제품과 다른 차별화 포인트 전달</li></ul></div>
    </div>
  </div>;
}

export default function App(){return <>
  <a className="skip-link" href="#main">본문 바로가기</a><SiteHeader/>
  <main id="main">
    <section id="intro" className="hero chapter-current" data-sales-step="1"><div className="container">
      <div className="hero-copy"><h1>대표님,<br/>요즘 브랜드 운영하면서<br/><span className="marker">이런 고민 없으신가요?</span></h1></div>
      <ConcernConversation/>
      <div className="hero-action"><p className="hero-description">광고 소재와 소구점을 끊임없이 고민하지만,<br/>소비자를 설득할 새로운 포인트가 필요하다면?</p><div id="hero-cta"><ConsultLink location="hero" className="hero-consult">우리 제품의 차별화 포인트 만들기<br/><small>(내 제품에 맞는 특허출원)</small></ConsultLink></div></div>
    </div></section>

    <section id="attempts" className="section chapter-attempts" data-sales-step="2"><div className="container"><Reveal><div className="section-heading centered"><Eyebrow>그래서, 지금까지</Eyebrow><h2>많은 것들을<br/><span className="marker">시도해 보셨을 겁니다.</span></h2></div></Reveal></div>
      <CreativeRail items={heroImages} label="지금까지 시도한 마케팅 방법"/>
      <div className="container"><div className="method-tags">{['인체적용시험','비포애프터','약국입점','의사/약사 제조','리뷰 마케팅','상세페이지 리뉴얼','새로운 광고 소재'].map(text=><span key={text}>{text}</span>)}</div><Reveal><div className="attempt-conclusion"><p>그런데 문제는,</p><h2><span className="marker">경쟁사도 똑같이</span><br/>하고 있다는 것입니다.</h2><p>히어로 제품의 상세페이지를 참고하고,<br/>반응이 좋아보이는 광고 뒤늦게 벤치마킹 하고..</p><strong>그중 오직 우리 제품만을 돋보이게 할<br/>차별화된 포인트가 하나라도 있나요?</strong></div></Reveal></div>
    </section>

    <section id="patent" className="section solution-section"><div className="container">
      <Reveal><div className="solution-question"><p>누구나 하는 마케팅에 더해,</p><h2>오직 우리 제품만을 <span className="solution-phrase">돋보이게 할</span><br/><span className="marker">새로운 차별화 포인트를.</span></h2></div></Reveal>
      <Reveal><figure className="solution-visual"><MediaImage src={media.patentBrand} alt="특허와 브랜드가 만나 제품 경쟁력을 만드는 PATENT·BRAND 그래픽" width={437} height={494}/></figure></Reveal>
      <Reveal><div className="solution-title"><Eyebrow>LAWMUN BRAND STRATEGY</Eyebrow><h2>특허출원을 적용한<br/>새로운 브랜드·제품 경쟁력</h2></div></Reveal>
      <Reveal><PatentShowcase/></Reveal>
    </div></section>

    <MarketingStory/>

    <section id="pricing" className="section pricing-section"><div className="container"><Reveal><div className="section-heading centered"><Eyebrow>브랜드 맞춤형 특허출원 패키지</Eyebrow><h2>광고·상세페이지에 활용할<br/><span className="marker">IP 마케팅 자산을 만듭니다.</span></h2></div><Pricing/><div className="pricing-description"><p>제품의 차별화 요소를 특허 포인트로 발굴하고,<br/>브랜드에 활용할 수 있는 IP 마케팅 소재로 완성합니다.</p><p className="pricing-service-note">* 본 서비스의 특허출원은 특허청을 통해 정규 출원 절차로 진행되며, 등록변리사가 직접 수행합니다.</p></div></Reveal>
    </div></section>

    <section id="expertise" className="section expertise-section"><div className="container"><Reveal><div className="expertise-layout"><ExpertiseVisual/><div className="expertise-copy"><Eyebrow>브랜드를 직접 운영하는 변리사</Eyebrow><h2>대표님에게 필요한 특허,<br/><span className="marker">소비자를 움직이게하는 특허.</span></h2><p>코스메틱·건기식 브랜드를 다수 운영하며,<br/>여러 브랜드를 성장시켜온</p><h3>변리사 출신 K-뷰티 브랜드 대표가<br/>직접 진행을 돕습니다.</h3><div className="expertise-byline"><strong>로문특허법률사무소</strong><span>대표변리사 이원택</span></div></div></div></Reveal></div></section>

    <section id="process" className="section process-section"><div className="container"><Reveal><div className="section-heading centered"><Eyebrow>진행은 이렇게 됩니다</Eyebrow><h2>대표님은<br/><span className="marker">제품명만 알려주세요.</span></h2><p>어떤 포인트를 강조할지부터,<br/>어떤 특허를 출원하면 좋을지까지 설계해드립니다.</p></div><ol className="process-list">{([
      ['link','제품명·판매 링크 전달','지금 판매 중인 제품, 출시 전 제품 모두 좋습니다.'],
      ['search','제품 분석·차별점 발굴','성분·배합·제조공법에서 새로운 소구점을 찾습니다.'],
      ['message','맞춤 전략 제안','특허출원 방향과 마케팅 활용 방안을 설계합니다.'],
      ['document','출원 진행·자료 전달','협의한 출원을 진행하고 브랜드 활용 자료를 전달합니다.'],
    ] as [IconName,string,string][]).map(([icon,title,copy],i)=><li key={title}><span className="process-num">0{i+1}</span><Icon name={icon}/><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol><div className="process-action"><p>직접 특허 아이디어를 준비하실 필요 없습니다.</p><ConsultLink location="process">제품 링크로 상담 시작하기</ConsultLink></div></Reveal></div></section>

    <section id="deliverables" className="section deliverables-section" aria-labelledby="deliverables-title"><div className="container">
      <Reveal><div className="deliverables"><div><h3 id="deliverables-title">대표님 상품이 왜 다른지,<br/>눈에 보이는 근거로.</h3><p>특허출원 관련 자료와<br/>실제 기술 활용 사례를 확인해 보세요.</p><ConsultLink location="deliverables" tone="outline">우리 브랜드 패키지 상담</ConsultLink></div><ImageZoom className="deliverables-certificate" src={media.certificate} alt="로문 특허출원 결과물 예시" caption="실제 특허출원 자료"/></div></Reveal>
    </div></section>

    <section id="examples" className="section value-section"><div className="container"><Reveal><div className="section-heading centered"><Eyebrow>같은 제품, 달라지는 브랜드의 가치</Eyebrow><h2>광고와 상세페이지에서<br/><span className="marker">다른 이유를 보여주세요.</span></h2></div></Reveal><Reveal><Applications/></Reveal>
    </div></section>

    <section id="eligibility" className="section eligibility-section"><div className="container"><Reveal><div className="section-heading centered"><Eyebrow>대표님 제품도 시작할 수 있습니다</Eyebrow><h2>직접 만든 제품이 아니어도<br/><span className="marker">괜찮습니다.</span></h2><p>제품에서 특허출원으로 구체화할 수 있는 포인트를 발굴합니다.</p></div><div className="eligibility-types">{(['ODM·OEM','사입','위탁판매','병행수입']).map((type,index)=><div key={type}><Icon name={(['flask','package','layers','brand'] as IconName[])[index]}/><strong>{type}</strong></div>)}</div></Reveal></div></section>

    <section id="faq" className="section faq-section"><div className="container"><Reveal><div className="faq-layout"><div><Eyebrow>자주 묻는 질문</Eyebrow><h2>시작하기 전,<br/>궁금하신가요?</h2></div><div className="faq-list">{faq.map(item=><details key={item.question}><summary>{item.question}<Icon name="plus"/></summary><p>{item.answer}</p></details>)}</div></div></Reveal></div></section>

    <section id="results" className="section results-section"><div className="container"><Reveal><div className="section-heading centered"><Eyebrow>실제로 광고에 적용해 보았습니다</Eyebrow><h2>동일 제품, 동일 모델.<br/>딱 하나, <span className="marker">달라진 소구점.</span></h2></div></Reveal>
      <Reveal><div className="results-dashboard"><div className="results-chart"><div className="results-chart__title"><Icon name="chart"/><span>실제 광고 링크 클릭률</span></div><div className="chart-row chart-row--before"><span>활용 전</span><div className="chart-track"><div className="chart-bar chart-bar--before"/></div><strong><CountUp value={3.41} decimals={2} suffix="%"/></strong></div><div className="chart-row chart-row--after"><span>활용 후</span><div className="chart-track"><div className="chart-bar chart-bar--after"/></div><strong><CountUp value={16.10} decimals={2} suffix="%"/></strong></div></div><div className="results-multiplier"><strong><CountUp value={4.72} decimals={2}/><small>배</small></strong><span>새로운 소재에 반응한 소비자</span><svg className="result-spark" viewBox="0 0 90 90" fill="none" aria-hidden="true"><path d="M45 2v20M45 68v20M2 45h20M68 45h20M14 14l14 14M62 62l14 14M14 76l14-14M62 28l14-14" stroke="currentColor" strokeWidth="2"/></svg></div></div></Reveal>
      <Reveal><p className="results-case-note">광고 소재로 활용한 실제 고객사의 사례입니다.</p><details className="proof-source"><summary><Icon name="document"/>실제 광고 결과 원본 보기<Icon name="plus"/></summary><ImageZoom src={media.ctr} alt="실제 광고 링크 클릭률 3.41%와 16.10% 비교 자료"/></details><blockquote>제품을 바꾼 것이 아니라,<br/>제품을 바라보는 <span className="marker">‘관점’</span>을 바꿨습니다.</blockquote></Reveal>
    </div></section>

    <section id="apply" className="section final-section"><div className="container"><Reveal><div className="final-icon"><Icon name="spark"/></div><Eyebrow>다음은 대표님의 브랜드입니다</Eyebrow><h2>비슷해 보이는 제품에,<br/><span className="marker">특허출원이라는 차이를.</span></h2><p>제품명이나 판매 링크만 보내주세요.<br/>브랜드의 새로운 차별점, 로문이 함께 찾겠습니다.</p><ConsultLink location="final">우리 브랜드 특허 전략 상담하기</ConsultLink></Reveal></div></section>
  </main>
  <footer className="site-footer"><div className="container"><div className="footer-top"><a className="brand" href="#intro" aria-label="로문특허법률사무소 처음으로"><BrandLockup/></a><p>특허출원 기반<br/>전략형 IP 마케팅</p><a href="mailto:marketing@lawmun.com">marketing@lawmun.com</a></div><div className="footer-offices"><div><strong>선릉사무소</strong><p>서울특별시 강남구 테헤란로 52길6, 1408호</p><p>사업자등록번호 797-43-01231</p></div><div><strong>역삼사무소</strong><p>서울특별시 강남구 논현로 75길15, 501호</p><p>사업자등록번호 788-63-00861</p></div></div><div className="footer-bottom"><span>로문특허법률사무소 · 대표변리사 이원택, 김성현<br/>광고책임변리사: 이원택 변리사</span><span>© LAWMUN IP LAW FIRM. All rights reserved.</span></div></div></footer>
  <StickyConsult/>
</>;}
