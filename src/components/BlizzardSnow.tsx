"use client";

import { useEffect, useRef } from "react";

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  wobblePhase: number;
  wobbleSpeed: number;
}

const FLAKE_COUNT = 150;

export default function BlizzardSnow() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    resize();
    window.addEventListener("resize", resize);

    const createFlake = (randomY = false): Snowflake => {
      const depth = Math.random(); // 0 = far, 1 = close
      return {
        x: Math.random() * (width + 200) - 100,
        y: randomY ? Math.random() * height : -10 - Math.random() * 60,
        radius: 1.2 + depth * 3.1,
        speedY: 1.4 + depth * 3.4,
        speedX: 1.8 + depth * 3.6, // diagonal blizzard wind
        opacity: 0.25 + depth * 0.65,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.02 + Math.random() * 0.03,
      };
    };

    const flakes: Snowflake[] = Array.from({ length: FLAKE_COUNT }, () =>
      createFlake(true)
    );

    let tick = 0;

    const render = () => {
      tick += 0.015;
      const windGust = Math.sin(tick) * 0.9 + Math.cos(tick * 0.45) * 0.5;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const flake = flakes[i];
        flake.wobblePhase += flake.wobbleSpeed;

        flake.x += flake.speedX + windGust + Math.sin(flake.wobblePhase) * 0.5;
        flake.y += flake.speedY;

        if (flake.y > height + 12 || flake.x > width + 40) {
          Object.assign(flake, createFlake(false));
          if (Math.random() < 0.45) {
            flake.x = -15;
            flake.y = Math.random() * height * 0.75;
          }
        }

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240, 249, 255, ${flake.opacity})`;
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
