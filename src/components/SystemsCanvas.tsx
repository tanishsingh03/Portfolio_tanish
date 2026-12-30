import { useEffect, useRef } from 'react';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

export function SystemsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let animId = 0;
    const nodes: NodePoint[] = [];
    const ripples: Ripple[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const initNodes = () => {
      nodes.length = 0;
      const density = width < 768 ? 22 : 38;
      for (let i = 0; i < density; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          baseRadius: Math.random() * 1.4 + 1.1,
        });
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const isDark = () => document.documentElement.classList.contains('dark');

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const dark = isDark();
      const dotColor = dark ? 'rgba(161, 161, 170, 0.28)' : 'rgba(82, 82, 78, 0.22)';
      const lineRgb = dark ? '161, 161, 170' : '82, 82, 78';
      const accentRgb = dark ? '96, 165, 250' : '29, 78, 216';
      const connectDist = width < 768 ? 115 : 155;

      // Update nodes
      if (!prefersReduced) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 170 && dist > 1) {
              n.x += (dx / dist) * 0.14;
              n.y += (dy / dist) * 0.14;
            }
          }
        }
      }

      // Draw edges between nearby nodes
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < connectDist) {
            const baseAlpha = (1 - dist / connectDist) * (dark ? 0.14 : 0.11);
            let nearPointer = false;
            if (pointer.active) {
              const midX = (a.x + b.x) / 2;
              const midY = (a.y + b.y) / 2;
              nearPointer = Math.hypot(pointer.x - midX, pointer.y - midY) < 165;
            }
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = nearPointer
              ? `rgba(${accentRgb}, ${(1 - dist / connectDist) * 0.32})`
              : `rgba(${lineRgb}, ${baseAlpha})`;
            ctx.lineWidth = nearPointer ? 1.15 : 0.85;
            ctx.stroke();
          }
        }

        // Draw cursor link
        if (pointer.active) {
          const pDist = Math.hypot(pointer.x - a.x, pointer.y - a.y);
          if (pDist < 140) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${accentRgb}, ${(1 - pDist / 140) * 0.28})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw ripples on click
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 3.2;
        r.alpha -= 0.015;
        if (r.alpha <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${accentRgb}, ${r.alpha})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      // Draw nodes
      for (const n of nodes) {
        let highlighted = false;
        if (pointer.active && Math.hypot(pointer.x - n.x, pointer.y - n.y) < 130) {
          highlighted = true;
        }
        for (const r of ripples) {
          const rd = Math.abs(Math.hypot(r.x - n.x, r.y - n.y) - r.radius);
          if (rd < 24) highlighted = true;
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, highlighted ? n.baseRadius + 1.1 : n.baseRadius, 0, Math.PI * 2);
        ctx.fillStyle = highlighted ? `rgba(${accentRgb}, 0.72)` : dotColor;
        ctx.fill();
      }

      if (!prefersReduced) {
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handleMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      pointer.active = inside;
      if (inside) {
        pointer.x = event.clientX - rect.left;
        pointer.y = event.clientY - rect.top;
      }
    };

    const handleLeave = () => {
      pointer.active = false;
    };

    const handleClick = (event: MouseEvent) => {
      if (prefersReduced) return;
      const rect = canvas.getBoundingClientRect();
      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      ) {
        return;
      }
      ripples.push({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        radius: 6,
        alpha: 0.45,
      });
    };

    resize();
    drawFrame();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    window.addEventListener('click', handleClick);

    const observer = new MutationObserver(() => {
      if (prefersReduced) drawFrame();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      window.removeEventListener('click', handleClick);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
