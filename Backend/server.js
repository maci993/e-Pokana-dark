const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
require("dotenv").config();

const app = express();

app.set("trust proxy", 1);

/* Middleware */
app.use(cors());
app.use(express.json());
app.use("/uploads", cors(), express.static("uploads"));

/* POST RSVP */
app.post("/api/rsvp", async (req, res) => {
  try {
    const { attendance, ime, prezime, guests, message } = req.body;

    if (!attendance || !ime || !prezime || !guests) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Свадбена потврда 💍" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_RECEIVER,
      subject: "Нова RSVP пријава",
      html: `
        <h2>Нова RSVP пријава</h2>
        <p><strong>Доаѓа:</strong> ${attendance === "yes" ? "Да" : "Не"}</p>
        <p><strong>Име:</strong> ${ime}</p>
        <p><strong>Презиме:</strong> ${prezime}</p>
        <p><strong>Број на гости:</strong> ${guests}</p>
        <p><strong>Порака:</strong> ${message || "Нема порака"}</p>
      `,
    });

    res.status(201).json({ message: "RSVP email sent" });
  } catch (error) {
    console.error("RSVP error:", error.message);
    res.status(500).json({ message: "Server error", detail: error.message });
  }
});

/* PHOTO UPLOAD */

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = "./uploads";

    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir);
    }

    cb(null, dir);
  },

  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

/* POST PHOTO UPLOAD */

app.post(
  "/api/photos",
  (req, res, next) => {
    upload.array("photos")(req, res, (err) => {
      if (err && err.code === "LIMIT_FILE_SIZE") {
        return res
          .status(400)
          .json({ error: "Фотографијата е преголема. Максимална дозволена големина е 10MB." });
      }
      if (err) {
        return res.status(500).json({ error: "Грешка при прикачувањето." });
      }
      next();
    });
  },
  (req, res) => {
    res.json({
      message: "Успешно додадени фотографии!",
      files: req.files,
    });
  }
);

app.get("/api/photos", (req, res) => {
  const dir = "./uploads";

  if (!fs.existsSync(dir)) {
    return res.json([]);
  }

  const files = fs.readdirSync(dir);

  const photos = files.map((file) => ({
    url: `${req.protocol}://${req.get("host")}/uploads/${file}`,
  }));

  res.json(photos);
});

const PORT = process.env.PORT || 5001;

app.use(express.static(path.join(__dirname, "dist")));

app.use((req, res, next) => {
  if (req.method !== "GET") return next();
  if (req.path.startsWith("/api")) return next();
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
