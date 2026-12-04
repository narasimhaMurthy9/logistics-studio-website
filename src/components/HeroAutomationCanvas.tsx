import { useEffect, useRef } from 'react';

interface NetNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  pulse: number;
  isAccent: boolean;
}

export function HeroAutomationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    resize();

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const nodes: NetNode[] = Array.from({ length: 90 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0004,
      vy: (Math.random() - 0.5) * 0.00035,
      r: 1.2 + Math.random() * 2.1,
      pulse: Math.random() * Math.PI * 2,
      isAccent: Math.random() > 0.84,
    }));

    let mouseX = -1;
    let mouseY = -1;

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = (e.clientX - rect.left) / Math.max(1, rect.width);
      mouseY = (e.clientY - rect.top) / Math.max(1, rect.height);
    };
    const onMouseLeave = () => {
      mouseX = -1;
      mouseY = -1;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave, { passive: true });

    let tick = 0;
    let rafId = 0;

    const render = () => {
      tick += 1;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const isCompact = width < 768;
      const maxDist = isCompact ? 110 : 155;
      const cursorDist = 180;

      // Update positions
      for (const n of nodes) {
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > 1) n.vx *= -1;
          if (n.y < 0 || n.y > 1) n.vy *= -1;
        }
      }

      // Draw connecting lines between nearby dots
      ctx.lineWidth = 0.9;
      for (let i = 0; i < nodes.length; i++) {
        const ax = nodes[i].x * width;
        const ay = nodes[i].y * height;

        for (let j = i + 1; j < nodes.length; j++) {
          const bx = nodes[j].x * width;
          const by = nodes[j].y * height;
          const d = Math.hypot(ax - bx, ay - by);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * 0.18;
            ctx.strokeStyle = `rgba(19, 104, 246, ${alpha.toFixed(2)})`;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }

        // Interactive cursor connections
        if (mouseX >= 0 && mouseY >= 0) {
          const mx = mouseX * width;
          const my = mouseY * height;
          const dm = Math.hypot(ax - mx, ay - my);
          if (dm < cursorDist) {
            const alpha = (1 - dm / cursorDist) * 0.34;
            ctx.strokeStyle = `rgba(242, 101, 47, ${alpha.toFixed(2)})`;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(mx, my);
            ctx.stroke();
          }
        }
      }

      // Draw glowing brand-colored dots
      for (const n of nodes) {
        const nx = n.x * width;
        const ny = n.y * height;
        const tw = 0.6 + 0.4 * Math.sin(tick * 0.03 + n.pulse);

        if (n.isAccent) {
          ctx.fillStyle = `rgba(242, 101, 47, ${(0.16 * tw).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(nx, ny, n.r * 2.6, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(242, 101, 47, ${(0.72 * tw).toFixed(2)})`;
        } else {
          ctx.fillStyle = `rgba(19, 104, 246, ${(0.14 * tw).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(nx, ny, n.r * 2.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(0, 44, 160, ${(0.58 * tw).toFixed(2)})`;
        }

        ctx.beginPath();
        ctx.arc(nx, ny, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-globe-canvas" aria-hidden="true" />;
}
