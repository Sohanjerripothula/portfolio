"use client";

import { useEffect, useRef } from "react";

interface Blob {
  x: number;
  y: number;
  radius: number;
  color: string;
  alpha: number;
  speed: number;
}

export default function SmokeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Gold / dark amber palette — like Origins green/blue but in warm gold tones
    const palette = [
      { r: 120, g: 80,  b: 10  },  // gold
      { r: 90,  g: 55,  b: 5   },  // dark amber
      { r: 60,  g: 40,  b: 8   },  // deep gold
      { r: 140, g: 95,  b: 15  },  // bright gold
      { r: 50,  g: 35,  b: 5   },  // very dark amber
      { r: 100, g: 65,  b: 10  },  // mid gold
      { r: 70,  g: 50,  b: 8   },  // muted gold
      { r: 30,  g: 22,  b: 4   },  // near black gold
    ];

    let width = 0;
    let height = 0;
    let animId: number;
    let blobs: Blob[] = [];

    function init() {
      width = canvas!.offsetWidth;
      height = canvas!.offsetHeight;
      canvas!.width = width;
      canvas!.height = height;

      // 12 large blobs, pre-scattered across the canvas width
      blobs = Array.from({ length: 12 }, (_, i) => {
        const col = palette[i % palette.length];
        return {
          // Spread start positions so canvas is always full — from -width to +2*width
          x: (i / 12) * width * 2.5 - width * 0.5,
          y: Math.random() * height * 1.4 - height * 0.2,
          radius: 280 + Math.random() * 220,
          color: `${col.r},${col.g},${col.b}`,
          alpha: 0.7 + Math.random() * 0.3,
          speed: 0.3 + Math.random() * 0.25,
        };
      });
    }

    function draw() {
      if (!ctx || !canvas) return;

      // Clear with transparent so CSS background shows through
      ctx.clearRect(0, 0, width, height);

      for (const blob of blobs) {
        // Drift diagonally: right and slightly downward (like Origins but mirrored)
        blob.x += blob.speed;
        blob.y += blob.speed * 0.3;

        // Seamless wrap — when blob leaves right edge, re-enter from left
        if (blob.x - blob.radius > width * 1.1) {
          blob.x = -blob.radius - Math.random() * 100;
          blob.y = Math.random() * height * 1.3 - height * 0.15;
        }

        const grad = ctx.createRadialGradient(
          blob.x, blob.y, 0,
          blob.x, blob.y, blob.radius
        );
        grad.addColorStop(0,   `rgba(${blob.color}, ${blob.alpha})`);
        grad.addColorStop(0.5, `rgba(${blob.color}, ${blob.alpha * 0.5})`);
        grad.addColorStop(1,   `rgba(${blob.color}, 0)`);

        ctx.beginPath();
        ctx.arc(blob.x, blob.y, blob.radius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    }

    init();
    draw();

    const onResize = () => { init(); };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        // THIS is the key — blur the entire canvas as one image, not per-blob
        // This is exactly how Origins achieves the seamless cloudy look
        filter: "blur(70px) saturate(1.4)",
        transform: "scale(1.1)", // prevent blur edge clipping
      }}
    />
  );
}