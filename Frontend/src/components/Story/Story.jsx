import classes from "./Story.module.css";

const Story = () => {
  return (
    <section id="story" className={`section ${classes.story}`}>
      <div className={`container ${classes.grid}`}>
        <div className={classes.imageWrap} data-reveal>
          <img src="/gallery-3.jpg" alt="Ана и Стефан" className="bwPhoto" />
          <div className={classes.frameAccent} />
        </div>

        <div className={classes.text} data-reveal data-reveal-delay="1">
          <span className="sectionLabel">Нашата приказна</span>
          <h2 className="sectionTitle">Од случајна средба до заедничкиот пат</h2>
          <p>
            Се запознавме еден септемвриски ден, сосема случајно, а веднаш
            почувствувавме дека тоа не е случајност. Оттогаш заедно чекориме
            низ секој ден – низ смеа, патувања и мали секојдневни радости.
          </p>
          <p>
            Сега сакаме да го започнеме следното поглавје засекогаш, а тоа
            поглавје нема да биде исто без вас. Затоа, со задоволство ве
            покануваме да бидете дел од нашиот најубав ден.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Story;