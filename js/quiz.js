const vragen1 = [
  {
    vraag: "Wat is klimaatverandering?",
    opties: [
      "Langdurige verandering in het klimaat",
      "Alleen een warme dag",
      "Een regenbui",
      "Een windvlaag",
    ],
    antwoord: "Langdurige verandering in het klimaat",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/Klimaat.png",
  },
  {
    vraag: "Welk gas draagt het meest bij aan de opwarming van de aarde?",
    opties: ["Zuurstof", "Koolstofdioxide", "Stikstof", "Helium"],
    antwoord: "Koolstofdioxide",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/bomen.png",
  },
  {
    vraag: "Welke menselijke activiteit veroorzaakt veel CO₂-uitstoot?",
    opties: [
      "Fietsen",
      "Verbranding van fossiele brandstoffen",
      "Wandelen",
      "Zonnepanelen gebruiken",
    ],
    antwoord: "Verbranding van fossiele brandstoffen",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/co2.png",
  },
  {
    vraag: "Wat gebeurt er met de zeespiegel door klimaatverandering?",
    opties: ["Die daalt", "Die blijft gelijk", "Die stijgt", "Die verdwijnt"],
    antwoord: "Die stijgt",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/zee.png",
  },
  {
    vraag: "Welke sector stoot wereldwijd veel broeikasgassen uit?",
    opties: ["Transport", "Onderwijs", "Bibliotheken", "Sportclubs"],
    antwoord: "Transport",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/broeikas.png",
  },
  {
    vraag: "Wat is een gevolg van smeltende ijskappen?",
    opties: [
      "Lagere zeespiegel",
      "Stijgende zeespiegel",
      "Meer sneeuw overal",
      "Geen effect",
    ],
    antwoord: "Stijgende zeespiegel",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/ijssmelt.png",
  },
  {
    vraag: "Waarom zijn bomen belangrijk voor het klimaat?",
    antwoord: "bijvoorbeeld: ze nemen CO2 op",
    type: "Open",
    tijd: 30,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/bomen.png",
  },
  {
    vraag: "Wat betekent CO₂-voetafdruk?",
    opties: [
      "Je schoenmaat",
      "De totale uitstoot die je veroorzaakt",
      "Alleen autogebruik",
      "Alleen fabrieken",
    ],
    antwoord: "De totale uitstoot die je veroorzaakt",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/co2.png",
  },
  {
    vraag: "Waarom is minder voedselverspilling goed voor het klimaat?",
    antwoord: "bijvoorbeeld: minder productie nodig",
    type: "Open",
    tijd: 30,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/voedsel.png",
  },
  {
    vraag: "Wat helpt om minder plastic afval te hebben?",
    opties: [
      "Meer wegwerpplastic",
      "Herbruikbare flessen gebruiken",
      "Alles weggooien",
      "Meer verpakken",
    ],
    antwoord: "Herbruikbare flessen gebruiken",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/plastic.png",
  },
  {
    vraag: "Wat is een nadeel van fossiele brandstoffen?",
    opties: [
      "Ze raken nooit op",
      "Ze veroorzaken CO₂-uitstoot",
      "Ze zijn altijd schoon",
      "Ze zijn hernieuwbaar",
    ],
    antwoord: "Ze veroorzaken CO₂-uitstoot",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/fosiel.png",
  },
  {
    vraag: "Wat gebeurt er vaker door klimaatverandering?",
    opties: [
      "Extreme weersomstandigheden",
      "Altijd hetzelfde weer",
      "Geen seizoenen",
      "Minder wind overal",
    ],
    antwoord: "Extreme weersomstandigheden",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/Klimaat.png",
  },
  {
    vraag: "Wat is ontbossing?",
    opties: [
      "Het planten van nieuwe bomen",
      "Het kappen van grote hoeveelheden bos",
      "Het beschermen van natuurgebieden",
      "Het vergroenen van steden",
    ],
    antwoord: "Het kappen van grote hoeveelheden bos",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/bomen.png",
  },
  {
    vraag: "Wat zijn de effecten van het verbranden van fossiele brandstoffen?",
    opties: [
      "Stijging van de zeespiegel",
      "Meer biodiversiteit",
      "Verlies van natuur",
      "Meer koolstofopslag in de bodem",
    ],
    antwoord: "Stijging van de zeespiegel",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/fosiel.png",
  },
  {
    vraag:
      "Waarom is het verdwijnen van biodiversiteit een probleem voor klimaatverandering?",
    antwoord:
      "Bijvoorbeeld: biodiversiteit helpt ecosysteemdiensten te stabiliseren.",
    type: "Open",
    tijd: 30,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/Klimaat.png",
  },
  {
    vraag: "Wat is de rol van methaan in de klimaatverandering?",
    opties: [
      "Het is een broeikasgas dat meer warmte vasthoudt dan CO₂",
      "Het is het belangrijkste gas voor zuurstofproductie",
      "Het is geen broeikasgas",
      "Het vermindert de effecten van andere broeikasgassen",
    ],
    antwoord: "Het is een broeikasgas dat meer warmte vasthoudt dan CO₂",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/methaan.png",
  },
  {
    vraag: "Welke impact heeft de landbouw op klimaatverandering?",
    antwoord:
      "Bijvoorbeeld: de landbouw stoot broeikasgassen uit door veeteelt en akkerbouw.",
    type: "Open",
    tijd: 30,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/landbouw.png",
  },
  {
    vraag: "Waarom nemen de oceanen meer CO₂ op?",
    antwoord: "Omdat ze dienen als een soort natuurlijke opslag voor CO₂.",
    type: "Open",
    tijd: 30,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/co2.png",
  },
  {
    vraag: "Waarom heeft de uitstoot van CO₂ invloed op de oceanen?",
    antwoord:
      "Bijvoorbeeld: het verhoogt de zuurgraad, wat schade veroorzaakt aan het zeeleven.",
    type: "Open",
    tijd: 30,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/co2.png",
  },
  {
    vraag: "Wat is de invloed van smeltend ijs op het wereldklimaat?",
    opties: [
      "Het verlaagt de wereldtemperaturen",
      "Het zorgt voor meer regen",
      "Het verhoogt de zeespiegel",
      "Het heeft geen invloed",
    ],
    antwoord: "Het verhoogt de zeespiegel",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/ijssmelt.png",
  },
  {
    vraag: "Waarom is luchtvervuiling een probleem voor het klimaat?",
    antwoord:
      "Omdat bepaalde vervuilende stoffen bijdragen aan de opwarming van de aarde.",
    type: "Open",
    tijd: 30,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/broeikas.png",
  },
  {
    vraag: "Wat gebeurt er als er te veel koolstofdioxide in de atmosfeer zit?",
    antwoord: "Het versterkt het broeikaseffect, wat leidt tot opwarming.",
    type: "Open",
    tijd: 30,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/co2.png",
  },
  {
    vraag: "Hoe beïnvloeden vuurhaarden de luchtkwaliteit en het klimaat?",
    antwoord: "Ze stoten grote hoeveelheden CO₂ en fijnstof uit.",
    type: "Open",
    tijd: 30,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/methaan.png",
  },
  {
    vraag:
      "Welke menselijke activiteit draagt het meeste bij aan de opwarming van de aarde?",
    opties: [
      "Verbranding van fossiele brandstoffen",
      "Reizen met de fiets",
      "Zonnepanelen gebruiken",
      "Planten bomen",
    ],
    antwoord: "Verbranding van fossiele brandstoffen",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/fosiel.png",
  },
  {
    vraag:
      "Wat is een maatregel die bedrijven kunnen nemen om duurzamer te werken?",
    antwoord: "Bijvoorbeeld: overstappen op groene energie.",
    type: "Open",
    tijd: 30,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/fosiel.png",
  },
];

