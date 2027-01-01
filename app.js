const collections = {
  app: [
    ["An app that makes choosing lunch feel ceremonial.", "Add a mysterious 30-second ritual, one unexpected rule, and a tiny reward for every decision.", ["Daily ritual", "Delight", "Mobile"]],
    ["A map for places that don't exist yet.", "Let people pin imaginary parks, buildings, and shortcuts, then blend nearby ideas into a collaborative city.", ["Collaboration", "Maps", "Community"]],
    ["The anti-productivity timer.", "For ten minutes, it rewards you for ignoring the task and following the most interesting distraction.", ["Playful", "Focus", "Desktop"]],
    ["A photo app for documenting tiny failures.", "Turn awkward moments, near-misses, and abandoned ideas into a private, compassionate archive.", ["Journaling", "Privacy", "Social"]],
  ],
  writing: [
    ["Write a story where every lie becomes a weather event.", "The biggest lie starts a storm that no one can explain.", ["Fiction", "Weather", "Magic"]],
    ["A city receives a letter from its future self.", "It contains one instruction and one drawing. The instruction is missing a verb.", ["Mystery", "Speculative", "Character"]],
    ["The final customer at a shop that sells memories.", "They ask for one memory that was never theirs.", ["Emotional", "Fantasy", "Dialogue"]],
    ["Write a mystery solved without any communication.", "All clues arrive through objects that change slightly overnight.", ["Mystery", "Objects", "Minimal"]],
  ],
  art: [
    ["Paint a portrait using only borrowed colors.", "Ask strangers for their favorite color and invent a rule for combining all the answers.", ["Portrait", "Community", "Color"]],
    ["Build a poster for an event that happens once in silence.", "Use only type, negative space, and a single circle.", ["Poster", "Typography", "Minimal"]],
    ["Make an impossible museum catalog.", "Design five exhibits for objects that could only be found in dreams.", ["Collage", "Worldbuilding", "Editorial"]],
    ["Draw the shape of a familiar emotion.", "Use no faces, symbols, or recognizable objects.", ["Abstract", "Emotion", "Shape"]],
  ],
  challenge: [
    ["Create something useful in under ten minutes.", "It must solve a problem you have never complained about before.", ["Time limit", "Utility", "Constraint"]],
    ["Make a masterpiece from five ordinary materials.", "Your local recycling bin is the entire supply store.", ["Resourceful", "Physical", "Play"]],
    ["Invent a game with one button.", "The first player to understand the rule is allowed to change it.", ["Game", "Interaction", "One input"]],
    ["Design a thing that does its job backwards.", "Start with the finished result, then reveal how to get there.", ["Reversal", "Experiment", "Mechanic"]],
  ],
};

const anything = Object.values(collections).flat();
let ideaIndex = 1;

const category = document.querySelector("#category");
const title = document.querySelector("#ideaTitle");
const description = document.querySelector("#ideaDescription");
const tags = document.querySelector("#tags");
const number = document.querySelector("#ideaNumber");
const card = document.querySelector("#ideaCard");
const generateButton = document.querySelector("#generateButton");
const copyButton = document.querySelector("#copyButton");
const copyLabel = document.querySelector("#copyLabel");
const themeButton = document.querySelector("#themeButton");

function pickIdea() {
  const pool = category.value === "anything" ? anything : collections[category.value];
  const idea = pool[Math.floor(Math.random() * pool.length)];
  ideaIndex += 1;

  title.textContent = idea[0];
  description.textContent = idea[1];
  tags.innerHTML = idea[2].map((tag) => `<span>${tag}</span>`).join("");
  number.textContent = `IDEA ${String(ideaIndex).padStart(3, "0")}`;
  card.classList.remove("changing");
  void card.offsetWidth;
  card.classList.add("changing");
}

generateButton.addEventListener("click", pickIdea);
category.addEventListener("change", pickIdea);

document.addEventListener("keydown", (event) => {
  if (event.key.toLowerCase() === "r" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
    pickIdea();
  }
});

copyButton.addEventListener("click", async () => {
  const text = `${title.textContent}\n\n${description.textContent}`;
  try {
    await navigator.clipboard.writeText(text);
    copyLabel.textContent = "Copied";
    setTimeout(() => { copyLabel.textContent = "Copy"; }, 1400);
  } catch {
    copyLabel.textContent = "Unavailable";
  }
});

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("light");
});
