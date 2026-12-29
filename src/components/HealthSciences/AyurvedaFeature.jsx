import Icon from "../Icon";
import { site, url } from "../../data/navigation";

export default function AyurvedaFeature() {
  return (
    <article className="ayurveda-feature" aria-labelledby="ayurveda-title">
      <div className="ayurveda-cover">
        <h2 id="ayurveda-title">Department of<br />Ayurveda</h2>
        <p>Shri Krishna University, Chhatarpur (M.P.)</p>
      </div>
      <div className="ayurveda-body">
        <div className="ayurveda-programme">
          <div>
            <h3>B.A.M.S.</h3>
            <p>Bachelor of Ayurvedic Medicine and Surgery</p>
          </div>
          <dl><dt>Annual fees</dt><dd>₹3.15 lakh</dd></dl>
        </div>
        <a className="ayurveda-department-link" href={url("/department/ayurveda")}>Explore the department <Icon name="arrow" size={16} /></a>
      </div>
      <a className="ayurveda-hospital" href="https://skuayurvedic.com/">
        <img loading="lazy" width="44" height="44" alt="" src={site + "/Content/web/icon/sku-ayurvedic-hospital-logo.png"} />
        <span><strong>Shri Krishna Ayurvedic Hospital</strong><small>Visit hospital website</small></span>
        <Icon name="external" size={16} />
      </a>
    </article>
  );
}
