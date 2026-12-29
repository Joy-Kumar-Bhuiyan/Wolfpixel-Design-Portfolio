import { Count } from "./AnimatedText";
import { profile } from "../../profile";
const standings = [
  ["8th", "NWU CSE Fest IUPC", "https://www.coderoj.com/c/nwu-cse-fest-2025/standings"],
  ["16th", "IIUC Tech Fest IUPC", "https://toph.co/c/inter-university-iiuc-tech-fest-2025/standings"],
  ["25th", "SUST CSE Fest IUPC", "https://toph.co/c/sust-inter-university-2026/standings"],
  ["56th", "DUET IUPC 2025", "https://toph.co/c/duet-inter-university-iupc-2025/standings"],
  ["59th", "MU CSE Fest IUPC 2025", "https://toph.co/c/inter-university-mu-cse-fest-2025/standings"],
  ["60th", "CUET IUPC 2025", "https://toph.co/c/cuet-iupc-2025/standings"],
  ["90th", "UIU IUPC 2025", "https://bapsoj.org/contests/uiu-inter-university-programming-contest-2025/standings"],
  ["92nd", "KUET IUPC 2025", "https://bapsoj.org/contests/miaki-presents-kuet-iupc-onsite-2025/standings"],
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
          <strong><a href={profile.codeforces}>Expert</a></strong>
          <span>
            Max rating <Count value={1610} />
          </span>
        </div>
        <div data-reveal>
          <span>ICPC Dhaka Regional 2025</span>
          <strong><a href="https://icpc.global/regionals/finder/Dhaka-2026/standings">51st</a></strong>
        </div>
        <div data-reveal>
          <span>EEE Day 2026 Programming Contest</span>
          <strong><a href="https://toph.co/contests/training/u8dhbfx/standings">Winner</a></strong>
        </div>
        <div data-reveal>
          <span>CoU Divisional IUPC</span>
          <strong><a href="https://coderoj.com/c/cou-iupc-2025-div/standings">1st runner-up</a></strong>
        </div>
      </div>
      <div className="standings-grid">
        {standings.map(([rank, title, url]) => (
          <div className="standing" key={title} data-reveal>
            <strong>{url ? <a href={url}>{rank}</a> : rank}</strong>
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
