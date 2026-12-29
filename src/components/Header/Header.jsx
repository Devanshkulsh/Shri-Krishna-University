import "./Header.css";
import { useEffect, useRef, useState } from "react";
import Icon from "../Icon";
import { sections, utility, journals, url, apply } from "../../data/navigation";

const searchable = [
  ...Object.entries(sections),
  ["Resources", [...utility.filter(([, path]) => path), ...journals]],
];
function Links({ items }) {
  return items.map(([label, path]) => (
    <a key={label} href={url(path)}>
      {label}
    </a>
  ));
}
function Brand() {
  return (
    <a href="/" className="brand">
      <img src="/crest.png" alt="SKU crest" />
      <span>
        <strong>SHRI KRISHNA UNIVERSITY</strong>
        <b lang="hi">श्री कृष्ण विश्वविद्यालय, सागर रोड, छतरपुर, मध्य प्रदेश</b>
        <small lang="hi">विद्या सर्वस्व पूजनम्</small>
      </span>
    </a>
  );
}
export default function Header() {
  const [open, setOpen] = useState("");
  const [mobile, setMobile] = useState(false);
  const [query, setQuery] = useState("");
  const header = useRef(null);
  const trigger = useRef(null);
  const hamburger = useRef(null);
  function toggle(label, event) {
    trigger.current = event.currentTarget;
    setOpen(open === label ? "" : label);
    setQuery("");
  }
  useEffect(() => {
    const outside = (event) => {
      if (!header.current.contains(event.target)) {
        setOpen("");
        setMobile(false);
      }
    };
    const escape = (event) => {
      if (event.key !== "Escape") return;
      if (open) {
        setOpen("");
        trigger.current?.focus();
      } else if (mobile) {
        setMobile(false);
        hamburger.current.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open, mobile]);
  function dropdown(label, items) {
    return (
      <div className="menu-item" key={label}>
        <button
          className={
            open === label || (!open && label === "Admissions") ? "active" : ""
          }
          onClick={(e) => toggle(label, e)}
          aria-expanded={open === label}
        >
          {label}
          <Icon name="down" size={10} />
        </button>
        {open === label && (
          <div className="dropdown">
            <Links items={items} />
          </div>
        )}
      </div>
    );
  }
  const results = searchable.flatMap(([group, items]) =>
    items.filter(([name]) =>
      (group + " " + name).toLowerCase().includes(query.trim().toLowerCase()),
    ),
  );
  return (
    <header ref={header}>
      <div className="mast">
        <Brand />
        <button
          ref={hamburger}
          className="hamburger"
          aria-label={mobile ? "Close navigation" : "Open navigation"}
          aria-expanded={mobile}
          aria-controls="navigation"
          onClick={() => {
            setMobile(!mobile);
            setOpen("");
          }}
        >
          <Icon name={mobile ? "close" : "menu"} />
        </button>
        <div id="navigation" className={"nav-area " + (mobile ? "shown" : "")}>
          <nav className="utility" aria-label="University resources">
            {utility.map(([label, path]) =>
              path ? (
                <a key={label} href={url(path)}>
                  {label}
                </a>
              ) : (
                <span key={label} title="Radio stream unavailable">
                  {label}
                </span>
              ),
            )}
            {dropdown("E-Journal", journals)}
          </nav>
          <nav className="primary" aria-label="Main navigation">
            {Object.entries(sections).map(([label, items]) =>
              dropdown(label, items),
            )}
            <a href={url("/")}>NIRF</a>
            <button
              className="search-toggle"
              aria-label="Search university links"
              aria-expanded={open === "Search"}
              onClick={(e) => toggle("Search", e)}
            >
              <Icon name="search" />
            </button>
            <a className="apply" href={apply}>
              Apply Now <Icon name="external" size={15} />
            </a>
          </nav>
          {open === "Search" && (
            <section className="search-panel">
              <label htmlFor="search">Search university links</label>
              <input
                id="search"
                autoFocus
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search admissions, faculties and more"
              />
              <div className="search-results">
                {results.length ? (
                  <Links items={results} />
                ) : (
                  <p>No matching links.</p>
                )}
              </div>
            </section>
          )}
        </div>
      </div>
    </header>
  );
}
