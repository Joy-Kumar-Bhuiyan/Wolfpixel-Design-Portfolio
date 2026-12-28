import { ArrowUpRight, BookOpenText, Presentation } from "lucide-react";

export default function Publication() {
  return <section className="section publication-band" id="publication" aria-labelledby="publication-heading">
    <div className="wrap publication-grid">
      <div>
        <p className="eyebrow">Research & community</p>
        <h2 className="section-title" id="publication-heading">Beyond the code.</h2>
        <p className="publication-lead">I also work on research and help other programmers grow through teaching and contest work.</p>
      </div>
      <div className="publication-items">
        <article className="publication-item">
          <BookOpenText size={28} aria-hidden="true" />
          <div><p className="eyebrow">IEEE · ICCIT 2025</p><h3>Guardify: Towards Safer Communities with Real-Time Women’s Safety Application</h3><p>Co-author · S. Rahman, J. K. Bhuiyan, N. Majadi</p><a className="text-link" href="https://doi.org/10.1109/ICCIT68739.2025.11491275">Read publication <ArrowUpRight size={17} /></a></div>
        </article>
        <article className="publication-item">
          <Presentation size={28} aria-hidden="true" />
          <div><p className="eyebrow">CSTE Club · NSTU</p><h3>Competitive programming trainer</h3><p>Led workshops on data structures, algorithms, and problem solving. Served as problem setter and judge for the Intra NSTU Programming Contest 2026.</p></div>
        </article>
      </div>
    </div>
  </section>;
}
