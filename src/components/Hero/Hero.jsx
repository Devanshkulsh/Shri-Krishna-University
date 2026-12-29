import Icon from "../Icon";
import { apply, tour } from "../../data/navigation";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow flex items-center gap-3">
          <span />
          Admissions open <i /> 2027–28
        </p>
        <h1 id="hero-title">
          Big ideas.
          <br />
          Bright <em>futures.</em>
        </h1>
        <p className="intro">
          Find your path at Shri Krishna University. Explore programmes that
          connect classroom learning with your future career.
        </p>
        <div className="actions flex flex-wrap items-center">
          <a className="cta" href={apply}>
            Explore Admissions <Icon name="arrow" />
          </a>
          <a className="tour" href={tour}>
            <span>
              <Icon name="play" size={13} />
            </span>
            Virtual Campus Tour
          </a>
        </div>
      </div>
    </section>
  );
}
