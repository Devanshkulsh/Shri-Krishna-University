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
  return (
    <section className="approval-section" aria-labelledby="approval-title">
      <div className="approval-heading">
        <h2 id="approval-title">Approvals <span>&amp;</span> Accreditations</h2>
      </div>
      <div className="approval-window">
        <div className="approval-track">
          <LogoRow />
          <LogoRow duplicate />
        </div>
      </div>
    </section>
  );
}
