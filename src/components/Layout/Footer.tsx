import { ArrowUp } from "lucide-react";
import { profile } from "../../profile";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a className="text-link" href="#top">Back to top <ArrowUp size={16} /></a>
      </div>
    </footer>
  );
}
