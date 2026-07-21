import { useEffect, useState } from "react";
import classes from "./Navbar.module.css";

const links = [
  { href: "#hero", label: "Дома" },
  { href: "#story", label: "Приказна" },
  { href: "#countdown", label: "Одбројување" },
  { href: "#details", label: "Детали" },
  { href: "#gallery", label: "Галерија" },
  { href: "#rsvp", label: "Потврда" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => setOpen(false);

  return (
    <header className={`${classes.navbar} ${scrolled ? classes.solid : ""}`}>
      <div className={classes.inner}>
        <a href="#hero" className={classes.brand} onClick={handleClick}>
          А <span>&amp;</span> С
        </a>

        <nav className={`${classes.links} ${open ? classes.open : ""}`}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={handleClick}>
              {link.label}
            </a>
          ))}
        </nav>

        <button
          className={`${classes.burger} ${open ? classes.burgerOpen : ""}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Мени"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
};

export default Navbar;