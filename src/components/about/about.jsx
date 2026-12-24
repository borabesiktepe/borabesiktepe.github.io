import { motion } from "framer-motion";
import artworks from "../artworks-page/artworks.json";
import "./about.css";

const CONTACTS = [
  { label: "Email", href: "mailto:borabesiktepe@gmail.com" },
  { label: "Instagram", href: "https://www.instagram.com/borabesiktepe/" },
  { label: "ArtStation", href: "https://www.artstation.com/borabesiktepe" },
];

// The bio set as a poster. Display words are written in capitals in the
// source so Turkish İ stays correct (CSS uppercasing would give I).
const LINES = [
  <><b className="about-box">SELF-TAUGHT</b> <i>illustrator</i></>,
  <><i>&amp;</i> ENGINEER <i>making</i></>,
  <><b className="about-box">DIGITAL</b> DRAWINGS</>,
  <><i>from</i> İSTANBUL,</>,
  <>TÜRKİYE.</>,
];

// `variant` is only set by the /lab page, to compare other entrances.
const About = ({ variant }) => (
  <motion.main
    className={variant ? `about about-v-${variant}` : "about"}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.4 }}
  >
    <h1 className="about-sr">About Bora Beşiktepe</h1>

    <p
      className="about-manifesto"
      aria-label="Self-taught illustrator and engineer, making digital drawings, from İstanbul, Türkiye."
    >
      {LINES.map((line, i) => (
        <span
          key={i}
          className="about-line"
          style={{ "--n": i }}
          aria-hidden="true"
        >
          <span className="about-text">{line}</span>
          {/* Top half of the off-register entrance; see about.css. */}
          <span className="about-text about-slice">{line}</span>
        </span>
      ))}
    </p>

    <div className="about-strip t-mono">
      <span className="about-strip-info">
        {artworks.length} works · © {new Date().getFullYear()}
      </span>
      {CONTACTS.map((c) => (
        <a
          key={c.label}
          href={c.href}
          {...(c.href.startsWith("http")
            ? { target: "_blank", rel: "noreferrer" }
            : {})}
        >
          {c.label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  </motion.main>
);

export default About;
