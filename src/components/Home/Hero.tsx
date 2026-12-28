import { ArrowDown, ArrowUpRight, Database, Layers3, ShieldCheck } from "lucide-react";
import { profile } from "../../profile";

export default function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="intro">
      <div className="hero-copy">
        <p className="eyebrow">C# / .NET Backend Developer</p>
        <p className="availability"><span /> Open to graduate software engineering roles</p>
        <h1 id="intro">Joy Kumar<br />Bhuiyan<span>.</span></h1>
        <p className="intro">I build APIs and the workflows behind them, from role-based assignment submission to real-time safety alerts.</p>
        <div className="actions">
          <a className="button primary" href="#projects">Explore my work <ArrowDown size={17} /></a>
          <a className="button secondary" href="#contact">Get in touch <ArrowUpRight size={17} /></a>
        </div>
        <div className="hero-credentials"><div><strong>51st</strong><span>ICPC Dhaka 2025</span></div><div><strong>IEEE</strong><span>Published co-author</span></div><div><strong>3,000+</strong><span>Problems solved</span></div></div>
      </div>
      <div className="hero-proof">
        <img className="hero-portrait" src="/joy-portrait.png" alt="Joy Kumar Bhuiyan" width="1122" height="1402" fetchPriority="high" />
        <div className="blueprint">
          <p className="eyebrow">Featured system</p>
          <h2>From assignment<br />to feedback.</h2>
          <ol>
            <li><ShieldCheck size={18} /> Authenticate and authorize</li>
            <li><Layers3 size={18} /> Submit, review and grade</li>
            <li><Database size={18} /> Record results and status history</li>
          </ol>
          <a href="#assignment">See the assignment platform <ArrowUpRight size={17} /></a>
        </div>
        <a className="rating" href={profile.codeforces}>
          <span><strong>Codeforces Expert</strong><small>Competitive programming</small></span>
          <span className="rating-value">1610 <ArrowUpRight size={17} /><small>Peak rating</small></span>
        </a>
      </div>
    </section>
  );
}
