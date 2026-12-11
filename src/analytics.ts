type MetaPixel = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[][];
  push?: MetaPixel;
  loaded?: boolean;
  version?: string;
};

declare global {
  interface Window {
    fbq?: MetaPixel;
    _fbq?: MetaPixel;
  }
}

const PIXEL_ID = '934398425706152';
let initialized = false;

/** Preserve the existing production pixel without collecting development/preview visits. */
export function initAnalytics() {
  if (typeof window === 'undefined' || initialized || import.meta.env.DEV) return;
  const host = window.location.hostname;
  if (host === 'localhost' || host === '127.0.0.1' || host === '[::1]' || host.endsWith('.chatgpt.site')) return;
  initialized = true;
  if (!window.fbq) {
    const pixel: MetaPixel = (...args: unknown[]) => {
      if (pixel.callMethod) pixel.callMethod(...args);
      else pixel.queue?.push(args);
    };
    pixel.queue = [];
    pixel.push = pixel;
    pixel.loaded = true;
    pixel.version = '2.0';
    window.fbq = pixel;
    window._fbq ??= pixel;
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
  }
  window.fbq('init', PIXEL_ID);
  window.fbq('track', 'PageView');
}

/** A click is interest, not a completed lead. Lead belongs to verified form submission. */
export function trackConsultClick(placement: string) {
  if (typeof window === 'undefined') return;
  window.fbq?.('trackCustom', 'ConsultClick', { placement });
}