const vragen2 = [
  {
    vraag: "Welke energiebron is hernieuwbaar?",
    opties: ["Steenkool", "Aardolie", "Zonne-energie", "Aardgas"],
    antwoord: "Zonne-energie",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/zonneenergie.png",
  },
  {
    vraag: "Wat kun jij thuis doen om energie te besparen?",
    antwoord: "bijvoorbeeld: lichten uitdoen",
    type: "Open",
    tijd: 30,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/energie_besparen.png",
  },
  {
    vraag: "Welke vervoerskeuze is het meest klimaatvriendelijk?",
    opties: ["Auto alleen", "Vliegtuig", "Fiets", "Scooter"],
    antwoord: "Fiets",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/fiets.png",
  },
  {
    vraag: "Wat betekent 'duurzaam'?",
    opties: [
      "Snel gebruiken en weggooien",
      "Lang meegaan zonder schade aan de aarde",
      "Alleen goedkoop",
      "Alleen nieuw",
    ],
    antwoord: "Lang meegaan zonder schade aan de aarde",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/duurzaam.png",
  },
  {
    vraag: "Wat kun je doen in plaats van de auto nemen voor korte afstanden?",
    opties: ["Vliegen", "Fietsen of lopen", "Taxi nemen", "Niets"],
    antwoord: "Fietsen of lopen",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/fietsen_lopen.png",
  },
  {
    vraag: "Welke van deze helpt het klimaat?",
    opties: [
      "Meer kolencentrales",
      "Energie besparen",
      "Meer verspillen",
      "Meer olie gebruiken",
    ],
    antwoord: "Energie besparen",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/energie_besparen.png",
  },
  {
    vraag: "Wat is circulaire economie?",
    opties: [
      "Producten weggooien na gebruik",
      "Producten hergebruiken en recyclen",
      "Meer afval maken",
      "Sneller consumeren",
    ],
    antwoord: "Producten hergebruiken en recyclen",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/circulaire_economie.png",
  },
  {
    vraag: "Wat is een klimaatneutrale activiteit?",
    opties: [
      "Een activiteit zonder netto CO₂-uitstoot",
      "Autorijden alleen",
      "Vliegen naar verre landen",
      "Kolen verbranden",
    ],
    antwoord: "Een activiteit zonder netto CO₂-uitstoot",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/klimaatneutraal.png",
  },
  {
    vraag: "Wat kan droogte veroorzaken?",
    opties: [
      "Watertekorten",
      "Meer regen",
      "Lagere temperaturen",
      "Meer sneeuw",
    ],
    antwoord: "Watertekorten",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/droogte.png",
  },
  {
    vraag: "Wat is duurzame landbouw?",
    opties: [
      "Landbouw zonder rekening te houden met natuur",
      "Landbouw met respect voor milieu en toekomst",
      "Alleen veel produceren",
      "Alleen goedkope producten maken",
    ],
    antwoord: "Landbouw met respect voor milieu en toekomst",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/duurzame_landbouw.png",
  },
  {
    vraag: "Wat kun je doen met oude kleding om duurzamer te zijn?",
    antwoord: "bijvoorbeeld: hergebruiken of doneren",
    type: "Open",
    tijd: 30,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/oudekleding.png",
  },
  {
    vraag: "Wat is een voordeel van bomen planten?",
    opties: [
      "Meer CO₂ in de lucht",
      "Meer schaduw en CO₂-opname",
      "Meer vervuiling",
      "Minder zuurstof",
    ],
    antwoord: "Meer schaduw en CO₂-opname",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/bomen_planten.png",
  },
  {
    vraag: "Wat kan technologie helpen bij klimaatverandering?",
    antwoord: "bijvoorbeeld: efficiëntere energieopwekking of opslag",
    type: "Open",
    tijd: 30,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/technologie.png",
  },
  {
    vraag: "Wat is een eenvoudige dagelijkse gewoonte om energie te besparen?",
    opties: [
      "Lichten laten branden",
      "Apparaten op stand-by laten",
      "Stekkers uittrekken",
      "Meer stroom gebruiken",
    ],
    antwoord: "Stekkers uittrekken",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/stekkers.png",
  },
  {
    vraag: "Wat is ontbossing?",
    opties: [
      "Het planten van nieuwe bomen",
      "Het kappen van grote hoeveelheden bos",
      "Het beschermen van natuurgebieden",
      "Het vergroenen van steden",
    ],
    antwoord: "Het kappen van grote hoeveelheden bos",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/ontbossing.png",
  },
  {
    vraag: "Wat is een voordeel van elektrische auto's?",
    opties: [
      "Ze stoten geen CO₂ uit tijdens het rijden",
      "Ze gebruiken benzine",
      "Ze maken meer lawaai",
      "Ze zijn altijd goedkoper",
    ],
    antwoord: "Ze stoten geen CO₂ uit tijdens het rijden",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/elektrische_auto.png",
  },
  {
    vraag: "Wat betekent energietransitie?",
    opties: [
      "Overstappen van fossiele naar duurzame energie",
      "Meer olie gebruiken",
      "Stoppen met alle energie",
      "Alleen kernenergie gebruiken",
    ],
    antwoord: "Overstappen van fossiele naar duurzame energie",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/energietransitie.png",
  },
  {
    vraag: "Wat is groene energie?",
    opties: ["Kolenenergie", "Windenergie", "Aardgas", "Kernenergie"],
    antwoord: "Windenergie",
    type: "Dicht",
    tijd: 20,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/groene_energie.png",
  },
  {
    vraag: "Wat kun je doen om water te besparen?",
    antwoord: "bijvoorbeeld: korter douchen",
    type: "Open",
    tijd: 30,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/water_besparen.png",
  },
  {
    vraag: "Wat is het belang van isolatie in huizen?",
    antwoord: "bijvoorbeeld: minder energieverlies en lagere kosten",
    type: "Open",
    tijd: 30,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/isolatie.png",
  },
  {
    vraag: "Wat kun je doen met oude meubels om ze duurzamer te gebruiken?",
    antwoord: "bijvoorbeeld: hergebruiken of restaureren",
    type: "Open",
    tijd: 30,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/oudemeubels.png",
  },
  {
    vraag: "Wat is het effect van vegetarisch eten op het klimaat?",
    antwoord: "bijvoorbeeld: minder uitstoot door lagere vleesconsumptie",
    type: "Open",
    tijd: 30,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/vegetarisch.png",
  },
  {
    vraag:
      "Wat kan het gebruik van hernieuwbare energiebronnen doen voor de planeet?",
    antwoord: "Bijvoorbeeld: het vermindert de uitstoot van broeikasgassen.",
    type: "Open",
    tijd: 30,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/hernnieuwbare_energie.png",
  },
  {
    vraag: "Wat kunnen steden doen om duurzamer te zijn?",
    antwoord: "Bijvoorbeeld: meer groen aanplanten en duurzame infrastructuur.",
    type: "Open",
    tijd: 30,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/duurzame_steden.png",
  },
  {
    vraag: "Waarom is lokaal voedsel kopen beter voor het klimaat?",
    antwoord: "Bijvoorbeeld: minder transport en uitstoot.",
    type: "Open",
    tijd: 30,
    eigenantwoord: "",
    src: "../Pagina/quizfotos/lokaal_voedsel.png",
  },
];

