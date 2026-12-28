import { ArrowUpRight } from "lucide-react";
import { profile, sections } from "../../profile";

export default function Navbar() {
  return (
    <header className="site-header" id="top">
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap nav-inner">
        <a className="wordmark" href={import.meta.env.BASE_URL} aria-label="Joy Kumar Bhuiyan home">Joy<span>.</span></a>
        <nav aria-label="Main navigation">
          {sections.map(({ label, id }) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <a className="nav-github text-link" href={profile.github}>GitHub <ArrowUpRight size={15} /></a>
      </div>
    </header>
  );
}
