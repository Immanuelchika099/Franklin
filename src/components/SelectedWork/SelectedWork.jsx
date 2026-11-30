import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./SelectedWork.css";

gsap.registerPlugin(ScrollTrigger);

const cards = [1, 2, 3, 4];

export default function SelectedWork() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const heading = root.querySelector(".works__heading");
      const items = root.querySelectorAll(".works__item");

      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.fromTo(heading, { y: 36, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: heading, start: "top 88%", once: true },
        });
        items.forEach((item, index) => {
          gsap.fromTo(item, { y: 54, autoAlpha: 0 }, {
            y: 0, autoAlpha: 1, duration: 0.85, delay: index * 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: item, start: "top 88%", once: true },
          });
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="works" id="work" ref={rootRef}>
      <h2 className="works__heading">Selected Works</h2>
      <ul className="works__list" aria-label="Selected work previews">
        {cards.map((card) => (
          <li className="works__item" key={card}>
            <div className={`works__card works__card--${card}`} aria-hidden="true">
              <span className="works__gradient" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
