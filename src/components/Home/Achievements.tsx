const standings = [
  ["Winner", "EEE Day 2026 Programming Contest", "https://toph.co/contests/training/u8dhbfx/standings"],
  ["1st runner-up", "CoU Divisional IUPC", "https://coderoj.com/c/cou-iupc-2025-div/standings"],
  ["51st", "ICPC Dhaka Regional 2025", "https://icpc.global/regionals/finder/Dhaka-2026/standings"],
  ["8th", "NWU IUPC 2025", "https://www.coderoj.com/c/nwu-cse-fest-2025/standings"],
  ["16th", "IIUC IUPC 2025", "https://toph.co/c/inter-university-iiuc-tech-fest-2025/standings"],
  ["25th", "SUST IUPC 2026", "https://toph.co/c/sust-inter-university-2026/standings"],
  ["56th", "DUET IUPC 2025", "https://toph.co/c/duet-inter-university-iupc-2025/standings"],
  ["59th", "MU IUPC 2025", "https://toph.co/c/inter-university-mu-cse-fest-2025/standings"],
  ["60th", "CUET IUPC 2025", "https://toph.co/c/cuet-iupc-2025/standings"],
  ["90th", "UIU IUPC 2025", "https://bapsoj.org/contests/uiu-inter-university-programming-contest-2025/standings"],
];

export default function Achievements() {
  return <section className="wrap section" id="achievements" aria-labelledby="achievements-heading">
    <p className="eyebrow">Competitive programming</p>
    <h2 className="section-title" id="achievements-heading">Achievements & standings.</h2>
    <div className="achievement-highlights">
      <div><strong>Expert</strong><span>Codeforces · max rating 1610</span></div>
      <div><strong>3,000+</strong><span>Problems solved across online judges</span></div>
      <div><strong>Trainer</strong><span>DSA and problem solving · CSTE Club</span></div>
    </div>
    <div className="standings-grid">{standings.map(([rank, contest]) =>
      <div className="standing" key={contest}><strong>{rank}</strong><span>{contest}</span></div>
    )}</div>
    <p className="achievement-footnote">Problem setter and judge · Intra NSTU Programming Contest 2026</p>
    <div className="prize-gallery" aria-label="Prize photos coming soon">
      <h3>Moments from the stage.</h3>
      <p>Prize ceremony photos will appear here.</p>
      <div className="prize-slots" aria-hidden="true"><div></div><div></div><div></div></div>
    </div>
  </section>;
}
