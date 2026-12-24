import { useEffect, useRef } from "react";
import "./site-footer.css";

const CONTACTS = [
  { label: "Instagram", href: "https://www.instagram.com/borabesiktepe/" },
  { label: "ArtStation", href: "https://www.artstation.com/borabesiktepe" },
  { label: "Email", href: "mailto:borabesiktepe@gmail.com" },
];

// One contact strip for the whole site, fixed to the bottom of the window. It
// sits outside the page transitions, so it stays put when the page changes.
// Its height goes into --footer-h so each page can leave room for it.
export default function SiteFooter() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const root = document.documentElement;
    const set = () =>
      root.style.setProperty("--footer-h", `${el.offsetHeight}px`);
    set();
    const observer = new ResizeObserver(set);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <footer ref={ref} className="site-footer t-mono">
      <span className="site-footer-info">Based in İstanbul</span>
      {CONTACTS.map((c) => (
        <a
          key={c.label}
          href={c.href}
          draggable={false}
          {...(c.href.startsWith("http")
            ? { target: "_blank", rel: "noreferrer" }
            : {})}
        >
          {c.label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </footer>
  );
}
