const timer = document.getElementsByClassName("timer-container")[0];

const target = new Date("2026-12-17T00:00:00");
setInterval(() => {
  const diff = target - new Date();
  if (diff <= 0) return (timer.innerHTML = "<span>Doomsday is HERE!!!</span>");
  const d = Math.floor(diff / (24 * 60 * 60 * 1000));
  const h = Math.floor(diff / (60 * 60 * 1000)) % 24;
  const m = Math.floor(diff / (60 * 1000)) % 60;
  const s = Math.floor(diff / 1000) % 60;
  document.getElementById("days").textContent = d.toString().padStart(2, "0");
  document.getElementById("hours").textContent = h.toString().padStart(2, "0");
  document.getElementById("mins").textContent = m.toString().padStart(2, "0");
  document.getElementById("secs").textContent = s.toString().padStart(2, "0");
}, 1000);

const roster = document.getElementById("roster");
const avengers = ["Thor", "Captain America (Sam Wilson)", "Ant-Man"];
const xmen = ["Cyclops", "Professor X", "Magneto"];
const ffour = [
  "Mister Fantastic",
  "Invisible Woman",
  "Human Torch",
  "The Thing",
];
const wakanda = ["Black Panther (Shuri)", "M'Baku"];

const teams = [
  ["Avengers", avengers],
  ["X-Men", xmen],
  ["Fantastic Four", ffour],
  ["Wakanda", wakanda],
];

for (const [team, characters] of teams) {
  const section = document.createElement("section");
  section.className = "team";
  section.dataset.team = team;

  const heading = document.createElement("h2");
  heading.textContent = team;
  heading.className = "cinzel-decorative";

  const grid = document.createElement("ul");
  grid.className = "char-grid";

  for (const name of characters) {
    const filename = name.toLocaleLowerCase();

    const card = document.createElement("li");

    const photo = document.createElement("img");
    photo.src = `./images/charaters/${filename}.webp`;
    photo.alt = "";
    photo.loading = "lazy";

    const label = document.createElement("p");
    label.textContent = name;
    label.className = "metamorphous";

    card.append(photo, label);
    grid.append(card);
  }

  section.append(heading, grid);
  roster.append(section);
}
