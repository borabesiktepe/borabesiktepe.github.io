import { motion } from "framer-motion";
import "./about.css";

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
  </motion.main>
);

export default About;
