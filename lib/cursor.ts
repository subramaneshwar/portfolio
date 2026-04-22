// === 3D Cursor — floating glass orb with trail and reactive morph ===

interface MouseState {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
}

interface TrailPoint {
  x: number;
  y: number;
}

export function initCursor(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  function resize(): void {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  // State
  const mouse: MouseState = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    tx: window.innerWidth / 2,
    ty: window.innerHeight / 2,
    vx: 0,
    vy: 0,
  };
  let down = false;
  let hoverMode: 'default' | 'link' | 'text' = 'default';

  // Trail particles
  const trail: TrailPoint[] = [];
  const TRAIL_LEN = 14;
  for (let i = 0; i < TRAIL_LEN; i++) trail.push({ x: mouse.x, y: mouse.y });

  function onPointerMove(e: PointerEvent): void {
    mouse.tx = e.clientX;
    mouse.ty = e.clientY;

    // Detect hover target
    const el = document.elementFromPoint(e.clientX, e.clientY);
    if (!el) { hoverMode = 'default'; return; }
    const tag = el.tagName;
    if (el.closest('a, button, .work-item, .chip-sug, .swatch, .stack-cat, .contact-link, [data-hover]')) {
      hoverMode = 'link';
    } else if (tag === 'INPUT' || tag === 'TEXTAREA' || el.closest('input, textarea, [contenteditable]')) {
      hoverMode = 'text';
    } else {
      hoverMode = 'default';
    }
  }
  function onPointerDown(): void { down = true; }
  function onPointerUp(): void { down = false; }
  function onPointerLeave(): void { hoverMode = 'default'; }

  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointerleave', onPointerLeave);

  // Render orb using layered radial gradients (fake 3D glass sphere)
  function drawOrb(x: number, y: number, size: number, colorA: string, colorB: string, phase: number): void {
    // Outer glow
    const glowR = size * 2.8;
    const glow = ctx.createRadialGradient(x, y, 0, x, y, glowR);
    glow.addColorStop(0, colorA + '55');
    glow.addColorStop(0.4, colorA + '22');
    glow.addColorStop(1, colorA + '00');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, glowR, 0, Math.PI * 2);
    ctx.fill();

    // Glass sphere body — radial gradient with offset to fake 3D lighting
    const lightX = x - size * 0.3;
    const lightY = y - size * 0.4;
    const body = ctx.createRadialGradient(lightX, lightY, 0, x, y, size);
    body.addColorStop(0, colorB);
    body.addColorStop(0.3, colorA);
    body.addColorStop(0.75, '#1a1a22');
    body.addColorStop(1, '#05050a');
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();

    // Rim light (opposite side)
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.clip();
    const rim = ctx.createRadialGradient(x + size * 0.5, y + size * 0.5, size * 0.3, x + size * 0.5, y + size * 0.5, size * 1.1);
    rim.addColorStop(0, 'transparent');
    rim.addColorStop(0.7, 'transparent');
    rim.addColorStop(1, colorA + 'cc');
    ctx.fillStyle = rim;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Specular highlight (top-left)
    const spec = ctx.createRadialGradient(lightX, lightY, 0, lightX, lightY, size * 0.6);
    spec.addColorStop(0, 'rgba(255,255,255,0.9)');
    spec.addColorStop(0.4, 'rgba(255,255,255,0.15)');
    spec.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = spec;
    ctx.beginPath();
    ctx.arc(lightX, lightY, size * 0.6, 0, Math.PI * 2);
    ctx.fill();

    // Rotating inner ring — gives "3D" spin feel
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(phase);
    ctx.strokeStyle = colorA + '88';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.72, size * 0.25, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-phase * 0.6);
    ctx.strokeStyle = colorB + '66';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.78, size * 0.3, Math.PI / 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  let phase = 0;
  let sizeAnim = 1;
  let rafId: number;

  function loop(): void {
    phase += 0.02;

    // Spring lerp for cursor
    const ease = 0.18;
    mouse.x += (mouse.tx - mouse.x) * ease;
    mouse.y += (mouse.ty - mouse.y) * ease;
    mouse.vx = mouse.tx - mouse.x;
    mouse.vy = mouse.ty - mouse.y;

    // Shift trail
    trail.unshift({ x: mouse.x, y: mouse.y });
    trail.pop();

    // Clear
    ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

    // Target size based on mode
    let targetSize = 10;
    let colorA = '#ff6b1a';
    let colorB = '#ffab6b';
    if (hoverMode === 'link') {
      targetSize = 22;
      colorA = '#ff6b1a';
      colorB = '#4de5e2';
    } else if (hoverMode === 'text') {
      targetSize = 3;
      colorA = '#4de5e2';
      colorB = '#ffffff';
    }
    if (down) targetSize *= 0.7;
    sizeAnim += (targetSize - sizeAnim) * 0.22;

    // Draw trail as shrinking bloom
    for (let i = trail.length - 1; i >= 1; i--) {
      const t = 1 - i / trail.length;
      const p = trail[i];
      const r = sizeAnim * 0.3 * t;
      const alpha = Math.floor(t * 80).toString(16).padStart(2, '0');
      ctx.fillStyle = colorA + alpha;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Text caret mode: vertical line
    if (hoverMode === 'text') {
      ctx.save();
      ctx.strokeStyle = colorA;
      ctx.lineWidth = 1.5;
      ctx.shadowColor = colorA;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.moveTo(mouse.x, mouse.y - 12);
      ctx.lineTo(mouse.x, mouse.y + 12);
      ctx.stroke();
      ctx.restore();
    }

    drawOrb(mouse.x, mouse.y, sizeAnim, colorA, colorB, phase);

    // Hover mode: draw crosshair/label accent
    if (hoverMode === 'link') {
      ctx.save();
      ctx.strokeStyle = colorB + '88';
      ctx.lineWidth = 1;
      const r = sizeAnim + 14;
      const dashPhase = phase * 30;
      ctx.setLineDash([4, 6]);
      ctx.lineDashOffset = -dashPhase;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    rafId = requestAnimationFrame(loop);
  }
  loop();

  // Return cleanup function
  return function cleanup(): void {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointerleave', onPointerLeave);
  };
}
