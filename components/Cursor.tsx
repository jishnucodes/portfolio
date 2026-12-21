"use client";

import { useEffect, useRef, useState } from "react";
import { useFinePointer, useReducedMotionPref } from "@/lib/hooks";

type CursorVariant = "default" | "interactive" | "view";

export function Cursor() {
  const finePointer = useFinePointer();
  const reduced = useReducedMotionPref();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");

  const enabled = finePointer && !reduced;

  useEffect(() => {
    if (!enabled) return;

    const target = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let rafId = 0;

    const onMouseMove = (event: MouseEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      }

      const el = event.target as HTMLElement | null;
      if (!el) return;

      if (el.closest('[data-cursor="view"]')) {
        setVariant("view");
      } else if (el.closest('a, button, [role="button"]')) {
        setVariant("interactive");
      } else {
        setVariant("default");
      }
    };

    const onMouseLeave = () => {
      setVisible(false);
    };

    const loop = () => {
      ring.x += (target.x - ring.x) * 0.18;
      ring.y += (target.y - ring.y) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const ringSize =
    variant === "view"
      ? "h-[68px] w-[68px] -mt-[34px] -ml-[34px] bg-accent text-accent-foreground border-accent"
      : variant === "interactive"
        ? "h-[52px] w-[52px] -mt-[26px] -ml-[26px] border-accent bg-accent/10"
        : "h-9 w-9 -mt-[18px] -ml-[18px] border-border-strong bg-transparent";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-50 transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,margin,background-color,border-color] duration-200 ease-out will-change-transform ${ringSize}`}
      >
        {variant === "view" && (
          <span className="font-mono text-[11px] font-semibold tracking-wider uppercase">
            View
          </span>
        )}
      </div>

      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -mt-1 -ml-1 h-2 w-2 rounded-full bg-accent transition-opacity duration-150 will-change-transform ${
          variant === "view" ? "opacity-0" : "opacity-100"
        }`}
      />
    </div>
  );
}
