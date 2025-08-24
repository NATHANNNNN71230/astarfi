"use client";
import { useEffect, useRef } from "react";

/**
 * FullParticles renders a canvas that fills the entire viewport and draws
 * small points that gently float around. It is inspired by the existing
 * ParticlesBg component but stretches to the full screen height to
 * create a subtle star‑field effect across the page. The animation
 * respects the `prefers-reduced-motion` media query and will not run
 * if the user prefers reduced motion. You can adjust the density to
 * control how many points are drawn (value between 0 and 1 recommended).
 */
export default function FullParticles({ density = 0.7 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (prefersReduced.matches) return;
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    // Set canvas dimensions to the viewport size. We avoid relying on the parent
    // element because the body element may not report its height correctly
    // before all content is loaded. By using window.innerWidth/Height, the
    // particle background reliably fills the full viewport.
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    const resizeCanvas = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    // Populate particles based on density and canvas size. Density is scaled
    // by the area to keep a similar number of particles across sizes. Each
    // particle has its own radius and velocity to mimic the React Bits
    // particles effect.  We avoid drawing connecting lines to stay true to
    // the original aesthetic.
    const total = Math.floor((width * height) / 3500 * density);
    const particles: { x: number; y: number; vx: number; vy: number; r: number }[] = Array.from(
      { length: total },
      () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        // slower speeds for a calm movement similar to React Bits default
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        // radius between 0.6 and 2.6 pixels
        r: 0.6 + Math.random() * 2,
      })
    );
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      for (const p of particles) {
        // update position
        p.x += p.vx;
        p.y += p.vy;
        // bounce off edges
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        // draw particle as a circle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    draw();
    // handle resizing
    const handleResize = () => {
      resizeCanvas();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [density]);
  return (
    <canvas
      ref={ref}
      /*
       * Use a fixed position so the canvas always fills the viewport.  The
       * negative z‑index ensures the particles sit behind the rest of the
       * content and do not interfere with interactions.  Setting
       * pointer‑events to none allows clicks to pass through.  The
       * increased opacity makes the particles more visible on dark
       * backgrounds.
       */
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-50"
    />
  );
}