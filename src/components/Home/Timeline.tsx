export default function Timeline() {
  return (
    <>
      <section
        className="wrap section"
        id="leadership"
        aria-labelledby="leadership-heading"
      >
        <p className="eyebrow">06 / Leadership</p>
        <h2 className="section-title" id="leadership-heading">
          Learning. Sharing. Leading.
        </h2>
        <div className="timeline" data-reveal>
          <article>
            <span>2025 · CSTE Club</span>
            <h3>Competitive Programming Trainer</h3>
            <p>Workshops on data structures, algorithms and problem solving.</p>
          </article>
          <article>
            <span>2026 · NSTU</span>
            <h3>Problem Setter & Judge</h3>
            <p>Intra NSTU Programming Contest 2026</p>
          </article>
          <article>
            <span>2026 · NSTU</span>
            <h3>Problem Setter & Judge</h3>
            <p>4th NSTU Science Fest IUPC 2026</p>
          </article>
        </div>
      </section>
      <section
        className="wrap section"
        id="education"
        aria-labelledby="education-heading"
      >
        <p className="eyebrow">07 / Education</p>
        <h2 className="section-title" id="education-heading">
          A foundation in computing.
        </h2>
        <div className="timeline" data-reveal>
          <article>
            <span>March 2022 – September 2026</span>
            <h3>B.Sc. in Computer Science and Telecommunication Engineering</h3>
            <p>Noakhali Science and Technology University</p>
            <p className="institution-location">Noakhali, Bangladesh</p>
            <p className="education-result">
              CGPA <strong>3.47 / 4.00</strong>
            </p>
          </article>
          <article>
            <span>2020</span>
            <h3>Higher Secondary Certificate (HSC)</h3>
            <p>Bakalia Government College</p>
            <p className="institution-location">Chittagong, Bangladesh</p>
            <p className="education-result">GPA <strong>5.00 / 5.00</strong></p>
          </article>
          <article>
            <span>2018</span>
            <h3>Secondary School Certificate (SSC)</h3>
            <p>Postar Par City Corporation Boys’ High School</p>
            <p className="institution-location">Chittagong, Bangladesh</p>
            <p className="education-result">GPA <strong>5.00 / 5.00</strong></p>
          </article>
        </div>
      </section>
    </>
  );
}
