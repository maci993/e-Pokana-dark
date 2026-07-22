import { useEffect, useState } from "react";
import classes from "./Countdown.module.css";

const weddingDate = new Date("2026-09-12T15:00:00");

const calculate = () => {
  const now = new Date().getTime();
  const diff = weddingDate.getTime() - now;

  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

function Ring({ value, max, label, big }) {
  const pct = Math.min(100, (value / max) * 100);

  return (
    <div className={`${classes.ring} ${big ? classes.ringBig : ""}`}>
      <div
        className={classes.ringTrack}
        style={{ "--pct": `${pct}%` }}
      >
        <div className={classes.ringInner}>
          <span className={classes.value}>{value}</span>
        </div>
      </div>
      <span className={classes.label}>{label}</span>
    </div>
  );
}

function Countdown() {
  const [time, setTime] = useState(calculate());

  useEffect(() => {
    const timer = setInterval(() => setTime(calculate()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="countdown" className={`section ${classes.countdownWrapper}`}>
      <div className="container">
        <div className={classes.heading} data-reveal>
          <span className="sectionLabel">Останува уште</span>
          <h2 className="sectionTitle">Го одбројуваме нашиот ден</h2>
        </div>

        <div className={classes.rings} data-reveal data-reveal-delay="1">
          <Ring value={time.days} max={100} label="Дена" big />
          <Ring value={time.hours} max={24} label="Часа" />
          <Ring value={time.minutes} max={60} label="Минути" />
          <Ring value={time.seconds} max={60} label="Секунди" />
        </div>
      </div>
    </section>
  );
}

export default Countdown;