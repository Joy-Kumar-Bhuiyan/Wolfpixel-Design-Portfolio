export default function About() {
  return (
    <section
      className="wrap section about-grid"
      id="about"
      aria-labelledby="about-heading"
    >
      <div>
        <p className="eyebrow">01 / About</p>
        <h2 className="section-title" id="about-heading">
          Logic first.
          <br />
          Purpose always.
        </h2>
      </div>
      <div>
        <p className="intro">
          I’m a Computer Science and Telecommunication Engineering graduate and
          entry-level C#/.NET backend developer based in Chattogram, Bangladesh.
        </p>
        <p className="about-copy">
          I build secure REST APIs with ASP.NET Core Web API, Entity Framework
          Core, PostgreSQL and JWT. As a Codeforces Expert, I bring strong
          foundations in OOP, data structures, algorithms and debugging to the
          systems I build.
        </p>
        <a className="text-link" href="#projects">
          Explore my engineering work
        </a>
      </div>
    </section>
  );
}
