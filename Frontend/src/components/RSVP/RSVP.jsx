import { useState } from "react";
import classes from "./RSVP.module.css";

const RSVP = () => {
  const [formData, setFormData] = useState({
    attendance: "",
    ime: "",
    prezime: "",
    guests: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAttendance = (value) => {
    setFormData({ ...formData, attendance: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.attendance) {
      setStatus("Ве молиме изберете дали доаѓате или не.");
      return;
    }

    setStatus("Се испраќа...");

    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setStatus("Успешно испратено! 💌");

      setFormData({ attendance: "", ime: "", prezime: "", guests: "", message: "" });
    } catch {
      setStatus("Грешка при испраќање. Обидете се повторно.");
    }
  };

  return (
    <section id="rsvp" className={`section ${classes.rsvp}`}>
      <div className={`container ${classes.inner}`}>
        <div className={classes.heading} data-reveal>
          <span className="sectionLabel">Ве очекуваме</span>
          <h2 className="sectionTitle">Потврдете го вашето присуство</h2>
          <p className={classes.sub}>Ве молиме потврдете до 20.08.2026</p>
        </div>

        <form className={classes.form} onSubmit={handleSubmit} data-reveal data-reveal-delay="1">
          <span className={classes.cornerTl} />
          <span className={classes.cornerTr} />
          <span className={classes.cornerBl} />
          <span className={classes.cornerBr} />

          <div className={classes.attendance}>
            <button
              type="button"
              className={`${classes.attBtn} cutCorner ${formData.attendance === "yes" ? classes.attActive : ""}`}
              onClick={() => handleAttendance("yes")}
            >
              <span>Со задоволство доаѓам</span>
              <span className={`${classes.check} ${formData.attendance === "yes" ? classes.checkVisible : ""}`}>✓</span>
            </button>
            <button
              type="button"
              className={`${classes.attBtn} cutCorner ${formData.attendance === "no" ? classes.attActive : ""}`}
              onClick={() => handleAttendance("no")}
            >
              <span>За жал, не можам</span>
              <span className={`${classes.check} ${formData.attendance === "no" ? classes.checkVisible : ""}`}>✓</span>
            </button>
          </div>

          <div className={classes.row}>
            <div className={classes.field}>
              <input
                type="text"
                name="ime"
                placeholder=" "
                value={formData.ime}
                onChange={handleChange}
                required
              />
              <label>Име</label>
            </div>
            <div className={classes.field}>
              <input
                type="text"
                name="prezime"
                placeholder=" "
                value={formData.prezime}
                onChange={handleChange}
                required
              />
              <label>Презиме</label>
            </div>
          </div>

          <div className={classes.field}>
            <input
              type="number"
              name="guests"
              placeholder=" "
              value={formData.guests}
              onChange={handleChange}
              min="1"
              required
            />
            <label>Број на гости</label>
          </div>

          <div className={classes.field}>
            <textarea
              name="message"
              placeholder=" "
              rows="4"
              value={formData.message}
              onChange={handleChange}
            />
            <label>Порака за младенците (опционално)</label>
          </div>

          <button type="submit" className={`${classes.submit} cutCorner`}>
            <span>Испрати потврда</span>
          </button>

          {status && <p className={classes.status}>{status}</p>}
        </form>

        {/* <div className={classes.uploadNote} data-reveal data-reveal-delay="2">
          <p>Споделете фотографии од нашата свадба</p>
          <a href="/upload" className={classes.uploadLink}>
            📸 Прикачи фотографии
          </a>
        </div> */}
      </div>
    </section>
  );
};

export default RSVP;