let foutevraag = JSON.parse(localStorage.getItem("fouten")) || [];

let vragen = [];
let gekozen = localStorage.getItem("Gekozen") || "Tobias";
if (gekozen === "Tobias") {
  vragen = vragen1;
  localStorage.setItem("vragen", JSON.stringify(vragen1));
} else {
  vragen = vragen2;
  localStorage.setItem("vragen", JSON.stringify(vragen2));
}

let next2 = 0;
let h1 = document.getElementById("vraag"); // hier staat de vraag
let div = document.getElementById("buttons"); // hier worden de knopjes ingemaakt
let nxt = document.getElementById("next"); // hier komt de next knop voor open vragen
let p = document.getElementById("tijd"); // hier komt de timer
let interval = 0; // hier zet hij hem op 0 zodat het een globale variable is

let next = 0; // hier houd hij bij welke vraag we zijn
let score = Number(localStorage.getItem("Score")) || 0; // hier houd hij de eindscore bij
let breedte = 100 / vragen.length; // breedte word erekend zodat het altijd ik de bar past

let totaalbr = 0; // hiermee zien we wat de totalebreedte is
let input = document.getElementById("naam");
let naam = localStorage.getItem("Naam");
const foto = document.getElementById("Foto");
// hij probeert de waarde van score aan te passen wat alleen maar kan als we op resultaat.html zitten anders doet hij niks
try {
  document.getElementById("score").innerHTML = score;
} catch {}

