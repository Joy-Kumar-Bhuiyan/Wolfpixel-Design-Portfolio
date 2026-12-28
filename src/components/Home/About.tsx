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
              <dt>Languages</dt><dd>C, C++, C#, Java, Python, JavaScript, TypeScript</dd>
              <dt>Backend</dt><dd>ASP.NET Core Web API, EF Core, LINQ, REST APIs, JWT, RBAC</dd>
              <dt>Frontend</dt><dd>React, HTML, CSS</dd>
              <dt>Databases</dt><dd>SQL Server, PostgreSQL, MySQL, SQL</dd>
              <dt>Core & tools</dt><dd>OOP, DSA, design patterns, xUnit, Swagger, Git, GitHub, Linux, Docker</dd>
              <dt>Machine learning</dt><dd>YOLOv8, LSTM, LightGBM</dd>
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
          <div>
            <h3>Online judges</h3>
            <div className="judge-links">
              <a href="https://codeforces.com/profile/Crowned_Maverick">Codeforces</a>
              <a href="https://www.codechef.com/users/joy_saha_cste">CodeChef</a>
              <a href="https://atcoder.jp/users/Joy_saha">AtCoder</a>
              <a href="https://toph.co/u/joysaha7062">Toph</a>
              <a href="https://vjudge.net/user/JoySaha">VJudge</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
