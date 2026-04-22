'use client';
import { useEffect, useRef } from 'react';
import { initHeroScene } from '@/lib/hero-scene';

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const cleanup = initHeroScene(canvasRef.current);

    function onVariantChange(e: Event) {
      const v = (e as CustomEvent<string>).detail;
      if (typeof window !== 'undefined' && (window as any).setHeroVariant) {
        (window as any).setHeroVariant(v);
      }
    }
    window.addEventListener('heroVariantChange', onVariantChange);

    return () => {
      cleanup();
      window.removeEventListener('heroVariantChange', onVariantChange);
    };
  }, []);

  return (
    <section className="hero">
      <canvas id="hero-canvas" ref={canvasRef}></canvas>
      <div className="hero-meta">
        <div>LOC / <span className="val">MUMBAI, IN</span></div>
        <div>ROLE / <span className="val">FULL-STACK DEV</span></div>
        <div>FOCUS / <span className="val">REACT · NEXT · NESTJS</span></div>
        <div>STATUS / <span className="val" style={{ color: 'var(--amber)' }}>● AVAILABLE</span></div>
      </div>
      <div className="hero-content">
        <h1 className="hero-title">
          <div className="line"><span>Subramanyam</span></div>
          <div className="line"><span>Reddy<span style={{ color: 'var(--amber)', fontStyle: 'italic', fontWeight: 400 }}>.</span></span></div>
          <div className="line"><span style={{ fontSize: '0.42em', letterSpacing: '0.04em', fontWeight: 400 }}>Full-stack developer</span></div>
        </h1>
        <div className="hero-subline">
          <p className="hero-tagline">Frontend-focused full-stack engineer shipping <strong>production React &amp; Next.js</strong> apps serving <strong>lakhs of users</strong>. I build end-to-end — from design phase through backend architecture to deploy.</p>
          <div className="hero-stats">
            <div className="stat"><div className="stat-val">1L+</div><div className="stat-lbl">Runners served</div></div>
            <div className="stat"><div className="stat-val">50+</div><div className="stat-lbl">Venues onboard</div></div>
            <div className="stat"><div className="stat-val">~2s</div><div className="stat-lbl">Avg page load</div></div>
            <div className="stat"><div className="stat-val">3</div><div className="stat-lbl">Products shipped</div></div>
          </div>
        </div>
      </div>
      <div className="scroll-hint">
        <span>SCROLL</span>
        <div className="bar"></div>
      </div>
    </section>
  );
}