document.addEventListener("DOMContentLoaded", () => {
  const naamCheck = localStorage.getItem("Naam");
  const pfpCheck = localStorage.getItem("PFP");
  console.log(naamCheck, pfpCheck);

  console.log("quiz check:", naamCheck, pfpCheck);

  if (!naamCheck || !pfpCheck) {
    window.location.href = "../Pagina/select.html";
    return;
  }

  // ALLEEN start quiz als profiel ok is
  let check2 = document.getElementById("quiz");
  check2 = !!check2;
  console.log(check2);
  if (check2) {
    knop();
  }
});

// algemene logica voor de quiz
function knop() {
  if (next === 0) {
    score = 0;
    localStorage.setItem("Score", 0);
  }
  foto.src = vragen[next].src;
  input = document.getElementById("naam");

  if (input && input.value) {
    localStorage.setItem("Naam", input.value);
  }

  naam = localStorage.getItem("Naam") || "Onbekend";
  totaalbr += breedte;
  p.textContent = 15; // zet tijmer
  // haalt de divjes leegt
  document.getElementById("start").innerHTML = "";
  nxt.innerHTML = "";
  div.innerHTML = "";
  // Stelt de timer in en zet de vraag bovenin
  h1.textContent = vragen[next].vraag;
  startTimer(vragen[next].tijd);
  // hier word de bar teogevoegd per vraag
  let bar = document.getElementById("bar");
  let prog = document.getElementById("progress");
  bar.classList.add("bar");
  bar.style.width = totaalbr + "%";
  bar.style.backgroundColor = "#4CAF50";

  //controleert of de vraag goed is
  function verwerkAntwoord(gegevenAntwoord) {
    clearInterval(interval);

    if (
      gegevenAntwoord.toLowerCase() === vragen[next].antwoord.toLowerCase() ||
      vragen[next].antwoord === "eigen antwoord"
    ) {
      score++;
      localStorage.setItem("Score", score);
      console.log("goed");
    } else {
      console.log("fout");

      let kopie = { ...vragen[next] };
      kopie.eigenantwoord = gegevenAntwoord;

      foutevraag.push(kopie);
      localStorage.setItem("fouten", JSON.stringify(foutevraag));
    }

    next++;

    if (next >= vragen.length) {
      laatste();
    } else {
      knop();
    }
  }

  // kijkt of de vraag open of dciht is
  if (vragen[next].type === "Dicht") {
    // voor de dichte maakt t hier voor elke optie een button aan
    for (let i = 0; i < vragen[next].opties.length; i++) {
      const btn = document.createElement("button");
      btn.classList.add("but");
      div.appendChild(btn);
      btn.innerHTML = vragen[next].opties[i];
      btn.addEventListener("click", () => {
        clearInterval(interval);
        // of goed is of niet
        if (btn.textContent === vragen[next].antwoord) {
          score++;
          // score word opgeslagen
          localStorage.setItem("Score", score);
          console.log("goed");
        } else {
          let kopie = { ...vragen[next] };
          kopie.eigenantwoord = btn.innerHTML;

          foutevraag.push(kopie);
          localStorage.setItem("fouten", JSON.stringify(foutevraag));
          next2++;
          console.log("fout");
        }

        next++;
        // zorg dat bij de laatse vraag naar de andere pagina gaat
        if (next >= vragen.length) {
          laatste();
        } else {
          knop();
        }
      });
    }
  } else {
    const input = document.createElement("input");
    input.classList.add("in");
    nxt.appendChild(input);
    input.focus();
    input.select();

    const btn = document.createElement("button");
    btn.textContent = "Controleer";
    btn.classList.add("next");
    nxt.appendChild(btn);

    // Enter toets
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        verwerkAntwoord(input.value);
      }
    });

    // Klik knop
    btn.addEventListener("click", () => {
      verwerkAntwoord(input.value);
    });
  }
}
// verandert zijn pagina als hij al zijn vragen is afgelopen
async function laatste() {
  console.log("door");

  location.replace("../Pagina/fout.html");
  next = 0;
}
// hier reset hij de quiz
function leeg() {
  score = 0;
  localStorage.setItem("Score", score);
}
// hier wordt de timer gestart en berekent
function startTimer(seconds) {
  clearInterval(interval);

  let timeLeft = seconds;
  p.textContent = timeLeft;

  interval = setInterval(() => {
    timeLeft--;
    p.textContent = timeLeft;

    if (timeLeft < 0) {
      clearInterval(interval);
      let kopie = { ...vragen[next] };
      kopie.eigenantwoord = null;

      foutevraag.push(kopie);
      localStorage.setItem("fouten", JSON.stringify(foutevraag));

      next++;
      localStorage.setItem("fouten", JSON.stringify(foutevraag));

      if (next >= vragen.length) {
        laatste();
      } else {
        knop();
      }
    }
  }, 1000);
}

