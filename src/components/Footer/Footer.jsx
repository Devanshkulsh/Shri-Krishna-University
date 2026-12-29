import { url } from "../../data/navigation";
import "./Footer.css";

const directory = {
  Media: [["Events", "/event-gallery"], ["Media Coverage", "/Media-Gallery"]],
  Programs: [
    ["Certificate Course", "/Course-admission/4"], ["Diploma Admissions", "/Course-admission/3"],
    ["Undergraduate", "/Course-admission/1"], ["Postgraduate", "/Course-admission/2"], ["Ph.D.", "/Course-admission/5"],
  ],
  Placements: [
    ["Placement Cell", "/training-and-placements"], ["Associated Recruiters"], ["Placement Record"], ["Recruiter Speak"], ["Placement Highlights"],
  ],
  Admissions: [
    ["Pharmacy Ph.D. entrance · 2026–27", "/Home/PhDPharmacyEntrance2026"], ["Admission Procedure"], ["Scholarship"], ["Payment Procedure"], ["Admission Assistance", "/Enquiry"],
    ["Admission Form", "/Registration/studentregistration"],
  ],
  "Other Links": [
    ["Gallery", "/event-gallery"], ["Careers", "/carrier"], ["Quick Query", "/Enquiry"], ["Contact Us", "/contact-us"],
  ],
};

const policies = [
  ["Refund and Cancellation Policy", "/Refund-and-Cancellation-policy"],
  ["Privacy Policy", "/Privacy-Policy"], ["Terms & Conditions", "/Terms-Conditions"], ["Disclaimer"], ["Site Map", "#university-directory"],
];

function FooterLinks({ items }) {
  return <ul>{items.map(([label, path]) => (
    <li key={label}>{path
      ? <a href={path.startsWith("#") ? path : url(path)}>{label}</a>
      : <span>{label}</span>}</li>
  ))}</ul>;
}

function Phone({ number, children }) {
  return <a href={'tel:+91' + number}>{children}</a>;
}

export default function Footer() {
  return (
    <footer className="university-footer">
      <div className="footer-shell">
        <div className="footer-contact">
          <div>
            <a className="footer-identity" href="/">
              <img src="/crest.png" width="72" height="72" alt="" />
              <div><strong>Shri Krishna University</strong><span>Vidya Sarvasva Pujnam</span></div>
            </a>
            <address>
              NH 86, Village Chauka, Sagar Road,<br />Chhatarpur, Madhya Pradesh
              <a className="footer-email" href="mailto:info@skuindia.com">info@skuindia.com</a>
            </address>
          </div>
          <div className="footer-hotlines">
            <div><h2>Admission enquiry</h2><Phone number="6262180303">+91 6262 180 303</Phone><Phone number="6262180707">+91 6262 180 707</Phone></div>
            <div><h2>Technical support</h2><Phone number="6262180909">+91 6262 180 909</Phone></div>
            <p>Landline <Phone number="7682241716">07682-241716</Phone> · <Phone number="7682248735">07682-248735</Phone></p>
          </div>
        </div>
        <nav id="university-directory" className="footer-directory" aria-label="University directory" tabIndex={-1}>
          {Object.entries(directory).map(([heading, items]) => (
            <div key={heading}>
              <div className="footer-directory-column">
                <h2>{heading}</h2>
                <FooterLinks items={items} />
              </div>
              <details className="footer-directory-disclosure">
                <summary>{heading}</summary>
                <FooterLinks items={items} />
              </details>
            </div>
          ))}
        </nav>
        <div className="footer-base">
          <nav aria-label="Policies and site map"><FooterLinks items={policies} /></nav>
          <p>Helpline <Phone number="6262180303">6262 180 303</Phone> · <Phone number="6262180909">6262 180 909</Phone></p>
          <small className="footer-credits">
            <span>© 2027 Shri Krishna University. All rights reserved.</span>
            <span>Developed &amp; maintained by <a href="https://ntechzy.in">Ntechzy Pvt. Ltd.</a></span>
          </small>
        </div>
      </div>
    </footer>
  );
}
