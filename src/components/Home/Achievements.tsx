const standings = [
  ["Winner", "EEE Day 2026 Programming Contest"],
  ["1st runner-up", "CoU Divisional IUPC"],
  ["52nd", "ICPC Dhaka Regional 2025"],
  ["8th", "NWU IUPC 2025"],
  ["16th", "IIUC IUPC 2025"],
  ["25th", "SUST IUPC 2026"],
  ["56th", "DUET IUPC 2025"],
  ["59th", "MU IUPC 2025"],
  ["60th", "CUET IUPC 2025"],
  ["90th", "UIU IUPC 2025"],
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
  </section>;
}
