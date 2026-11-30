import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Contact.css";

gsap.registerPlugin(ScrollTrigger);

function Contact() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const intro = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top 78%", end: "top 28%", scrub: 1.05 },
      });
      intro
        .fromTo(".contact__title > span", { yPercent: 110 }, { yPercent: 0, stagger: 0.08, duration: 1, ease: "power4.out" }, 0)
        .fromTo(".contact__bottom", { y: 45, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, 0.35);
      gsap.to(".contact__title", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top 28%", end: "bottom top", scrub: 1.2 },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" className="contact" ref={root}>
      <div className="section-inner">
        <span className="section-kicker">GET IN TOUCH</span>
        <h2 className="contact__title">
          <span>HAVE A PROJECT</span>
          <span>IN MIND?</span>
          <span className="accent contact__swap">
            <span className="contact__swap-track"><span>LET'S TALK.</span><span>START HERE</span></span>
          </span>
        </h2>
        <div className="contact__bottom">
          <div className="contact__actions">
            <a className="contact__cta" href="/start-a-project" onClick={(event) => {
              event.preventDefault();
              window.history.pushState({}, "", "/start-a-project");
              window.dispatchEvent(new PopStateEvent("popstate"));
              window.scrollTo(0, 0);
            }}>
              START A PROJECT <span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" /></svg></span>
            </a>
          </div>
          <div className="contact__details">
            <a href="mailto:franklinsylva007@gmail.com">franklinsylva007@gmail.com</a>
            <a href="tel:07040860338">07040860338</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
