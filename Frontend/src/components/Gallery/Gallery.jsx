import { useEffect, useState } from "react";
import classes from "./Gallery.module.css";

const photos = [
  "/gallery-1.jpg",
  "/gallery-2.jpg",
  "/gallery-3.jpg",
  "/gallery-4.jpg",
  "/hero-1.jpg",
  "/ceremony.jpg",
];

const Gallery = () => {
  const [lightbox, setLightbox] = useState(null);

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
          {photos.map((src, i) => (
            <div
              key={src}
              className={classes.item}
              data-reveal
              data-reveal-delay={String((i % 4) + 1)}
              onClick={() => setLightbox(src)}
            >
              <img src={src} alt="" loading="lazy" />
              <div className={classes.overlay}>
                <span>+</span>
              </div>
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