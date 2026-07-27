import { useEffect, useRef, useState } from "react";
import GoldDust from "../GoldDust/GoldDust.jsx";
import classes from "./Hero.module.css";

const images = ["/hero-1.jpg", "/hero-2.jpg", "/hero-3.jpg"];

const Hero = () => {
  const [active, setActive] = useState(0);
  const heroRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % images.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = (e) => {
    const hero = heroRef.current;
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    hero.style.setProperty("--glow-x", `${x}%`);
    hero.style.setProperty("--glow-y", `${y}%`);
  };

  return (
    <section
      id="hero"
      className={classes.hero}
      ref={heroRef}
      onMouseMove={handleMouseMove}
    >
      <div className={classes.slides}>
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`${classes.slide} ${i === active ? classes.slideActive : ""}`}
          />
        ))}
        <div className={classes.scrim} />
      </div>

      <GoldDust count={26} />
      <div className={classes.glow} />

      <div className={classes.content}>
        <p className={classes.eyebrow} data-reveal>
          Се венчаваме
        </p>
        <h1 className={classes.names} data-reveal data-reveal-delay="1">
          Мила <span>&amp;</span> Јован
        </h1>
        <div className={classes.rule} data-reveal data-reveal-delay="2" />
        <p className={classes.date} data-reveal data-reveal-delay="2">
          12 . 09 . 2026 — Скопје
        </p>
        <p className={classes.lead} data-reveal data-reveal-delay="3">
          Со голема радост ве покануваме да го споделите со нас
          најубавиот ден од нашиот живот.
        </p>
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

      <a href="#story" className={classes.scrollCue} aria-label="Скролувај надолу">
        <span />
      </a>
    </section>
  );
};

export default Hero;
