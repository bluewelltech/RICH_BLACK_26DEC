export const CONSULT_URL = 'https://tally.so/r/ZjZ98a';
const localMedia = `${import.meta.env.BASE_URL}media/`;

export const heroImages = [
  { src: `${localMedia}hero-medical.png`, alt: '임상 데이터 광고 예시', label: '임상 데이터' },
  { src: `${localMedia}hero-before-after.png`, alt: '비포·애프터 광고 예시', label: '비포·애프터' },
  { src: `${localMedia}hero-shortform.png`, alt: '인플루언서 숏폼 광고 예시', label: '인플루언서 숏폼' },
];
export const patentImages = Array.from({ length: 5 }, (_, i) => ({
  src: `${localMedia}patent-${i + 1}.jpg`,
  alt: `고객사 실제 적용 사례 ${i + 1}`,
  label: '고객사 실제 적용 사례',
}));
export const media = {
  patentBrand: `${localMedia}patent-brand-synergy.png`,
  certificate: `${localMedia}certificate.png`,
  video: `${localMedia}ad-example.gif`,
  detail: `${localMedia}detail-example.png`,
  ctr: `${localMedia}ctr.png`,
};
