import { useEffect, useState } from "react";
import classes from "./Hero.module.css";

const images = ["/hero-1.jpg", "/hero-2.jpg", "/hero-3.jpg"];

const Hero = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className={classes.hero}>
      <div className={classes.textCol}>
        <p className={classes.eyebrow} data-reveal>
          Се венчаваме
        </p>
        <h1 className={classes.names} data-reveal data-reveal-delay="1">
          Ана <span>&amp;</span> Стефан
        </h1>
        <p className={classes.date} data-reveal data-reveal-delay="2">
          12 . 09 . 2026 — Скопје
        </p>
        <p className={classes.lead} data-reveal data-reveal-delay="3">
          Со голема радост ве покануваме да го споделите со нас
          најубавиот ден од нашиот живот.
        </p>
        <a href="#rsvp" className={classes.cta} data-reveal data-reveal-delay="4">
          Потврди присуство
        </a>
      </div>

      <div className={classes.imageCol}>
        <div className={classes.imageFrame}>
          {images.map((src, i) => (
            <img
              key={src}
              src={src}
              alt=""
              className={`${classes.slide} ${i === active ? classes.slideActive : ""}`}
            />
          ))}
          <div className={classes.dots}>
            {images.map((_, i) => (
              <span
                key={i}
                className={`${classes.dot} ${i === active ? classes.dotActive : ""}`}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        </div>
      </div>

      <a href="#story" className={classes.scrollCue} aria-label="Скролувај надолу">
        <span />
      </a>
    </section>
  );
};

export default Hero;