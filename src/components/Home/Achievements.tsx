import { Count } from "./AnimatedText";
import { profile } from "../../profile";
const standings = [
  ["8th", "NWU CSE Fest IUPC"],
  ["16th", "IIUC Tech Fest IUPC"],
  ["25th", "SUST CSE Fest IUPC"],
  ["56th", "DUET IUPC 2025"],
  ["59th", "MU CSE Fest IUPC 2025"],
  ["60th", "CUET IUPC 2025"],
  ["90th", "UIU IUPC 2025"],
  ["92nd", "KUET IUPC 2025"],
];
export default function Achievements() {
  return (
    <section
      className="wrap section"
      id="achievements"
      aria-labelledby="achievements-heading"
    >
      <p className="eyebrow">04 / Competitive programming</p>
      <h2 className="section-title" id="achievements-heading">
        Practice. Compete. Improve.
      </h2>
      <div className="achievement-highlights">
        <div className="achievement-expert" data-reveal>
          <span>Codeforces</span>
          <strong>Expert</strong>
          <span>
            Max rating <Count value={1610} />
          </span>
        </div>
        <div data-reveal>
          <span>ICPC Dhaka Regional 2025</span>
          <strong>51st</strong>
        </div>
        <div data-reveal>
          <span>EEE Day 2026 Programming Contest</span>
          <strong>Winner</strong>
        </div>
        <div data-reveal>
          <span>CoU Divisional IUPC</span>
          <strong>1st runner-up</strong>
        </div>
      </div>
      <div className="standings-grid">
        {standings.map(([rank, title]) => (
          <div className="standing" key={title} data-reveal>
            <strong>{rank}</strong>
            <span>{title}</span>
          </div>
        ))}
      </div>
      <div className="judge-panel">
        <div>
          <strong>
            <Count value={3000} suffix="+" />
          </strong>
          <p>Problems solved across online judges</p>
        </div>
        <div className="judge-links">
          <a href={profile.codeforces}>Codeforces</a>
          <a href="https://www.codechef.com/users/joy_saha_cste">CodeChef</a>
          <a href="https://atcoder.jp/users/Joy_saha">AtCoder</a>
          <a href="https://toph.co/u/joysaha7062">Toph</a>
          <a href="https://vjudge.net/user/JoySaha">VJudge</a>
        </div>
      </div>
      <div className="prize-gallery">
        <h3>Moments from the stage.</h3>
        <p>Prize ceremony photos coming soon.</p>
        <div
          className="prize-slots"
          role="group"
          aria-label="Three reserved spaces for prize ceremony photos"
        >
          <div />
          <div />
          <div />
        </div>
      </div>
    </section>
  );
}
