import pages from '@/app/reference-content/pages.json';
import '@/app/reference-content/reference.css';
import ReferencePageContent from '@/app/components/ReferencePageContent';

type ReferencePageName = keyof typeof pages;

const routes: Record<string, string> = {
  '/homepage-mock.html': '/',
  '/homepage-mock.html#contact': '/contact',
  '/services/index.html': '/services',
  '/services/physical-ai.html': '/physical-ai',
  '/services/manufacturing-operation.html': '/manufacturing-operation',
  '/solutions/index.html': '/solutions',
  '/solutions/domain-twin.html': '/ai-prediction-optimization',
  '/solutions/dockita.html': '/docKITA',
  '/solutions/secure-port-access.html': '/cyber-security',
  '/solutions/ai-application-customization.html': '/ai-application-customize',
};

const sectionAliases: Partial<Record<ReferencePageName, Record<string, string>>> = {
  dockita: { signature: 'signature-approval' },
  'secure-port-access': { how: 'how-it-works' },
  'ai-application-customization': { build: 'see-understand-act' },
};

const heroVideos: Partial<Record<ReferencePageName, { src: string; label: string;  }>> = {
  'physical-ai': {
    src: '/videos/16389256_3840_2160_25fps_detections.mp4',
    label: 'Physical AI drone inspection video',
    
  },
  'ai-application-customization': {
    src: '/videos/135892-764370835_medium_detections.mp4',
    label: 'AI application customization video',
     
  },
};

export default function ReferencePage({
  name,
  language,
}: {
  name: ReferencePageName;
  language: string;
}) {
  const directory = name === 'services' || name === 'physical-ai' || name === 'manufacturing-operation'
    ? 'services'
    : 'solutions';
  const base = `https://reference.invalid/${directory}/index.html`;
  let html = pages[name].replaceAll('https://www.ashisuto-tech.com/images/', '/images/').replace(/\b(href|src)="([^"]+)"/g, (original, attribute: string, value: string) => {
    if (value.startsWith('#')) return original;
    const url = new URL(value, base);
    if (url.origin === 'https://www.ashisuto-tech.com' && url.pathname.startsWith('/videos/')) {
      return `${attribute}="${url.pathname}"`;
    }
    if (url.origin !== 'https://reference.invalid') return original;
    if (url.pathname.startsWith('/assets/')) {
      return `${attribute}="/reference-assets/${url.pathname.slice('/assets/'.length)}"`;
    }
    if (url.pathname === '/solutions/find.html') {
      return `${attribute}="https://find.ashisuto-tech.com/"`;
    }
    const route = routes[url.pathname + url.hash];
    if (!route) throw new Error(`Unknown reference link: ${value} on ${name}`);
    return `${attribute}="/${language}${route}"`;
  });

  const heroVideo = heroVideos[name];
  if (heroVideo) {
    const visualStart = html.indexOf('<div class="ac-vis"');
    const captionStart = html.indexOf('<p class="dt-shot-cap">Illustrative example:', visualStart);
    const captionEnd = html.indexOf('</p>', captionStart);
    const visualEnd = html.indexOf('</div>', captionEnd);

    if (visualStart < 0 || captionStart < 0 || captionEnd < 0 || visualEnd < 0) {
      throw new Error(`Could not find the expected hero illustration on ${name}`);
    }

    const video = `<div class="ac-vis ac-video"><video autoplay muted loop playsinline preload="auto" aria-label="${heroVideo.label}"><source src="${heroVideo.src}" type="video/mp4"></video></div>`;

    html = `${html.slice(0, visualStart)}${video}${html.slice(visualEnd + '</div>'.length)}`;
  }

  for (const [id, alias] of Object.entries(sectionAliases[name] ?? {})) {
    html = html.replace(`id="${id}"`, `id="${id}" data-legacy-anchor="${alias}"`);
    html = html.replace(
      new RegExp(`(<section\\b[^>]*id="${id}"[^>]*>)`),
      `$1<span id="${alias}" class="reference-anchor"></span>`,
    );
  }

  return <ReferencePageContent html={html} />;
}
