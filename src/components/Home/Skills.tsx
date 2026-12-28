const groups = [
  ["Languages", ["C# · primary", "C++", "C", "Java"], ["JavaScript", "Python"]],
  [
    "Backend",
    ["ASP.NET Core Web API", "REST APIs", "EF Core", "LINQ", "JWT", "RBAC"],
    [],
  ],
  [
    "Databases",
    ["PostgreSQL", "SQL", "Joins", "Database design"],
    ["MySQL", "SQL Server", "Firebase"],
  ],
  ["Testing & docs", ["xUnit", "Swagger / OpenAPI"], []],
  ["Tools", ["Git", "GitHub", "GitHub Actions"], ["Docker", "Linux"]],
  ["Frontend", [], ["React", "HTML", "CSS"]],
] as const;
export default function Skills() {
  return (
    <section
      className="wrap section"
      id="skills"
      aria-labelledby="skills-heading"
    >
      <p className="eyebrow">02 / Toolkit</p>
      <h2 className="section-title" id="skills-heading">
        The tools behind the work.
      </h2>
      <div className="skills-grid">
        {groups.map(([title, core, familiar]) => (
          <article className="skill-card" key={title} data-reveal>
            <h3>{title}</h3>
            <ul className="tags">
              {core.map((s) => (
                <li key={s} data-reveal>
                  {s}
                </li>
              ))}
            </ul>
            {familiar.length > 0 && (
              <>
                <p className="familiar-label">Familiar with</p>
                <ul className="tags familiar">
                  {familiar.map((s) => (
                    <li key={s} data-reveal>
                      {s}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
