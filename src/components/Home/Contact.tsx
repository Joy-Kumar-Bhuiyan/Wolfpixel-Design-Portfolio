import { useState } from "react";
import { Mail, Copy, Phone } from "lucide-react";
import { profile } from "../../profile";
export default function Contact() {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setMessage("Email copied.");
    } catch {
      setMessage("Copy unavailable. Select the email address above.");
    }
  }
  return (
    <section
      className="wrap section contact"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div>
        <p className="eyebrow">08 / Let’s connect</p>
        <h2 className="section-title" id="contact-heading">
          Let’s build
          <br />
          something useful.
        </h2>
        <p>
          Open to entry-level C#/.NET backend and software engineering roles.
        </p>
        <p>Chattogram, Bangladesh · Open to work anywhere</p>
      </div>
      <div className="contact-actions">
        <a className="button primary" href={`mailto:${profile.email}`}>
          <Mail size={18} />
          {profile.email}
        </a>
        <button className="button secondary" onClick={copy}>
          <Copy size={16} />
          Copy email
        </button>
        <a className="button secondary" href="tel:+8801628687062"><Phone size={18} />01628687062</a>
        <p role="status">{message}</p>
        <div className="profiles">
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
        </div>
      </div>
    </section>
  );
}
