"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const STORAGE_KEY = "snow-fx-enabled";

type Particle = {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  alpha: number;
};

function createParticle(width: number, height: number): Particle {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 2.2 + 0.5,
    speedY: Math.random() * 1.2 + 0.25,
    speedX: (Math.random() - 0.5) * 0.4,
    alpha: Math.random() * 0.45 + 0.28
  };
}

export function SnowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [enabled, setEnabled] = useState(true);

  const shouldAnimate = useMemo(() => mounted && enabled && !reducedMotion, [enabled, mounted, reducedMotion]);

  useEffect(() => {
    setMounted(true);

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMediaChange = () => setReducedMotion(media.matches);
    setReducedMotion(media.matches);

    media.addEventListener("change", onMediaChange);

    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "off") {
      setEnabled(false);
    }
    if (saved === "on") {
      setEnabled(true);
    }

    return () => {
      media.removeEventListener("change", onMediaChange);
    };
  }, []);

  useEffect(() => {
    if (!mounted) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    let rafId = 0;
    let particles: Particle[] = [];

    const resize = () => {
      const pixelRatio = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const count = reducedMotion ? 0 : width < 768 ? 45 : 90;
      particles = Array.from({ length: count }, () => createParticle(width, height));
    };

    resize();
    window.addEventListener("resize", resize);

    if (!shouldAnimate) {
      context.clearRect(0, 0, canvas.width, canvas.height);
      return () => {
        window.removeEventListener("resize", resize);
      };
    }

    const animate = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      context.clearRect(0, 0, width, height);
      for (const particle of particles) {
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        if (particle.y > height + particle.radius) {
          particle.y = -particle.radius;
          particle.x = Math.random() * width;
        }

        if (particle.x > width + particle.radius) {
          particle.x = -particle.radius;
        }

        if (particle.x < -particle.radius) {
          particle.x = width + particle.radius;
        }

        context.beginPath();
        context.fillStyle = `rgba(246,247,251,${particle.alpha})`;
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [mounted, reducedMotion, shouldAnimate]);

  const toggle = () => {
    setEnabled((prev) => {
      const next = !prev;
      window.localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
      return next;
    });
  };

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-10" />
      <button
        type="button"
        onClick={toggle}
        className="focus-ring fixed right-4 top-4 z-40 rounded-full border-[3px] border-ink bg-surface px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-ink shadow-[4px_4px_0_var(--color-ink)] transition hover:-translate-y-0.5"
        aria-pressed={enabled}
      >
        Snow FX {enabled ? "ON" : "OFF"}
      </button>
    </>
  );
}
