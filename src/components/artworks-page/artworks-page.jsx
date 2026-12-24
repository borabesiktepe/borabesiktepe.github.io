import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "./artworks-page.css";
import artworksData from "./artworks.json";
import Showcase from "../showcase";
import { artImage } from "../../utils/art";

const ALL_YEARS = "all";

// Card width at each grid breakpoint in artworks-page.css (4, 3, 2 columns).
const GRID_SIZES = "(max-width: 820px) 50vw, (max-width: 1100px) 34vw, 26vw";
// A year with one work may show it across two columns or the whole row.
const SOLO_SIZES = "(max-width: 820px) 100vw, (max-width: 1100px) 68vw, 52vw";

const artworks = [...artworksData].sort(
  (a, b) => Number(b.year) - Number(a.year)
);

const years = [...new Set(artworks.map((artwork) => artwork.year))];

// variant is set only by the /lab page, to try layouts side by side.
const ArtworksPage = ({ variant }) => {
  const [selectedYear, setSelectedYear] = useState(ALL_YEARS);
  const [openIndex, setOpenIndex] = useState(null);

  const visibleArtworks = useMemo(
    () =>
      selectedYear === ALL_YEARS
        ? artworks
        : artworks.filter((artwork) => artwork.year === selectedYear),
    [selectedYear]
  );

  // Split the visible list into one block per year, keeping each artwork's
  // index in the flat list so the viewer can page through all of them.
  const yearGroups = useMemo(() => {
    const groups = [];
    visibleArtworks.forEach((artwork, index) => {
      let group = groups[groups.length - 1];
      if (!group || group.year !== artwork.year) {
        group = { year: artwork.year, items: [] };
        groups.push(group);
      }
      group.items.push({ artwork, index });
    });
    return groups;
  }, [visibleArtworks]);

  const filters = [ALL_YEARS, ...years];

  return (
    <motion.div
      className={
        variant ? `artworks-layout artworks-v-${variant}` : "artworks-layout"
      }
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="artworks-content">
        <header className="artworks-header">
          <h1 className="t-display">
            Works
            <span className="artworks-count t-mono">
              {String(visibleArtworks.length).padStart(2, "0")}
            </span>
          </h1>

          <nav className="artworks-filters t-mono" aria-label="Filter by year">
            {filters.map((year) => {
              const isActive = selectedYear === year;
              return (
                <button
                  type="button"
                  key={year}
                  className={isActive ? "is-active" : ""}
                  aria-pressed={isActive}
                  onClick={() => setSelectedYear(year)}
                >
                  {year === ALL_YEARS ? "All" : year}
                </button>
              );
            })}
          </nav>
        </header>

        <main className="artworks-main">
          <AnimatePresence mode="popLayout" initial={false}>
            {yearGroups.map((group) => (
              <motion.section
                key={group.year}
                className={
                  group.items.length === 1
                    ? "artworks-year is-solo"
                    : "artworks-year"
                }
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="artworks-yearband" aria-hidden="true">
                  <span>{group.year}</span>
                  <span>{group.year}</span>
                  <span>{group.year}</span>
                </div>
                <h2 className="artworks-year-label">{group.year}</h2>
                <motion.ul className="artworks-grid" layout>
                  <AnimatePresence mode="popLayout" initial={false}>
                    {group.items.map(({ artwork, index }) => (
                      <motion.li
                        key={artwork.imageUrl}
                        layout
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
                      >
                        <button
                          type="button"
                          className="artwork-card"
                          onClick={() => setOpenIndex(index)}
                          aria-label={`Open artwork from ${artwork.date} ${artwork.year}`}
                        >
                          <span className="artwork-card-frame">
                            <img
                              {...artImage(artwork.imageUrl)}
                              sizes={
                                variant && group.items.length === 1
                                  ? variant === "full"
                                    ? "100vw"
                                    : SOLO_SIZES
                                  : GRID_SIZES
                              }
                              alt={`Bora Beşiktepe, artwork from ${artwork.year}`}
                              loading={index < 8 ? "eager" : "lazy"}
                              decoding="async"
                            />
                          </span>
                          <span className="artwork-card-meta">
                            <span>Nº {String(index + 1).padStart(3, "0")}</span>
                            <span>{artwork.date}</span>
                          </span>
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </motion.ul>
              </motion.section>
            ))}
          </AnimatePresence>
        </main>
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <Showcase
            items={visibleArtworks}
            index={openIndex}
            onIndexChange={setOpenIndex}
            onClose={() => setOpenIndex(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ArtworksPage;
