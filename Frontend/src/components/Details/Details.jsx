import { useRef, useState } from "react";
import classes from "./Details.module.css";

const tabs = [
  {
    key: "ceremony",
    label: "Церемонија",
    time: "15:00ч",
    title: "Соборен храм Свети Климент Охридски",
    address: "Плоштад Пресвета Богородица, Скопје",
    image: "/ceremony.jpg",
    mapQuery: "Соборен храм Свети Климент Охридски Скопје",
  },
  {
    key: "reception",
    label: "Свадбена прослава",
    time: "19:00ч",
    title: "Ресторан Ragusa Rooftop Скопје",
    address: "Ул. Св. Кирил и Методиј бр.1/1, Скопје, Македонија",
    image: "/reception.jpg",
    mapQuery: "Ресторан Ragusa Rooftop Скопје",
  },
];

const Details = () => {
  const [active, setActive] = useState("ceremony");
  const current = tabs.find((t) => t.key === active);
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * -6, y: y * 6 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section id="details" className={`section ${classes.details}`}>
      <div className="container">
        <div className={classes.heading} data-reveal>
          <span className="sectionLabel">Кога и каде</span>
          <h2 className="sectionTitle">Детали за денот</h2>
        </div>

        <div className={classes.tabs} data-reveal data-reveal-delay="1">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={`${classes.tab} cutCorner ${active === tab.key ? classes.tabActive : ""}`}
              onClick={() => setActive(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div
          className={classes.card}
          data-reveal
          data-reveal-delay="2"
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={resetTilt}
          style={{ transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)` }}
        >
          <div className={classes.cardImage}>
            <img src={current.image} alt={current.title} className="bwPhoto" />
            <span className={classes.time}>{current.time}</span>
          </div>
          <div className={classes.cardBody}>
            <h3>{current.title}</h3>
            <p>{current.address}</p>
            <a
              href={`https://www.google.com/maps/search/${encodeURIComponent(current.mapQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={classes.mapLink}
            >
              Погледни на мапа →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Details;
