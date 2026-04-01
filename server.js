const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());

// 🔹 Statische mappen instellen
// 1. Hele site
app.use(express.static(__dirname));
// 2. quizfotos map apart, zodat je altijd /quizfotos/naam.png kunt gebruiken
app.use("/quizfotos", express.static(path.join(__dirname, "pagina/quizfotos")));

// Bestand voor leaderboard
const DB_FILE = path.join(__dirname, "spelers.json");

// Helpers
function leesSpelers() {
  if (!fs.existsSync(DB_FILE)) return [];
  return JSON.parse(fs.readFileSync(DB_FILE, "utf-8"));
}

function schrijfSpelers(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// 🔹 Leaderboard ophalen
app.get("/leaderboard", (req, res) => {
  const quiz = req.query.quiz;

  let spelers = leesSpelers();

  if (quiz) {
    spelers = spelers.filter((s) => (s.Quiz || "Tobias") === quiz);
  }

  spelers.sort((a, b) => Number(b.Score) - Number(a.Score));
  res.json(spelers);
});

// 🔹 Speler opslaan (hoogste score blijft)
app.post("/leaderboard", (req, res) => {
  const speler = req.body;
  const quizNaam = speler.Quiz === "Isabel" ? "Isabel" : "Tobias";

  if (!speler || typeof speler.Naam !== "string") {
    return res.status(400).json({ success: false, error: "Invalid speler" });
  }

  const spelers = leesSpelers();
  const nieuweScore = Number(speler.Score) || 0;

  // zoek bestaande speler
  const index = spelers.findIndex(
    (s) =>
      s.Naam.toLowerCase() === speler.Naam.toLowerCase() &&
      s.Quiz === speler.Quiz,
  );

  if (index === -1) {
    // nieuwe speler
    spelers.push({
      Naam: speler.Naam,
      Score: nieuweScore,
      Profiel: speler.Profiel || "",
      Quiz: quizNaam,
    });
  } else {
    // alleen vervangen als score hoger is
    if (nieuweScore > Number(spelers[index].Score)) {
      spelers[index] = {
        Naam: speler.Naam,
        Score: nieuweScore,
        Profiel: speler.Profiel || spelers[index].Profiel,
        Quiz: quizNaam,
      };
    }
  }

  spelers.sort((a, b) => Number(b.Score) - Number(a.Score));
  schrijfSpelers(spelers);
  res.json({ success: true });
});

// 🔹 Optioneel: profielafbeeldingen ophalen
app.get("/pfps", (req, res) => {
  const mapPad = path.join(__dirname, "Leaderboard/pfotos");

  fs.readdir(mapPad, (err, files) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Kan map niet lezen" });
    }

    const afbeeldingen = files
      .filter((f) => /\.(png|jpg|jpeg|webp)$/i.test(f))
      .filter((f) => f.toLowerCase() !== "default.png")
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((f) => "../Leaderboard/pfotos/" + f);

    res.json(afbeeldingen);
  });
});

// 🔹 Server starten
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server draait op http://localhost:" + PORT);
});
