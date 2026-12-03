'use client';

import { useEffect, useRef } from 'react';

export default function ReferencePageContent({ html }: { html: string }) {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const videos = mainRef.current?.querySelectorAll<HTMLVideoElement>('video[autoplay]');
    let active = true;

    videos?.forEach((video) => {
      video.muted = true;
      void video.play().catch((error: unknown) => {
        if (!active) return;
        console.error('Unable to autoplay reference video:', video.currentSrc, error);
        video.controls = true;
      });
    });

    return () => {
      active = false;
      videos?.forEach((video) => video.pause());
    };
  }, [html]);

  return (
    <main
      ref={mainRef}
      className="reference-example dt-page"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
