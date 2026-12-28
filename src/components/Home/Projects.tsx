import { ArrowUpRight, ClipboardCheck, MapPin, BookOpen } from "lucide-react";

const projects = [
  {
    id: "assignment",
    category: "Academic workflows",
    title: "Assignment & Submission Management System",
    summary: "A platform for teachers to assign and grade work and for students to submit work and track feedback.",
    details: "The ASP.NET Core API enforces role and ownership checks for Admin, Teacher and Student workflows. Status history records submission changes, and teachers can export records. The repository includes xUnit tests and a CI workflow.",
    stack: ["C#", "ASP.NET Core", "EF Core", "PostgreSQL", "React", "xUnit"],
    href: "https://github.com/Joy-Kumar-Bhuiyan/Assignment-SubmissionManagementSystem",
    link: "View source",
    live: "https://assignment-submission-demo.onrender.com/",
    Icon: ClipboardCheck,
    flow: ["Assign", "Submit", "Grade"],
  },
  {
    id: "guardify",
    category: "Real-time safety & research",
    title: "Guardify",
    summary: "A women’s safety application that pairs live location tracking with emergency alerts.",
    details: "Firebase handles authentication and Firestore updates. Leaflet and OpenStreetMap display location data. I co-authored the accompanying ICCIT 2025 paper, “Guardify: Towards Safer Communities with Real-Time Women’s Safety Application.”",
    stack: ["Vue 3", "Node.js", "Express", "Firebase", "Leaflet"],
    href: "https://github.com/Joy-Kumar-Bhuiyan/Guardify-women-s-safety-tacker-app",
    link: "View source",
    paper: "https://doi.org/10.1109/ICCIT68739.2025.11491275",
    Icon: MapPin,
    flow: ["Track", "Alert", "Monitor"],
  },
  {
    id: "bangla-mcq",
    category: "Bangla learning tools",
    title: "Bangla MCQ Club",
    summary: "A Bangla multiple-choice practice app that opens directly to the home page without a sign-in step.",
    details: "I commissioned the project as a shared practice space. The single-profile experience puts learners straight into the question bank.",
    stack: ["Bangla UI", "Shared profile", "Web app"],
    href: "https://bangla-mcq-phase2.vercel.app",
    link: "Open live app",
    Icon: BookOpen,
    flow: ["Choose", "Practice", "Review"],
  },
];

export default function Projects() {
  return (
    <section className="wrap section" id="projects" aria-labelledby="work-heading">
      <div className="section-intro"><div><p className="eyebrow">Built & shipped</p><h2 className="section-title" id="work-heading">Selected work.</h2></div><p>Projects that show how I design systems, handle data, and turn requirements into usable software.</p></div>
      <div className="project-grid">
        {projects.map(({ id, category, title, summary, details, stack, href, link, live, paper, Icon, flow }) => (
          <article className="project" key={id} id={id}>
            <div className={`project-visual ${id}`}>
              <Icon aria-hidden="true" size={42} strokeWidth={1.35} />
              <ol aria-label="Project workflow">
                {flow.map(step => <li key={step}>{step}</li>)}
              </ol>
            </div>
            <div className="project-copy">
              <p className="eyebrow">{category}</p>
              <h3>{title}</h3>
              <p>{summary}</p>
              <ul className="tags" aria-label="Project technologies and features">
                {stack.map(item => <li key={item}>{item}</li>)}
              </ul>
              <details><summary>Project details</summary><p>{details}</p></details>
              <div className="profiles">
                {live && <a className="text-link" href={live} aria-label={`Open live demo for ${title}`}>Open live demo <ArrowUpRight size={17} /></a>}
                <a className="text-link" href={href} aria-label={`${link} for ${title}`}>{link} <ArrowUpRight size={17} /></a>
                {paper && <a className="text-link" href={paper}>Read the paper <ArrowUpRight size={17} /></a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
