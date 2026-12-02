"use client";

import * as React from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseSpeed: number;
  length: number;
  color: string;
  alpha: number;
}

const PALETTE = [
  "#E5231B", // HotShare red accent
  "#FF7A1A", // HotShare warm orange accent
  "#A1A1AA", // Neutral zinc
  "#D4D4D8", // Light zinc
];

export function CursorParticles() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const particles: Particle[] = [];
    const COUNT = 115;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initParticles = () => {
      particles.length = 0;
      for (let i = 0; i < COUNT; i++) {
        const angle = Math.random() * Math.PI * 2;
        const baseSpeed = 0.35 + Math.random() * 0.55;
        const isAccent = Math.random() < 0.42;
        const color = isAccent
          ? PALETTE[Math.floor(Math.random() * 2)]
          : PALETTE[2 + Math.floor(Math.random() * 2)];
        particles.push({
          x: Math.random() * (width || 1200),
          y: Math.random() * (height || 700),
          vx: Math.cos(angle) * baseSpeed,
          vy: Math.sin(angle) * baseSpeed,
          baseSpeed,
          length: 4 + Math.random() * 5,
          color,
          alpha: isAccent ? 0.65 + Math.random() * 0.25 : 0.35 + Math.random() * 0.25,
        });
      }
    };

    resize();
    initParticles();

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= width && y >= 0 && y <= height) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // School-of-fish steering toward/around cursor
        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy);

          if (dist > 1 && dist < 320) {
            const nx = dx / dist;
            const ny = dy / dist;

            if (dist > 85) {
              // Gently swim toward cursor neighborhood with slight swirl
              const swirlX = -ny * 0.045;
              const swirlY = nx * 0.045;
              p.vx += nx * 0.065 + swirlX;
              p.vy += ny * 0.065 + swirlY;
            } else {
              // Soft personal-space repulsion + tangential flow like fish schooling
              const repel = (85 - dist) / 85;
              p.vx -= nx * repel * 0.14 - ny * 0.08;
              p.vy -= ny * repel * 0.14 + nx * 0.08;
            }
          }
        }

        // Subtle organic wandering
        p.vx += (Math.random() - 0.5) * 0.02;
        p.vy += (Math.random() - 0.5) * 0.02;

        // Clamp speed smoothly toward natural cruise speed
        const speed = Math.hypot(p.vx, p.vy) || 0.001;
        const maxSpeed = pointer.active ? 2.6 : 1.1;
        const targetSpeed = Math.min(Math.max(speed, p.baseSpeed), maxSpeed);
        p.vx = (p.vx / speed) * (speed * 0.96 + targetSpeed * 0.04);
        p.vy = (p.vy / speed) * (speed * 0.96 + targetSpeed * 0.04);

        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges seamlessly
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        // Draw crisp oriented dash aligned with swim direction
        const angle = Math.atan2(p.vy, p.vx);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(angle);
        ctx.globalAlpha = p.alpha;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-p.length * 0.5, 0);
        ctx.lineTo(p.length * 0.5, 0);
        ctx.stroke();
        ctx.restore();
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
