import { useEffect, useState } from "react";
import classes from "./Gallery.module.css";

const photos = [
  "/gallery-1.jpg",
  "/gallery-5.jpg",
  "/gallery-2.jpg",
  "/gallery-6.jpg",
  "/gallery-4.jpg",
  "/gallery-7.jpg",
  "/gallery-8.jpg",
];

const COLUMN_COUNT = 3;

const buildColumns = () => {
  const columns = Array.from({ length: COLUMN_COUNT }, () => []);
  photos.forEach((src, i) => columns[i % COLUMN_COUNT].push(src));
  return columns;
};

const Gallery = () => {
  const [lightbox, setLightbox] = useState(null);
  const columns = buildColumns();

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setLightbox(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="gallery" className={`section ${classes.gallery}`}>
      <div className="container">
        <div className={classes.heading} data-reveal>
          <span className="sectionLabel">Моменти</span>
          <h2 className="sectionTitle">Нашата галерија</h2>
        </div>

        <div className={classes.grid}>
          {columns.map((col, colIndex) => (
            <div className={classes.column} key={colIndex}>
              {col.map((src, i) => {
                const isLast = i === col.length - 1;
                return (
                  <div
                    key={src}
                    className={`${classes.item} ${isLast ? classes.itemStretch : ""}`}
                    data-reveal
                    data-reveal-delay={String((i % 4) + 1)}
                    onClick={() => setLightbox(src)}
                  >
                    <img src={src} alt="" loading="lazy" className="bwPhoto" />
                    <div className={classes.overlay}>
                      <span>+</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {lightbox && (
        <div className={classes.lightbox} onClick={() => setLightbox(null)}>
          <button className={classes.close} onClick={() => setLightbox(null)}>
            ✕
          </button>
          <img src={lightbox} alt="" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
};

export default Gallery;
