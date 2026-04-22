'use client';
import { useEffect, useRef } from 'react';
import { initCursor } from '@/lib/cursor';

export default function CursorCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const cleanup = initCursor(ref.current);
    return cleanup;
  }, []);

  return <canvas id="cursor-canvas" ref={ref} />;
}
