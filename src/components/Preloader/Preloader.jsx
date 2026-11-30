import { useEffect, useRef } from "react";
import "./Preloader.css";

const COUNT_MS = 1200;
const HOLD_MS = 200;
const MAX_WAIT = 6000;
const CURTAIN_MS = 1100;

function waitForPage() {
  return new Promise((resolve) => {
    if (document.readyState === "complete") {
      resolve();
      return;
    }

    const finish = () => resolve();
    window.addEventListener("load", finish, { once: true });
    window.setTimeout(finish, MAX_WAIT);
  });
}

function waitForFonts() {
  if (!document.fonts?.ready) return Promise.resolve();
  return Promise.race([
    document.fonts.ready.catch(() => {}),
    new Promise((resolve) => window.setTimeout(resolve, 700)),
  ]);
}

function Preloader({ onComplete }) {
  const loaderRef = useRef(null);
  const countRef = useRef(null);

  useEffect(() => {
    const loader = loaderRef.current;
    const counter = countRef.current;
    if (!loader || !counter) return undefined;

    let frame = 0;
    let holdTimer = 0;
    let fallbackTimer = 0;
    let cancelled = false;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const countUp = () =>
      new Promise((resolve) => {
        const startedAt = performance.now();

        const tick = (now) => {
          if (cancelled) return resolve();
          const progress = Math.min((now - startedAt) / COUNT_MS, 1);
          const eased =
            progress < 0.5
              ? 4 * progress * progress * progress
              : 1 - Math.pow(-2 * progress + 2, 3) / 2;

          counter.textContent = String(Math.round(eased * 100));
          if (progress < 1) frame = window.requestAnimationFrame(tick);
          else resolve();
        };

        frame = window.requestAnimationFrame(tick);
      });

    const finish = () => {
      if (cancelled) return;
      loader.classList.add("preloader--leaving");
      fallbackTimer = window.setTimeout(() => {
        if (!cancelled) onComplete?.();
      }, reduceMotion ? 400 : CURTAIN_MS + 100);
    };

    const start = async () => {
      await waitForFonts();
      if (cancelled) return;

      if (reduceMotion) counter.textContent = "100";
      else await countUp();

      await Promise.all([waitForPage(), new Promise((resolve) => {
        holdTimer = window.setTimeout(resolve, reduceMotion ? 100 : HOLD_MS);
      })]);

      finish();
    };

    start();

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(holdTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, [onComplete]);

  return (
    <div
      ref={loaderRef}
      className="preloader"
      role="status"
      aria-label="Loading Franklin's portfolio"
    >
      <div className="preloader__row" aria-hidden="true">
        <p className="preloader__count" ref={countRef}>0</p>
        <div className="preloader__label"><span className="preloader__name">Franklin</span><span className="preloader__role">Creative Developer</span></div>
      </div>
      <span className="preloader__sr-only">Loading</span>
    </div>
  );
}

export default Preloader;
