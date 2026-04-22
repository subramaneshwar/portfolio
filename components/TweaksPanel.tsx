'use client';
import { useEffect, useState } from 'react';

const SWATCHES = ['#ff6b1a', '#4de5e2', '#b5ff3e', '#ff4d6d', '#a78bfa'];
const VARIANTS = [
  { key: 'crystal', label: 'Crystal Shards' },
  { key: 'liquid', label: 'Liquid Chrome' },
  { key: 'grid', label: 'Cyber Grid' },
  { key: 'knot', label: 'Torus Knot' },
];

function persist(edits: Record<string, unknown>) {
  try {
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits }, '*');
  } catch {}
}

export default function TweaksPanel() {
  const [open, setOpen] = useState(false);
  const [accent, setAccent] = useState('#ff6b1a');
  const [grain, setGrain] = useState(8);
  const [variant, setVariant] = useState('crystal');

  useEffect(() => {
    document.documentElement.style.setProperty('--amber', accent);
    persist({ accent });
  }, [accent]);

  useEffect(() => {
    const op = Math.max(0, Math.min(0.3, grain / 100));
    const prev = document.getElementById('grain-style');
    if (prev) prev.remove();
    const style = document.createElement('style');
    style.id = 'grain-style';
    style.textContent = `body::before { opacity: ${op} !important; }`;
    document.head.appendChild(style);
    persist({ grain });
  }, [grain]);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('heroVariantChange', { detail: variant }));
  }, [variant]);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      const d = e.data || {};
      if (d.type === '__activate_edit_mode') setOpen(true);
      if (d.type === '__deactivate_edit_mode') setOpen(false);
    }
    window.addEventListener('message', onMessage);
    try { window.parent.postMessage({ type: '__edit_mode_available' }, '*'); } catch {}
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <div className={`tweaks${open ? ' open' : ''}`} id="tweaks">
      <div className="tweaks-title">Tweaks <span style={{ color: 'var(--ink-dim)' }}>v1</span></div>
      <div className="tweak-row">
        <label>Accent color</label>
        <div className="tweak-swatches" id="swatches">
          {SWATCHES.map((c) => (
            <div
              key={c}
              className={`swatch${accent === c ? ' active' : ''}`}
              data-color={c}
              style={{ background: c }}
              onClick={() => setAccent(c)}
            />
          ))}
        </div>
      </div>
      <div className="tweak-row">
        <label>Grain intensity</label>
        <input
          type="range"
          id="grain-range"
          min={0}
          max={20}
          value={grain}
          onChange={(e) => setGrain(+e.target.value)}
        />
      </div>
      <div className="tweak-row">
        <label>Hero variant</label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {VARIANTS.map((v) => (
            <button
              key={v.key}
              className="tweak-btn hv-btn"
              data-variant={v.key}
              data-hover=""
              style={
                variant === v.key
                  ? { background: 'var(--amber)', color: '#0a0a0a' }
                  : {}
              }
              onClick={() => setVariant(v.key)}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
