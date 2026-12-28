import { ArrowUpRight, BookOpenText } from "lucide-react";
export default function Publication() {
  return (
    <section
      className="section publication-band"
      id="publication"
      aria-labelledby="publication-heading"
    >
      <div className="wrap publication-grid">
        <div>
          <p className="eyebrow">05 / Publication</p>
          <h2 className="section-title" id="publication-heading">
            Research with a human purpose.
          </h2>
          <p>
            IEEE ICCIT 2025 · 28th International Conference on Computer and
            Information Technology
          </p>
        </div>
        <article className="publication-item" data-reveal>
          <BookOpenText size={34} aria-hidden="true" />
          <div>
            <p className="eyebrow">Second author</p>
            <h3>
              Guardify: Towards Safer Communities with Real-Time Women’s Safety
              Application
            </h3>
            <p>S. Rahman, J. K. Bhuiyan, N. Majadi</p>
            <a
              className="text-link"
              href="https://doi.org/10.1109/ICCIT68739.2025.11491275"
            >
              Read publication <ArrowUpRight size={17} />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
