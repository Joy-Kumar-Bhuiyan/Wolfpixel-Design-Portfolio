import { ArrowDown, Mail } from "lucide-react";
import { TypedRole } from "./AnimatedText";
export default function Hero() {
  return (
    <section className="hero wrap" id="hero" aria-labelledby="intro">
      <div className="hero-copy">
        <p className="eyebrow entrance e1">
          Entry-level C#/.NET backend developer
        </p>
        <h1 className="entrance e2" id="intro">
          Joy Kumar
          <br />
          Bhuiyan<span>.</span>
        </h1>
        <div className="entrance e3">
          <TypedRole />
          <p className="intro">
            I turn complex problems into clear, reliable software.
            <br />C++ for problem solving. C#/.NET for backend engineering.
          </p>
        </div>
        <div className="actions entrance e4">
          <a className="button primary" href="#projects">
            View Projects <ArrowDown size={17} />
          </a>
          <a className="button secondary" href="#contact">
            Contact Me <Mail size={17} />
          </a>
        </div>
        <p className="hero-location entrance e4">
          Chattogram, Bangladesh · Open to work anywhere
        </p>
      </div>
      <div className="hero-proof entrance e5">
        <div className="portrait-ring">
          <img
            src="/joy-portrait.webp"
            width="640"
            height="800"
            alt="Joy Kumar Bhuiyan"
            fetchPriority="high"
          />
        </div>
        <div className="portrait-caption">
          <span>
            Backend engineering
            <br />
            <strong>meets problem solving.</strong>
          </span>
          <span className="portrait-mark">JKB / 01</span>
        </div>
      </div>
    </section>
  );
}
