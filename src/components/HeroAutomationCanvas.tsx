import { useEffect, useRef } from 'react';

type Vec3 = [number, number, number];

// Procedural multi-harmonic continental mask for realistic Earth landmasses
function isContinent(lat: number, lon: number): boolean {
  // Americas, Europe/Africa, Asia-Pacific approximation using spherical harmonics
  const n1 = Math.sin(lon * 1.4 + 0.6) * Math.cos(lat * 1.5 - 0.2);
  const n2 = 0.55 * Math.sin(lon * 2.8 - 1.1) * Math.sin(lat * 2.4 + 0.4);
  const n3 = 0.32 * Math.cos(lon * 4.9 + lat * 3.7);
  const n4 = 0.18 * Math.sin(lon * 8.1 - lat * 6.2);
  // Polar cap suppression except Greenland/north
  const polarFade = Math.abs(lat) > 1.28 ? -0.5 : 0;
  return n1 + n2 + n3 + n4 + polarFade > 0.12;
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

    // 1. Dense surface points for continents
    const landPoints: Vec3[] = [];
    const totalSamples = 3200;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < totalSamples; i++) {
      const y = 1 - (i / (totalSamples - 1)) * 2;
      const rAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * rAtY;
      const z = Math.sin(theta) * rAtY;
      const lat = Math.asin(Math.max(-1, Math.min(1, y)));
      const lon = Math.atan2(z, x);
      if (isContinent(lat, lon)) {
        landPoints.push([x, y, z]);
      }
    }

    // 2. Outer polygonal geodesic wireframe cage around the globe
    const cageVerts: Vec3[] = [];
    const cageSamples = 42;
    for (let i = 0; i < cageSamples; i++) {
      const y = 1 - (i / (cageSamples - 1)) * 2;
      const rAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      cageVerts.push([Math.cos(theta) * rAtY, y, Math.sin(theta) * rAtY]);
    }
    const cageEdges: [number, number][] = [];
    for (let i = 0; i < cageVerts.length; i++) {
      for (let j = i + 1; j < cageVerts.length; j++) {
        const d = Math.hypot(
          cageVerts[i][0] - cageVerts[j][0],
          cageVerts[i][1] - cageVerts[j][1],
          cageVerts[i][2] - cageVerts[j][2]
        );
        if (d < 0.78) {
          cageEdges.push([i, j]);
        }
      }
    }

    // 3. Ambient floating dots around the right/sky
    const ambientDots = Array.from({ length: 75 }, () => ({
      x: 0.35 + Math.random() * 0.65,
      y: Math.random(),
      r: 0.8 + Math.random() * 1.6,
      alpha: 0.2 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: (Math.random() - 0.5) * 0.00018,
    }));

    let startTime = performance.now();
    let lastTime = startTime;
    let rafId = 0;

    const rotateY = ([x, y, z]: Vec3, a: number): Vec3 => {
      const c = Math.cos(a);
      const s = Math.sin(a);
      return [x * c - z * s, y, x * s + z * c];
    };

    const rotateX = ([x, y, z]: Vec3, a: number): Vec3 => {
      const c = Math.cos(a);
      const s = Math.sin(a);
      return [x, y * c - z * s, y * s + z * c];
    };

    const render = (now: number) => {
      const elapsedSec = (now - startTime) * 0.001;
      const dt = Math.min(0.05, (now - lastTime) * 0.001);
      lastTime = now;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const isCompact = width < 768;
      const globeR = isCompact
        ? Math.min(width * 0.45, 220)
        : Math.min(Math.max(width * 0.28, 260), 400);
      const cx = isCompact ? width * 0.72 : width * 0.78;
      const cy = isCompact ? height * 0.6 : height * 0.54;

      // Smooth, clearly visible 360-degree clockwise continuous rotation
      const yaw = prefersReducedMotion ? -0.35 : -0.75 - elapsedSec * 0.09;
      const pitch = 0.24;

      // 1. Deep blue atmospheric aura behind the globe
      const aura = ctx.createRadialGradient(cx, cy, globeR * 0.55, cx, cy, globeR * 1.45);
      aura.addColorStop(0, 'rgba(19, 104, 246, 0.34)');
      aura.addColorStop(0.55, 'rgba(19, 104, 246, 0.12)');
      aura.addColorStop(1, 'rgba(6, 21, 63, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, globeR * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // 2. Globe Ocean Sphere
      const sphereGrad = ctx.createRadialGradient(
        cx - globeR * 0.3,
        cy - globeR * 0.25,
        globeR * 0.1,
        cx,
        cy,
        globeR
      );
      sphereGrad.addColorStop(0, '#0f3c9c');
      sphereGrad.addColorStop(0.55, '#092469');
      sphereGrad.addColorStop(1, '#05143d');
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, globeR, 0, Math.PI * 2);
      ctx.fill();

      // Subtle rim light on sphere edge
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.32)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, globeR, 0, Math.PI * 2);
      ctx.stroke();

      // 3. Glowing Continent Landmasses (front hemisphere)
      for (const pt of landPoints) {
        const r = rotateX(rotateY(pt, yaw), pitch);
        if (r[2] < 0) continue;

        const depth = r[2]; // 0..1
        const sx = cx + r[0] * globeR;
        const sy = cy - r[1] * globeR;
        const alpha = 0.22 + depth * 0.62;
        ctx.fillStyle = `rgba(56, 152, 255, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.4 + depth * 1.35, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Outer Polygonal Geodesic Wireframe Mesh
      const cageR = globeR * 1.1;
      const projCage = cageVerts.map((v) => {
        const r = rotateX(rotateY(v, yaw * 0.85), pitch);
        return {
          sx: cx + r[0] * cageR,
          sy: cy - r[1] * cageR,
          z: r[2],
        };
      });

      ctx.lineWidth = 0.8;
      for (const [i, j] of cageEdges) {
        const a = projCage[i];
        const b = projCage[j];
        if (a.z < -0.25 && b.z < -0.25) continue;
        // Fade out lines near the globe center so the play badge stays clean & uncluttered
        const midX = (a.sx + b.sx) * 0.5;
        const midY = (a.sy + b.sy) * 0.5;
        const distFromCenter = Math.hypot(midX - cx, midY - cy);
        const centerFade = Math.max(0.15, Math.min(1, (distFromCenter - 55) / 85));
        const avgZ = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.04, Math.min(0.22, (avgZ + 0.4) * 0.16)) * centerFade;
        ctx.strokeStyle = `rgba(96, 185, 255, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }

      // Glowing vertices on the wireframe cage
      for (const v of projCage) {
        if (v.z < -0.15) continue;
        const alpha = Math.max(0.2, Math.min(0.9, (v.z + 0.3) * 0.65));
        ctx.fillStyle = `rgba(147, 215, 255, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(v.sx, v.sy, 2.1, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Ambient floating dots
      for (const d of ambientDots) {
        if (!prefersReducedMotion) {
          d.x += d.vx * dt * 4;
          d.y += d.vy * dt * 4;
          if (d.x < 0.35 || d.x > 1) d.vx *= -1;
          if (d.y < 0 || d.y > 1) d.vy *= -1;
        }
        const tw = 0.6 + 0.4 * Math.sin(elapsedSec * 0.25 + d.phase);
        ctx.fillStyle = `rgba(147, 197, 253, ${(d.alpha * tw).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(d.x * width, d.y * height, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-globe-canvas" aria-hidden="true" />;
}
