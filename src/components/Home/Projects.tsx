import { ArrowUpRight, ClipboardCheck, MapPin, BookOpen } from "lucide-react";
import type { MouseEvent } from "react";
const projects = [
  {
    id: "assignment",
    category: "Featured / Backend engineering",
    title: "Assignment & Submission Management System",
    summary:
      "An academic workflow platform connecting teachers, students and administrators.",
    stack: [
      "ASP.NET Core 10",
      "EF Core 10",
      "PostgreSQL",
      "React 19",
      "JWT",
      "xUnit",
    ],
    href: "https://github.com/Joy-Kumar-Bhuiyan/Assignment-SubmissionManagementSystem",
    live: "https://assignment-submission-demo.onrender.com/",
    Icon: ClipboardCheck,
    points: [
      "REST APIs for assignments, submissions, grading, users, classes and teacher allocation.",
      "JWT authentication, BCrypt hashing, server-side role and ownership checks for Admin, Teacher and Student.",
      "Status history, audit logs, pagination, dashboards, validation and JSON/XML export.",
      "xUnit tests, health checks, Serilog, GitHub Actions CI and Swagger documentation.",
      "HMAC-SHA256 signed webhooks with timeouts and retries.",
    ],
  },
  {
    id: "guardify",
    category: "Application / Safety & research",
    title: "Guardify — Women’s Safety Tracker",
    summary:
      "Live location tracking and emergency alerts, connected to my IEEE ICCIT 2025 research.",
    stack: [
      "Vue 3",
      "Node.js",
      "Express.js",
      "Firebase",
      "Firestore",
      "Leaflet",
      "OpenStreetMap",
    ],
    href: "https://github.com/Joy-Kumar-Bhuiyan/Guardify-women-s-safety-tacker-app",
    Icon: MapPin,
    points: [
      "Firebase authentication and Firestore updates.",
      "Location data displayed with Leaflet and OpenStreetMap.",
    ],
    paper: "https://doi.org/10.1109/ICCIT68739.2025.11491275",
  },
  {
    id: "bangla-mcq",
    category: "Commissioned / Learning tools",
    title: "Bangla MCQ Club",
    summary:
      "A Bangla practice space I commissioned, with a shared profile and direct access to the question bank.",
    stack: ["Bangla UI", "Shared profile", "Web app"],
    live: "https://bangla-mcq-phase2.vercel.app",
    Icon: BookOpen,
    points: [
      "Single-profile experience with no sign-in step.",
      "Choose questions, practice and review.",
    ],
  },
];
function tilt(e: MouseEvent<HTMLElement>) {
  if (
    !matchMedia("(hover: hover) and (pointer: fine)").matches ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty(
    "--rx",
    `${(-(e.clientY - r.top - r.height / 2) / r.height) * 3}deg`,
  );
  e.currentTarget.style.setProperty(
    "--ry",
    `${((e.clientX - r.left - r.width / 2) / r.width) * 3}deg`,
  );
}
function reset(e: MouseEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}
export default function Projects() {
  return (
    <section
      className="wrap section"
      id="projects"
      aria-labelledby="work-heading"
    >
      <div className="section-intro">
        <div>
          <p className="eyebrow">03 / Selected work</p>
          <h2 className="section-title" id="work-heading">
            From idea to implementation.
          </h2>
        </div>
        <p>
          Explore the architecture, source code and working demos behind my
          projects.
        </p>
      </div>
      <div className="project-grid">
        {projects.map((p) => (
          <article
            className={`project ${p.id === "assignment" ? "featured" : ""}`}
            id={p.id}
            key={p.id}
            onMouseMove={tilt}
            onMouseLeave={reset}
          >
            <div className="project-visual">
              <p.Icon size={42} strokeWidth={1.4} aria-hidden="true" />
              {p.id === "assignment" ? (
                <div
                  className="data-flow"
                  aria-label="React to ASP.NET Core API to PostgreSQL"
                >
                  <span>React</span>
                  <i aria-hidden="true" />
                  <span>ASP.NET Core API</span>
                  <i aria-hidden="true" />
                  <span>PostgreSQL</span>
                </div>
              ) : (
                <span>
                  {p.id === "guardify"
                    ? "Track · Alert · Monitor"
                    : "Choose · Practice · Review"}
                </span>
              )}
            </div>
            <div className="project-copy">
              <p className="eyebrow">{p.category}</p>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <ul className="tags">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <ul className="project-points">
                {p.points.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <div className="profiles">
                {p.live && (
                  <a className="button primary" href={p.live}>
                    Open live demo <ArrowUpRight size={16} />
                  </a>
                )}
                {p.href && (
                  <a className="text-link" href={p.href}>
                    View source <ArrowUpRight size={16} />
                  </a>
                )}
                {p.paper && (
                  <a className="text-link" href={p.paper}>
                    Read paper <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
