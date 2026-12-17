import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";

/** Site-wide motion: scroll progress bar, auto-reveal of headings/images/cards and soft image parallax. */
export function ScrollMotion() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      // Parallax only while scrolling down: going up, the photos stay still.
      const goingUp = window.scrollY < lastY;
      lastY = window.scrollY;
      if (goingUp) return;
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const offset = (r.top + r.height / 2 - window.innerHeight / 2) * -0.03;
        el.style.setProperty("--parallax", `${offset.toFixed(1)}px`);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const main = document.querySelector("main");
    if (!main) return;
    const t = window.setTimeout(() => {
      const targets = main.querySelectorAll<HTMLElement>("h2, .section-kicker, .title-md, .title-sm, li, article, figure, img, .team-card");
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("motion-in"); io.unobserve(e.target); } });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      targets.forEach((el, i) => {
        if (el.closest("header, .hero-line, .hero-support") || el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
        el.classList.add("motion-item");
        const siblings = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : i;
        el.style.setProperty("--motion-delay", `${Math.min(siblings, 5) * 70}ms`);
        if (el.tagName === "IMG" && el.parentElement) el.parentElement.setAttribute("data-parallax", "");
        io.observe(el);
      });
      (window as Window & { __motionIO?: IntersectionObserver }).__motionIO = io;
    }, 120);
    return () => { window.clearTimeout(t); (window as Window & { __motionIO?: IntersectionObserver }).__motionIO?.disconnect(); };
  }, [path]);

  return <div aria-hidden="true" className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />;
}
