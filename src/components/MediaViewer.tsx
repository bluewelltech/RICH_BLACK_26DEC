import { useEffect, useId, useRef, useState } from 'react';

export type MediaItem = { src: string; alt: string; label?: string };

function ExpandIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function MediaImage({ src, alt, enlarged = false, width, height }: { src: string; alt: string; enlarged?: boolean; width?: number; height?: number }) {
  const [failed, setFailed] = useState<string>();
  if (failed === src) return <span className="media-fallback" role="img" aria-label={alt}>
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><rect x="6" y="5" width="28" height="30" rx="4" stroke="currentColor" strokeWidth="1.5" /><path d="m9 29 8-9 6 5 5-7 5 7" stroke="currentColor" strokeWidth="1.5" /><circle cx="14" cy="13" r="2" fill="currentColor" /></svg>
    <strong>{alt}</strong><span>이미지를 불러오지 못했습니다.</span>
  </span>;
  return <img src={src} alt={alt} width={width} height={height} loading={enlarged ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(src)} />;
}

export function ImageZoom({ src, alt, caption, className = '' }: { src: string; alt: string; caption?: string; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const modal = dialog.current;
    if (!open || !modal) return;
    if (!modal.open) modal.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
      if (modal.open) modal.close();
      trigger.current?.focus({ preventScroll: true });
    };
  }, [open]);

  return <figure className={`image-zoom${className ? ` ${className}` : ''}`}>
    <button ref={trigger} type="button" className="image-zoom__trigger" aria-haspopup="dialog" aria-label={`${alt} 크게 보기`} onClick={() => setOpen(true)}>
      <MediaImage src={src} alt={alt} />
      <span className="image-zoom__hint"><ExpandIcon /><span>크게 보기</span></span>
    </button>
    {caption && <figcaption>{caption}</figcaption>}
    <dialog ref={dialog} className="media-dialog" aria-labelledby={titleId} onClose={() => setOpen(false)}
      onClick={event => { if (event.target === event.currentTarget) setOpen(false); }}>
      <div className="media-dialog__surface">
        <header className="media-dialog__header"><p id={titleId}>{alt}</p>
          <button type="button" className="media-dialog__close" aria-label="이미지 닫기" onClick={() => setOpen(false)}>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
          </button>
        </header>
        <div className="media-dialog__content">{open && <MediaImage src={src} alt={alt} enlarged />}</div>
        <p className="media-dialog__caption">{caption ?? '원본 자료를 확대하여 확인하세요.'}</p>
      </div>
    </dialog>
  </figure>;
}

export function MediaGallery({ items, label, className = '' }: { items: MediaItem[]; label: string; className?: string }) {
  const [index, setIndex] = useState(0);
  const viewportId = useId();
  if (!items.length) return null;
  const current = Math.min(index, items.length - 1);
  const item = items[current];
  const move = (direction: number) => setIndex(value => Math.max(0, Math.min(items.length - 1, value + direction)));

  return <div className={`media-gallery${className ? ` ${className}` : ''}`} role="region" aria-roledescription="캐러셀" aria-label={label}>
    <div className="media-gallery__heading"><p>{label}</p><div className="media-gallery__controls">
      <span className="media-gallery__count" aria-live="polite"><strong>{current + 1}</strong><span> / {items.length}</span></span>
      <button type="button" aria-label={`${label} 이전 이미지`} aria-controls={viewportId} disabled={current === 0} onClick={() => move(-1)}>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14 6-6 6 6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <button type="button" aria-label={`${label} 다음 이미지`} aria-controls={viewportId} disabled={current === items.length - 1} onClick={() => move(1)}>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m10 6 6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </div></div>
    <div id={viewportId} className="media-gallery__viewport" tabIndex={0} aria-label={`${label} ${current + 1}/${items.length}. 좌우 방향키로 이미지 이동`}
      onKeyDown={event => {
        if (event.target !== event.currentTarget) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1); }
      }}>
      <ImageZoom key={item.src} src={item.src} alt={item.alt} caption={item.label} />
    </div>
  </div>;
}
