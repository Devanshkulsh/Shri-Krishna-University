import PharmacyNotice from "./PharmacyNotice";
import AyurvedaFeature from "./AyurvedaFeature";
import "./HealthSciences.css";

export default function HealthSciences() {
  return (
    <section className="health-sciences" aria-label="Health sciences admissions">
      <PharmacyNotice />
      <AyurvedaFeature />
    </section>
  );
}
