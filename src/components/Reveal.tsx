"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";

interface RevealProps {
  children: ReactNode;
  /** Delay in milliseconds, for a short stagger within one row. */
  delay?: number;
  className?: string;
}

/**
 * The site's only scroll animation: content fades up once when it enters the viewport.
 * The 2024 site animated per component with three libraries; here one observer pattern serves every section.
 */
export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setShown(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // The delay is the one value that has to reach CSS per element; everything else is a token or a class.
  const style = delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined;

  return (
    <div ref={ref} data-shown={shown} className={`reveal ${className}`} style={style}>
      {children}
    </div>
  );
}
