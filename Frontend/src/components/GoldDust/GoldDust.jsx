import { useMemo } from "react";
import classes from "./GoldDust.module.css";

const GoldDust = ({ count = 26, className = "" }) => {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 1 + Math.random() * 2.4,
        duration: 8 + Math.random() * 12,
        delay: Math.random() * 10,
        drift: -40 + Math.random() * 80,
      })),
    [count]
  );

  return (
    <div className={`${classes.field} ${className}`} aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className={classes.particle}
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            "--drift": `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
};

export default GoldDust;
