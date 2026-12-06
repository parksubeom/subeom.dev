"use client";

import { useEffect, useRef } from "react";

/*
 * 첫 화면 뒤의 점 격자가 반응하는 효과.
 * 사이트 배경(globals.css body::before)은 화면에 고정된 24px 점 격자다. 이 캔버스도 화면에 고정해 같은 자리에 점을 찍으므로,
 * 배경 점이 그 자리에서 기록 청록으로 차오르는 것처럼 보인다.
 * - 처음 열 때: 펜으로 긋듯 청록 띠가 소개 영역을 왼쪽에서 오른쪽으로 한 번 지나간다.
 * - 마우스·펜: 포인터 주변 점이 커지고 청록으로 물든다.
 * - 누르거나 탭할 때: 그 자리에서 고리가 퍼진다.
 * 효과가 없을 때는 그리기를 멈추고, 소개 영역이 화면 밖이면 그리지 않는다. 움직임 줄이기 설정이면 아무것도 그리지 않는다.
 */

const GAP = 24; // body::before 의 background-size 와 같다
const OFFSET = GAP / 2; // radial-gradient 점은 칸 가운데에 찍힌다
const REACH = 170; // 포인터 주변 반경(px)
const SWEEP_MS = 1500;
const RIPPLE_MS = 1100;
const RIPPLE_SPEED = 0.45; // px/ms
const SIDE_FADE = 260; // 소개 칸 바깥으로 이만큼 가면 효과가 사라진다

export function HeroGrid({ targetId }: { targetId: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const target = document.getElementById(targetId);
    if (!canvas || !target) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const sweepStart = performance.now();
    const pointer = { x: 0, y: 0, inside: false };
    const eased = { x: 0, y: 0 };
    let strength = 0;
    const ripples: { x: number; y: number; t0: number }[] = [];

    const band = () => {
      const r = target.getBoundingClientRect();
      return { left: r.left, right: r.right, top: r.top - 48, bottom: r.bottom + 24 };
    };

    const frame = (now: number) => {
      raf = 0;
      ctx.clearRect(0, 0, w, h);
      if (!visible) return;

      const b = band();
      const primary = getComputedStyle(document.documentElement).getPropertyValue("--primary").trim();

      // 처음 한 번 지나가는 띠. 위로 갈수록 조금 앞서 비스듬히 긋는다.
      const sp = (now - sweepStart) / SWEEP_MS;
      const sweeping = sp < 1;
      const ease = 1 - Math.pow(1 - Math.min(sp, 1), 3);
      const front = b.left - 160 + (b.right - b.left + 320) * ease;
      const sweepFade = sweeping ? 1 - Math.max(0, sp - 0.75) * 4 : 0;

      // 포인터가 들어오면 서서히 차오르고, 나가면 서서히 빠진다
      strength += ((pointer.inside ? 1 : 0) - strength) * 0.12;
      if (strength < 0.01) strength = 0;
      eased.x += (pointer.x - eased.x) * 0.25;
      eased.y += (pointer.y - eased.y) * 0.25;

      for (let i = ripples.length - 1; i >= 0; i--) if (now - ripples[i].t0 > RIPPLE_MS) ripples.splice(i, 1);

      const rowStart = Math.max(0, Math.ceil((b.top - OFFSET) / GAP));
      const rowEnd = Math.min(Math.floor((h - OFFSET) / GAP), Math.floor((b.bottom - OFFSET) / GAP));
      const cols = Math.floor((w - OFFSET) / GAP);

      for (let j = rowStart; j <= rowEnd; j++) {
        const y = OFFSET + j * GAP;
        for (let i = 0; i <= cols; i++) {
          const x = OFFSET + i * GAP;
          let k = 0;

          if (sweeping) {
            const d = Math.abs(x - (front + (b.bottom - y) * 0.3));
            if (d < 90) k = (1 - d / 90) * sweepFade;
          }
          if (strength > 0) {
            const d = Math.hypot(x - eased.x, y - eased.y);
            if (d < REACH) k = Math.max(k, strength * Math.pow(1 - d / REACH, 1.5));
          }
          for (const r of ripples) {
            const age = now - r.t0;
            const d = Math.abs(Math.hypot(x - r.x, y - r.y) - age * RIPPLE_SPEED);
            if (d < 30) k = Math.max(k, (1 - d / 30) * (1 - age / RIPPLE_MS));
          }
          if (k < 0.02) continue;

          const out = x < b.left ? b.left - x : x > b.right ? x - b.right : 0;
          k *= Math.max(0, 1 - out / SIDE_FADE);
          if (k < 0.02) continue;

          ctx.fillStyle = `hsl(${primary} / ${(0.9 * k).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, 1 + 2 * k, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const moving = Math.abs(pointer.x - eased.x) + Math.abs(pointer.y - eased.y) > 0.5;
      if (sweeping || strength > 0 || ripples.length > 0 || moving) raf = requestAnimationFrame(frame);
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      kick();
    };

    const inBand = (x: number, y: number) => {
      const b = band();
      return y >= b.top && y <= b.bottom && x >= b.left - SIDE_FADE && x <= b.right + SIDE_FADE;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (!pointer.inside) {
        eased.x = e.clientX;
        eased.y = e.clientY;
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.inside = inBand(e.clientX, e.clientY);
      kick();
    };
    const onLeave = () => {
      pointer.inside = false;
      kick();
    };
    const onDown = (e: PointerEvent) => {
      if (!inBand(e.clientX, e.clientY)) return;
      ripples.push({ x: e.clientX, y: e.clientY, t0: performance.now() });
      kick();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      kick();
    });
    io.observe(target);

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [targetId]);

  // 배경 점(body::before, z-index -1)과 같은 층에 두고 문서 순서상 뒤에 와서 그 위에 그려진다
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[-1] h-full w-full" />;
}
