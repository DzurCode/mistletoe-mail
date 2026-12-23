"use client";

import { useEffect, useRef, useState } from "react";

const SIGNATURE_TEXT = "const firma = 'Con cariño, Daniel'; print(firma);";

export function CodeSignature() {
  const containerRef = useRef<HTMLElement | null>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [visibleLength, setVisibleLength] = useState(0);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || hasEnteredView) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      const immediateId = window.setTimeout(() => {
        setVisibleLength(SIGNATURE_TEXT.length);
        setHasEnteredView(true);
      }, 0);
      return () => window.clearTimeout(immediateId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasEnteredView]);

  useEffect(() => {
    if (!hasEnteredView) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    let current = 0;
    const intervalId = window.setInterval(() => {
      current += 1;
      setVisibleLength(current);
      if (current >= SIGNATURE_TEXT.length) {
        window.clearInterval(intervalId);
      }
    }, 55);

    return () => window.clearInterval(intervalId);
  }, [hasEnteredView]);

  return (
    <footer
      ref={containerRef}
      className="w-full rounded-2xl border border-snow/10 bg-night-deep/90 px-4 py-4 text-left"
    >
      <p
        className="font-mono text-sm leading-relaxed text-gold-soft break-words"
        aria-label={SIGNATURE_TEXT}
      >
        <span aria-hidden="true">
          {SIGNATURE_TEXT.slice(0, visibleLength)}
        </span>
        <span
          aria-hidden="true"
          className="animate-cursor-blink ml-0.5 inline-block h-4 w-2 align-middle bg-gold"
        />
      </p>
    </footer>
  );
}
