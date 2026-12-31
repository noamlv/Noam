"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import styles from "./relieve.module.css";

export function Relieve({ children, english = false }: { children: ReactNode; english?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const control = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const node = canvas.current;
    const button = control.current;
    if (!node || !button) return;
    let active = true;
    let close: (() => void) | undefined;
    import("./relieve-motor").then(({ montarRelieve }) => {
      if (active) close = montarRelieve(node, button, english);
    }).catch(() => { if (active) button.hidden = true; });
    return () => { active = false; close?.(); };
  }, [english]);
  return (
    <section className={styles.hero} aria-label={english ? "Introduction" : "Presentación"}>
      <canvas ref={canvas} className={styles.terrain} aria-hidden="true" />
      <div className={`${styles.frame} noam-cover-width`}>
        <div className={styles.copy}>{children}</div>
        <button type="button" ref={control} className={styles.motion} hidden>
          {english ? "Pause motion" : "Pausar movimiento"}
        </button>
      </div>
    </section>
  );
}
