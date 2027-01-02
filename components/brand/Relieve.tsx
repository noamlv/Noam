"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import styles from "./relieve.module.css";

export function Relieve({ children, english = false, label }: { children: ReactNode; english?: boolean; label?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    let active = true;
    let close: (() => void) | undefined;
    import("./relieve-motor").then(({ montarRelieve }) => {
      if (active) close = montarRelieve(node);
    }).catch(() => { if (active) node.style.opacity = "0"; });
    return () => { active = false; close?.(); };
  }, []);
  return (
    <section className={styles.hero} aria-label={label ?? (english ? "Introduction" : "Presentación")}>
      <canvas ref={canvas} className={styles.terrain} aria-hidden="true" />
      <div className={`${styles.frame} noam-cover-width`}>
        <div className={styles.copy}>{children}</div>
      </div>
    </section>
  );
}
