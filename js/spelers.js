let huidigeQuiz = "Tobias";

async function laadLeaderboard() {
  const res = await fetch("/leaderboard?quiz=" + huidigeQuiz);
  const allespelers = await res.json();

  console.log(allespelers);

  // sorteer hoogste eerst
  allespelers.sort((a, b) => b.Score - a.Score);

  let teTonenSpelers;

  // kies top3 of alles
  if (document.body.id === "top3") {
    teTonenSpelers = allespelers.slice(0, 3);
  } else {
    teTonenSpelers = allespelers;
  }

  // Top 3
  if (document.getElementById("alles")) {
    if (teTonenSpelers[0]) {
      document.getElementById("eerstei").src = teTonenSpelers[0].Profiel;
      document.getElementById("eerste").textContent = teTonenSpelers[0].Naam;
    } else {
      document.getElementById("eerstei").src = "";
      document.getElementById("eerste").textContent = "";
    }

    if (teTonenSpelers[1]) {
      document.getElementById("tweedei").src = teTonenSpelers[1].Profiel;
      document.getElementById("tweede").textContent = teTonenSpelers[1].Naam;
    } else {
      document.getElementById("tweedei").src = "";
      document.getElementById("tweede").textContent = "";
    }

    if (teTonenSpelers[2]) {
      document.getElementById("derdei").src = teTonenSpelers[2].Profiel;
      document.getElementById("derde").textContent = teTonenSpelers[2].Naam;
    } else {
      document.getElementById("derdei").src = "";
      document.getElementById("derde").textContent = "";
    }
  }

  const lijst = document.getElementById("lijst");
  if (!lijst) return;

  lijst.innerHTML = "";

  let positie = 1;

  for (let i = 0; i < teTonenSpelers.length; i++) {
    const speler = teTonenSpelers[i];

    const row = document.createElement("div");
    row.classList.add("lijst-item");

    // Positie
    const p = document.createElement("p");
    p.textContent = positie;

    // profielfoto
    const img = document.createElement("img");
    img.src = speler.Profiel || "pfotos/default.png";

    // naam
    const naam = document.createElement("span");
    naam.textContent = speler.Naam;

    // score
    const scoreEl = document.createElement("span");
    scoreEl.classList.add("speler-score");
    scoreEl.textContent = speler.Score;

    row.appendChild(p);
    row.appendChild(img);
    row.appendChild(naam);
    row.appendChild(scoreEl);

    lijst.appendChild(row);

    positie++;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const select = document.getElementById("quizKeuze");
  if (!select) return;

  huidigeQuiz = localStorage.getItem("Gekozen") || "Tobias";
  select.value = huidigeQuiz;

  select.addEventListener("change", () => {
    huidigeQuiz = select.value;
    localStorage.setItem("Gekozen", huidigeQuiz);
    laadLeaderboard();
  });
});

laadLeaderboard();
setInterval(laadLeaderboard, 5000);
