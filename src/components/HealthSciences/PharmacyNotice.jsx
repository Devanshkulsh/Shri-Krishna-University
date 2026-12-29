import Icon from "../Icon";
import { url } from "../../data/navigation";

const schedule = [
  { label: "Last date to apply", date: "1 Jan 2027", detail: "Application fee ₹2,000" },
  { label: "With late fee", date: "2–7 Jan 2027", detail: "Application fee ₹2,500" },
  { label: "Entrance examination", date: "17 Jan 2027", detail: "12:00 PM to 2:00 PM" },
];

export default function PharmacyNotice() {
  return (
    <article className="pharmacy-notice">
      <p className="health-kicker"><span /> Pharmacy · 2026–27</p>
      <h2>Ph.D. Entrance<br />Examination</h2>
      <p className="pharmacy-hindi" lang="hi">पीएच.डी. प्रवेश परीक्षा – फार्मेसी</p>

      <ol className="exam-schedule">
        {schedule.map(({ label, date, detail }) => (
          <li key={label}>
            <span>{label}</span>
            <strong>{date}</strong>
            <small>{detail}</small>
          </li>
        ))}
      </ol>

      <div className="exam-actions">
        <a className="cta" href={url("/PhD-Entrance-Registration")}>Apply Now <Icon name="arrow" size={16} /></a>
        <a href={url("/Home/PhDPharmacyEntrance2026")}>Syllabus</a>
        <a href={url("/PhD-Entrance-Status")}>Application Status</a>
      </div>
      <div className="exam-help">
        <p>Eligibility and admission as per UGC guidelines.</p>
        <p>Research Cell · <a href="tel:+916262618006">6262618006</a> / <a href="tel:+916262618003">6262618003</a></p>
      </div>
    </article>
  );
}
