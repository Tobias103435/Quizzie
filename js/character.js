document.addEventListener("DOMContentLoaded", async () => {
  const naamCheck = localStorage.getItem("Naam");
  const pfpCheck = localStorage.getItem("PFP");
  console.log(naamCheck, pfpCheck);
  const res = await fetch("/pfps");
  const chara = await res.json();

  const display = document.getElementById("display");
  const opties = document.getElementById("opties");

  chara.forEach((src) => {
    let btn = document.createElement("button");
    let img = document.createElement("img");

    img.src = src;
    img.alt = "avatar";

    btn.addEventListener("click", () => {
      display.innerHTML = "";

      let imgp = document.createElement("img");
      imgp.id = "source";
      imgp.src = src;

      display.appendChild(imgp);

      localStorage.setItem("PFP", src);
      console.log("pfp opgeslagen:", src);
    });

    btn.appendChild(img);
    opties.appendChild(btn);
  });
});

function knop() {
  localStorage.setItem("Naam", document.getElementById("naam").value);
}
