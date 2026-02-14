"use client";

import { useEffect, useRef, useState } from "react";
import { GameConfig } from "@/lib/types";

type Status = "idle" | "running" | "won" | "lost";

export function GameEngine({ config, active }: { config: GameConfig; active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [score, setScore] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let running = active;
    let points = 0;
    let frame = 0;
    let jumping = false;

    const player = { x: 44, y: 120, w: 28, h: 28, vy: 0 };
    let obstacle = { x: 330, y: 132, w: 22, h: 22 };
    let marker = Math.random() * 260 + 60;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const jump = () => {
      if (player.y >= 120) {
        player.vy = -(config.physics.jumpForce ?? 12);
        jumping = true;
      }
    };

    const keyHandler = (e: KeyboardEvent) => {
      if (["Space", "ArrowUp"].includes(e.code)) jump();
      if (e.code === "KeyR") {
        points = 0;
        setScore(0);
        setStatus("running");
        obstacle.x = 340;
      }
    };

    const touchHandler = () => jump();
    window.addEventListener("keydown", keyHandler);
    canvas.addEventListener("pointerdown", touchHandler);

    const collision =
      player.x < obstacle.x + obstacle.w &&
      player.x + player.w > obstacle.x &&
      player.y < obstacle.y + obstacle.h &&
      player.y + player.h > obstacle.y;

    const draw = () => {
      if (!running) return;
      frame += 1;
      ctx.fillStyle = config.colorPalette.bg;
      ctx.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      ctx.fillStyle = config.colorPalette.accent;
      ctx.fillRect(0, 160, canvas.clientWidth, 4);

      player.vy += config.physics.gravity;
      player.y += player.vy;
      if (player.y >= 120) {
        player.y = 120;
        player.vy = 0;
        jumping = false;
      }

      obstacle.x -= config.physics.speed + (config.physics.chaosJitter ?? 0) * Math.sin(frame / 8);
      if (obstacle.x < -30) {
        obstacle.x = canvas.clientWidth + 20;
        if (config.gameType === "reaction-timing") marker = Math.random() * 220 + 60;
        points += 1;
        setScore(points);
        if (points >= 25) {
          setStatus("won");
          running = false;
        }
      }

      ctx.fillStyle = config.colorPalette.primary;
      ctx.fillRect(player.x, player.y, player.w, player.h);
      ctx.fillStyle = "#ff595e";
      ctx.fillRect(obstacle.x, obstacle.y, obstacle.w, obstacle.h);

      if (config.gameType === "reaction-timing") {
        ctx.fillStyle = "#00f5d4";
        ctx.fillRect(marker, 150, 10, 12);
        if (!jumping && Math.abs(player.x - marker) < 8 && frame % 30 === 0) {
          points += 2;
          setScore(points);
        }
      }

      if (
        player.x < obstacle.x + obstacle.w &&
        player.x + player.w > obstacle.x &&
        player.y < obstacle.y + obstacle.h &&
        player.y + player.h > obstacle.y
      ) {
        setStatus("lost");
        running = false;
      }

      if (running) raf = requestAnimationFrame(draw);
    };

    if (collision) setStatus("lost");
    setStatus("running");
    raf = requestAnimationFrame(draw);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("keydown", keyHandler);
      canvas.removeEventListener("pointerdown", touchHandler);
    };
  }, [active, config]);

  return (
    <div className="relative">
      <canvas ref={canvasRef} className="w-full h-48 md:h-72 rounded-xl bg-black touch-manipulation" />
      <div className="absolute top-2 left-2 rounded bg-black/60 px-2 py-1 text-xs">{status} · score {score}</div>
      <div className="absolute bottom-2 right-2 rounded bg-black/60 px-2 py-1 text-xs">Tap/Space/↑ · R reset</div>
    </div>
  );
}
