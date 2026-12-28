import { ArrowUpRight, Mail } from "lucide-react";
import { profile } from "../../profile";

export default function Contact() {
  return (
    <section className="wrap section contact" id="contact" aria-labelledby="contact-heading">
      <div>
        <h2 className="section-title" id="contact-heading">Get in touch.</h2>
        <p>I’m interested in C#/.NET backend and software engineering roles.</p>
      </div>
      <div className="contact-actions">
        <a className="button primary" href={`mailto:${profile.email}`}><Mail size={18} /> {profile.email}</a>
        <div className="profiles">
          {([["GitHub", profile.github], ["LinkedIn", profile.linkedin], ["Codeforces", profile.codeforces]]).map(([label, href]) => (
            <a className="text-link" href={href} key={label}>{label} <ArrowUpRight size={15} /></a>
          ))}
        </div>
      </div>
    </section>
  );
}
