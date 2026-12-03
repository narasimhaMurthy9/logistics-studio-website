import { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';

const WORD_1 = 'LOGISTICS'.split('');
const WORD_2 = 'STUDIO'.split('');

export function FooterPhysics() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const width = wrap.clientWidth || 1280;
    const height = wrap.clientHeight || 420;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const engine = Matter.Engine.create({ gravity: { x: 0, y: 0.95, scale: 0.001 } });
    const world = engine.world;

    const ground = Matter.Bodies.rectangle(width / 2, height + 25, width + 100, 50, { isStatic: true, friction: 0.8 });
    const leftWall = Matter.Bodies.rectangle(-25, height / 2, 50, height * 3, { isStatic: true });
    const rightWall = Matter.Bodies.rectangle(width + 25, height / 2, 50, height * 3, { isStatic: true });
    Matter.Composite.add(world, [ground, leftWall, rightWall]);

    const allLetters = [...WORD_1, ...WORD_2];
    const total = allLetters.length;
    const blockSize = Math.max(40, Math.min(78, Math.floor((width - 80) / total)));
    const stepX = (width - 80) / total;
    const startX = 40 + stepX / 2;

    const items: { body: Matter.Body; char: string; isOrange: boolean; size: number }[] = [];
    const timers: number[] = [];

    allLetters.forEach((char, i) => {
      const id = window.setTimeout(() => {
        const isOrange = i >= WORD_1.length;
        const body = Matter.Bodies.rectangle(
          startX + i * stepX,
          -blockSize - (i % 3) * 24,
          blockSize * 0.86,
          blockSize * 0.96,
          {
            restitution: 0.35,
            friction: 0.75,
            frictionAir: 0.02,
            density: 0.003,
            angle: (Math.random() - 0.5) * 0.25,
          }
        );
        Matter.Composite.add(world, body);
        items.push({ body, char, isOrange, size: blockSize });
      }, i * 75);
      timers.push(id);
    });

    const runner = Matter.Runner.create();
    Matter.Runner.run(runner, engine);

    let rafId = 0;
    const renderFrame = () => {
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      for (const item of items) {
        const { x, y } = item.body.position;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(item.body.angle);

        ctx.fillStyle = item.isOrange ? 'rgba(242, 101, 47, 0.14)' : 'rgba(19, 104, 246, 0.14)';
        ctx.strokeStyle = item.isOrange ? 'rgba(242, 101, 47, 0.28)' : 'rgba(255, 255, 255, 0.16)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(-item.size * 0.43, -item.size * 0.48, item.size * 0.86, item.size * 0.96, 10);
        ctx.fill();
        ctx.stroke();

        ctx.font = `700 ${Math.round(item.size * 0.58)}px Poppins, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = item.isOrange ? 'rgba(242, 101, 47, 0.42)' : 'rgba(255, 255, 255, 0.24)';
        ctx.fillText(item.char, 0, 2);
        ctx.restore();
      }

      ctx.restore();
      rafId = requestAnimationFrame(renderFrame);
    };
    rafId = requestAnimationFrame(renderFrame);

    return () => {
      timers.forEach((id) => clearTimeout(id));
      cancelAnimationFrame(rafId);
      Matter.Runner.stop(runner);
      Matter.World.clear(world, false);
      Matter.Engine.clear(engine);
    };
  }, [inView]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      <canvas ref={canvasRef} />
    </div>
  );
}
