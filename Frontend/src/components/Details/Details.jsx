import { useState } from "react";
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
    time: "17:00ч",
    title: "Ресторан Александрија",
    address: "бул. Илинден бб, Скопје",
    image: "/reception.jpg",
    mapQuery: "Ресторан Александрија Скопје",
  },
];

const Details = () => {
  const [active, setActive] = useState("ceremony");
  const current = tabs.find((t) => t.key === active);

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
              className={`${classes.tab} ${active === tab.key ? classes.tabActive : ""}`}
              onClick={() => setActive(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className={classes.card} data-reveal data-reveal-delay="2">
          <div className={classes.cardImage}>
            <img src={current.image} alt={current.title} />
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
