import GoldDust from "../GoldDust/GoldDust.jsx";
import classes from "./Footer.module.css";

const Footer = () => {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className={classes.footer}>
      <GoldDust count={12} />
      <p className={classes.names}>Ана &amp; Стефан</p>
      <p className={classes.tagline}>12 . 09 . 2026</p>
      <button className={classes.toTop} onClick={scrollTop} aria-label="Кон почетокот">
        ↑
      </button>
    </footer>
  );
};

export default Footer;
