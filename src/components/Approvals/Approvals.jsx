import { useState } from "react";
import "./Approvals.css";

const organisations = [
  ["regulatory", "M.P. Private University Regulatory Commission"],
  ["pci", "Pharmacy Council of India"],
  ["ugc", "University Grants Commission (India)"],
  ["ncte", "National Council for Teacher Education"],
  ["aiu", "Association of Indian Universities"],
  ["bci", "Bar Council of India"],
  ["govt-press", "Government Press of M.P."],
  ["paramedical", "M.P. Paramedical Council"],
];

function LogoRow({ duplicate = false }) {
  return (
    <ul className="approval-row" aria-hidden={duplicate || undefined}>
      {organisations.map(([file, name]) => (
        <li className="approval-plaque" key={file}>
          <img src={`/approvals/${file}.png`} alt={duplicate ? "" : name} width="259" height="95" />
        </li>
      ))}
    </ul>
  );
}

export default function Approvals() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="approval-section" aria-labelledby="approval-title">
      <div className="approval-heading">
        <h2 id="approval-title">Approvals <span>&amp;</span> Accreditations</h2>
        <button type="button" aria-controls="approval-track" onClick={() => setPaused(!paused)}>
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
            <path d={paused ? "M4 2l9 6-9 6z" : "M3 2h3v12H3zm7 0h3v12h-3z"} />
          </svg>
          {paused ? "Resume motion" : "Pause motion"}
        </button>
      </div>
      <div className="approval-window">
        <div id="approval-track" className="approval-track" data-paused={paused}>
          <LogoRow />
          <LogoRow duplicate />
        </div>
      </div>
    </section>
  );
}
