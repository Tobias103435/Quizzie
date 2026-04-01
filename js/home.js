const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");
console.log("home loaded");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const id = entry.target.getAttribute("id");

      navLinks.forEach((link) => {
        link.classList.remove("active");

        const href = link.getAttribute("href");
        if (href === "#" + id && !link.closest(".dropdown-content")) {
          link.classList.add("active");
        }
      });
    });
  },
  { threshold: 0.6 },
);

sections.forEach((section) => observer.observe(section));

document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("Start");
  const kies = document.getElementById("gekozen");
  kies.addEventListener("change", () => {
    if (gekozen.value !== "kies") {
      startBtn.removeAttribute("disabled");
      console.log("ja");
    } else if (gekozen.value === "kies") {
      startBtn.disabled = true;
    } else {
    }
  });

  startBtn.addEventListener("click", () => {
    const naam = localStorage.getItem("Naam");
    const pfp = localStorage.getItem("PFP");
    localStorage.setItem("Gekozen", document.getElementById("gekozen").value);
    localStorage.removeItem("fouten");
    localStorage.removeItem("vragen");
    // check of profiel compleet is
    if (!naam || !pfp) {
      // geen profiel  naar select
      window.location.href = "../Pagina/select.html";
    } else {
      // profiel bestaat  direct quiz
      window.location.href = "../Pagina/quiz.html";
    }
  });
});

window.reset = function () {
  console.log("reset");
  localStorage.removeItem("Naam");
  localStorage.removeItem("PFP");
  localStorage.removeItem("Score");
  localStorage.removeItem("fouten");
  localStorage.removeItem("vragen");
};

function toon(persoon) {
  document.getElementById("tuttebel").style.display = "none";
  document.getElementById("Tobias").style.display = "none";

  document.getElementById(persoon).style.display = "block";
}

function uitleg() {
  let uit = document.getElementById("uitleg");
  let uitt = document.getElementById("uitlegg");
  let dropwdown = document.getElementById("gekozen");

  if (gekozen.value === "kies") {
    uit.innerHTML = "Kies eerst een Quiz";
    uitt.innerHTML = "";
  } else if (gekozen.value === "Tobias") {
    uit.innerHTML = "Quiz over de oorzaak van klimaatverandering";
    uitt.innerHTML = "- Gemaakt door Tobias -";
  } else {
    uit.innerHTML =
      "Quiz over de mogelijke oplossingen tegen klimaatverandering";
    uitt.innerHTML = "- Gemaakt door Isabel -";
  }
}
