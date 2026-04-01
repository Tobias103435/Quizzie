let vragen = JSON.parse(localStorage.getItem("vragen")) || null;
let foutevraag = JSON.parse(localStorage.getItem("fouten")) || [];

if (vragen === null) {
  location.replace("../index.html");
}

let number = 1;

vragen.forEach((v) => {
  const foutzoeken = foutevraag.find((f) => f.vraag === v.vraag);
  const jouwAntwoord = foutzoeken || v;

  let tablet = document.getElementById("dropdown");
  let button = document.createElement("button");
  button.classList.add("btn");
  button.textContent = number;

  const niksIngevuld =
    jouwAntwoord.eigenantwoord === "" ||
    jouwAntwoord.eigenantwoord === null ||
    jouwAntwoord.eigenantwoord === "null";

  if (niksIngevuld) {
    button.classList.add("fout");
  } else if (jouwAntwoord.type === "Open") {
    button.classList.add("Orange");
  }

  let div = document.createElement("div");
  div.classList.add("content");

  let content = document.createElement("div");
  content.style.display = "block";

  tablet.appendChild(button);
  tablet.appendChild(div);

  button.addEventListener("click", () => {
    const alopen = div.classList.contains("open");

    // sluit alles
    document.querySelectorAll(".open").forEach((el) => {
      el.style.display = "none";
      el.classList.remove("open");
    });

    if (!alopen) {
      div.innerHTML = "";

      let vraag = jouwAntwoord.vraag;
      content.innerHTML = vraag;
      div.appendChild(content);

      if (jouwAntwoord.type === "Dicht") {
        for (let i = 0; i < jouwAntwoord.opties.length; i++) {
          let ant = document.createElement("div");
          ant.classList.add("ant");
          ant.textContent = jouwAntwoord.opties[i];

          if (jouwAntwoord.opties[i] === jouwAntwoord.antwoord) {
            ant.style.color = "green";
          } else if (niksIngevuld) {
            ant.style.color = "red";
          } else if (jouwAntwoord.opties[i] === jouwAntwoord.eigenantwoord) {
            ant.style.color = "red";
          }

          div.appendChild(ant);
        }
      } else {
        let p1 = document.createElement("p");

        if (niksIngevuld) {
          jouwAntwoord.eigenantwoord = "Niks ingevuld";

          button.classList.remove("Orange");
          button.classList.add("fout");

          p1.innerHTML = `Juiste antwoord: ${jouwAntwoord.antwoord} <br> Jouw antwoord: ${jouwAntwoord.eigenantwoord}`;
          div.appendChild(p1);
        } else {
          p1.innerHTML = `Juiste antwoord: ${jouwAntwoord.antwoord} <br> Jouw antwoord: ${jouwAntwoord.eigenantwoord}`;
          div.appendChild(p1);

          let juist = document.createElement("button");
          let onjuist = document.createElement("button");

          juist.innerHTML = "juist";
          onjuist.innerHTML = "onjuist";

          div.appendChild(juist);
          div.appendChild(onjuist);

          juist.addEventListener("click", () => {
            button.classList.add("jGekozen");
            button.classList.remove("Orange", "fout");
            button.classList.add("goed");
          });

          onjuist.addEventListener("click", () => {
            button.classList.remove("jGekozen", "goed");
            button.classList.remove("Orange");
            button.classList.add("fout");
          });
        }
      }

      div.style.display = "block";
      div.classList.add("open");
    }
  });

  number++;
});

async function controleert() {
  const openknoppen = document.querySelectorAll(".Orange");

  if (openknoppen.length > 0) {
    document.getElementById("fout").innerHTML = "Kijk eerst alle oranje na";
    return;
  }

  const aantalgoed = document.querySelectorAll(".jGekozen").length;

  let score = Number(localStorage.getItem("Score")) || 0;
  score += aantalgoed;
  localStorage.setItem("Score", score);

  await slaSpelerOp();
  location.replace("../Pagina/resultaat.html");
}

async function slaSpelerOp() {
  const nieuweSpeler = {
    Naam: localStorage.getItem("Naam") || "Onbekend",
    Score: Number(localStorage.getItem("Score")) || 0,
    Profiel: localStorage.getItem("PFP") || "",
    Quiz: localStorage.getItem("Gekozen") || "Tobias",
  };

  await fetch("/leaderboard", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nieuweSpeler),
    keepalive: true,
  });
}

function popup() {
  const pop = document.querySelector(".links");

  if (pop.classList.contains("latenzien")) {
    pop.classList.remove("latenzien");

    setTimeout(() => {
      document.addEventListener("click", buitenKlik);
    }, 0);
  } else {
    pop.classList.add("latenzien");
    document.removeEventListener("click", buitenKlik);
  }

  function buitenKlik(e) {
    if (!pop.contains(e.target)) {
      pop.classList.add("latenzien");
      document.removeEventListener("click", buitenKlik);
    }
  }
}

popup();
popup();
