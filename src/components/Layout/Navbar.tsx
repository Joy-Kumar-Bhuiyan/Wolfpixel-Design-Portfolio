import { useEffect, useRef, useState } from "react";
const items = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Achievements", "achievements"],
  ["Research", "publication"],
  ["Contact", "contact"],
];
export default function Navbar() {
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("joy-theme") === "dark";
    } catch {
      return false;
    }
  });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("about");
  const [progress, setProgress] = useState(0);
  const nav = useRef<HTMLElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try {
      localStorage.setItem("joy-theme", dark ? "dark" : "light");
    } catch {
      /* Storage may be disabled. */
    }
  }, [dark]);
  useEffect(() => {
    const update = () => {
      const range = document.documentElement.scrollHeight - innerHeight;
      setProgress(range > 0 ? scrollY / range : 0);
      let id = "about";
      for (const [, key] of items) {
        if (
          (document.getElementById(key)?.getBoundingClientRect().top ??
            Infinity) <
          innerHeight * 0.4
        )
          id = key;
      }
      setActive(id);
    };
    addEventListener("scroll", update, { passive: true });
    update();
    return () => removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    const measure = () => {
      const link = nav.current?.querySelector<HTMLElement>(
        `[href="#${active}"]`,
      );
      if (link)
        setIndicator({ left: link.offsetLeft, width: link.offsetWidth });
    };
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [active, open]);
  return (
    <header className="site-header" id="top">
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="wrap nav-inner">
        <a
          className="wordmark"
          href="#hero"
          aria-label="Joy Kumar Bhuiyan home"
        >
          Joy<span>.</span>
        </a>
        <nav
          ref={nav}
          className={open ? "nav-links open" : "nav-links"}
          aria-label="Main navigation"
        >
          <span className="nav-indicator" style={indicator} />
          {items.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-controls">
          <button
            className="theme-toggle"
            onClick={() => setDark(!dark)}
            aria-label={
              dark ? "Switch to light theme" : "Switch to winter night theme"
            }
          >
            {dark ? "Light" : "Night"}
          </button>
          <button
            className="menu-toggle"
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Menu: open navigation"}
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}
