"use client";

import { useEffect, useRef } from "react";

export default function CursorGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const CELL = 60;
    const RADIUS = 180;

    const getColor = () => {
      const style = getComputedStyle(document.documentElement);
      const r = style.getPropertyValue("--cursor-r").trim() || "245";
      const g = style.getPropertyValue("--cursor-g").trim() || "197";
      const b = style.getPropertyValue("--cursor-b").trim() || "24";
      return { r: +r, g: +g, b: +b };
    };

    let color = getColor();

    const colorQuery = window.matchMedia("(prefers-color-scheme: light)");
    const onColorChange = () => { color = getColor(); };
    colorQuery.addEventListener("change", onColorChange);

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resize();
    window.addEventListener("resize", resize);

    const handleMouse = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };
    window.addEventListener("mousemove", handleMouse);

    const handleLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };
    parent.addEventListener("mouseleave", handleLeave);

    const draw = () => {
      const { width, height } = canvas;
      const { x: mx, y: my } = mouseRef.current;
      const { r, g, b } = color;

      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / CELL) + 1;
      const rows = Math.ceil(height / CELL) + 1;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const cx = col * CELL;
          const cy = row * CELL;

          const dx = mx - cx;
          const dy = my - cy;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < RADIUS) {
            const intensity = 1 - dist / RADIUS;
            const alpha = intensity * intensity;

            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.07})`;
            ctx.fillRect(cx, cy, CELL, CELL);

            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.35})`;
            ctx.lineWidth = 1;

            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx, cy + CELL);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + CELL, cy);
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(cx, cy, 1.5 + intensity * 2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.8})`;
            ctx.fill();
          }
        }
      }

      animFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouse);
      parent.removeEventListener("mouseleave", handleLeave);
      colorQuery.removeEventListener("change", onColorChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 1,
        pointerEvents: "none",
      }}
    />
  );
}
