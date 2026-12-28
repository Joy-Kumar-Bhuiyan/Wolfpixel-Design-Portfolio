import { useEffect, useState } from "react";

export default function Motion() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("motion-paused", paused);
    return () => document.documentElement.classList.remove("motion-paused");
  }, [paused]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("revealed"); observer.unobserve(entry.target); }
    }), { threshold: 0.08 });
    const cards = document.querySelectorAll(".project, .standing, .publication-item, .about-details > div");
    cards.forEach(card => { card.classList.add("scroll-reveal"); observer.observe(card); });
    return () => { observer.disconnect(); cards.forEach(card => card.classList.remove("scroll-reveal", "revealed")); };
  }, []);
  return <><div className="ambient" aria-hidden="true"><i /><i /><i /><div className="ambient-grid" /></div><button className="motion-toggle" type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? "Resume motion" : "Pause motion"}</button></>;
}