async function slaSpelerOp() {
  const nieuweSpeler = {
    Naam: localStorage.getItem("Naam") || "Onbekend",
    Score: Number(localStorage.getItem("Score")) || 0,
    Profiel: localStorage.getItem("PFP") || "",
    Quiz: localStorage.getItem("Gekozen") || "Tobias",
  };

  console.log("VERSTUUR NAAR SERVER:", nieuweSpeler);

  const res = await fetch("/leaderboard", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nieuweSpeler),
    keepalive: true,
  });

  console.log("POST status:", res.status);
}

async function toonPositie() {
  try {
    const quiz = localStorage.getItem("Gekozen") || "Tobias";
    const res = await fetch(`/leaderboard?quiz=${quiz}`);
    const spelers = await res.json();

    spelers.sort((a, b) => b.Score - a.Score);

    const mijnNaam = localStorage.getItem("Naam");

    let positie = spelers.findIndex(
      (s) => s.Naam.toLowerCase() === mijnNaam.toLowerCase(),
    );

    const el = document.getElementById("positie");
    if (!el) return;

    el.textContent = positie === -1 ? "?" : positie + 1;
  } catch (err) {
    console.error("Kon positie niet laden", err);
  }
}

if (document.getElementById("positie")) {
  toonPositie();
}
