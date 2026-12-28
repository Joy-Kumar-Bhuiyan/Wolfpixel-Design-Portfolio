export default function About() {
  return (
    <section className="section about-band" id="about" aria-labelledby="about-heading">
      <div className="wrap about-grid">
        <div>
          <h2 className="section-title" id="about-heading">About me.</h2>
          <p className="intro">I’m a Computer Science and Telecommunication Engineering graduate from Noakhali Science and Technology University. Competitive programming shaped how I break down problems, and I bring that approach to API design, data modeling and testing.</p>
          <div className="education">
            <h3>B.Sc. in Computer Science and Telecommunication Engineering</h3>
            <p>Noakhali Science and Technology University</p>
            <p>2022–2026 · CGPA 3.47 / 4.00</p>
          </div>
        </div>
        <div className="about-details">
          <div>
            <h3>Technical toolkit</h3>
            <dl>
              <dt>Backend</dt><dd>C#, ASP.NET Core Web API, EF Core, REST, JWT</dd>
              <dt>Data</dt><dd>SQL, PostgreSQL, Firebase</dd>
              <dt>Testing & tooling</dt><dd>xUnit, OpenAPI, Git, GitHub Actions</dd>
            </dl>
          </div>
          <div>
            <h3>Competitive programming</h3>
            <ul>
              <li><strong>51st</strong> · ICPC Dhaka Regional 2025</li>
              <li><strong>Winner</strong> · EEE Day 2026 Programming Contest</li>
              <li>Competitive programming trainer at CSTE Club</li>
              <li>Problem setter and judge at NSTU contests</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
