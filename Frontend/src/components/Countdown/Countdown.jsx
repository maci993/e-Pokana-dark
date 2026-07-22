import { useEffect, useState } from "react";
import GoldDust from "../GoldDust/GoldDust.jsx";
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

const pad = (n) => String(n).padStart(2, "0");

function Countdown() {
  const [time, setTime] = useState(calculate());

  useEffect(() => {
    const timer = setInterval(() => setTime(calculate()), 1000);
    return () => clearInterval(timer);
  }, []);

  const items = [
    { value: time.days, label: "Дена" },
    { value: time.hours, label: "Часа" },
    { value: time.minutes, label: "Минути" },
    { value: time.seconds, label: "Секунди" },
  ];

  return (
    <section id="countdown" className={`section ${classes.countdownWrapper}`}>
      <div className={classes.backdrop} />
      <GoldDust count={16} />

      <div className="container">
        <div className={classes.heading} data-reveal>
          <span className="sectionLabel">Останува уште</span>
        </div>

        <div className={classes.cards} data-reveal data-reveal-delay="1">
          {items.map((item) => (
            <div className={classes.card} key={item.label}>
              <span className={classes.num} key={item.value}>
                {pad(item.value)}
              </span>
              <span className={classes.label}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Countdown;
