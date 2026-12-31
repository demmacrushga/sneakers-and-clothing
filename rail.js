// THE RAIL at the top of the thrift page, and the close-up when you tap a piece.
// "available" comes from thrift.js, photoPath from items.js.

const rail = document.getElementById("rail");
const track = document.getElementById("rail-track");
const look = document.getElementById("look");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// These hang when there are no pieces yet. They are only decoration.
const DRAWINGS = ["top-stripe.svg", "hoodie-moss.svg", "jorts-denim.svg", "hoodie-coral.svg", "top-plum.svg"]
  .map((photo) => ({ photo, folder: "images/thrift/" }));
// Pieces photographed on a hanger look best here, so they get the rail to themselves.
// The others are still in the groups below. With no hanger photos, everything can hang.
const onHangers = available.filter((piece) => piece.hangs);
const onRail = available.length === 0 ? DRAWINGS
  : (onHangers.length > 0 ? onHangers : available).slice(0, 12);

// 1. Hang one picture. The drawings already show their own hanger.
//    hangs: true means the hanger is in the photo, so we only draw the metal hook.
//    Everything else gets a whole hanger drawn above it.
const HANGER = `<svg viewBox="0 0 200 70" aria-hidden="true"><path d="M100 48V34c0-6 11-8 11-17 0-10-17-11-19-2M100 47L34 68H166Z"/></svg>`;
const HOOK = `<svg viewBox="0 0 200 70" aria-hidden="true"><path d="M100 48V34c0-6 11-8 11-17 0-10-17-11-19-2"/></svg>`;

function hang(item, photo, alt) {
  const hung = document.createElement("span");
  hung.className = "hung";
  if (!photo.endsWith(".svg")) {
    hung.classList.add(item.hangs ? "hooked" : isCutout(photo) ? "laid" : "print");
    hung.innerHTML = item.hangs ? HOOK : HANGER;
  }
  const picture = document.createElement("img");
  picture.src = photoPath({ ...item, photo });
  picture.alt = alt;
  hung.append(picture);
  return hung;
}

// 2. Fill the rail.
for (const item of onRail) {
  const place = document.createElement("li");
  if (item.name) {
    const button = document.createElement("button");
    button.type = "button";
    button.append(hang(item, item.photo, ""));
    const name = document.createElement("b");
    name.textContent = item.name;
    const facts = document.createElement("span");
    facts.textContent = `${sizeText(item)}, ${SHOP.currency} ${item.price}`;
    button.append(name, facts);
    button.addEventListener("click", () => { location.hash = slugOf(item); });
    place.append(button);
  } else {
    place.append(hang(item, item.photo, ""));
  }
  track.append(place);
}
if (available.length === 0) track.setAttribute("aria-hidden", "true");

// 3. The clothes stay still. When the pointer is on one, thrift.css turns it a little.
//    A phone has no pointer, so there the piece nearest the middle gets the turn.
//    JavaScript marks that piece with the word "front".
const places = [...track.children];

function markFront() {
  const middle = track.scrollLeft + track.clientWidth / 2;
  const distance = (place) => Math.abs(place.offsetLeft + place.offsetWidth / 2 - middle);
  const nearest = places.reduce((best, place) => (distance(place) < distance(best) ? place : best));
  for (const place of places) place.classList.toggle("front", place === nearest);
}
track.addEventListener("scroll", markFront, { passive: true });

// 4. The arrows slide the rail by one piece. They hide when everything already fits.
const slide = (steps) => track.scrollBy({
  left: steps * places[0].offsetWidth,
  behavior: calm ? "auto" : "smooth",
});
rail.querySelector(".back").addEventListener("click", () => slide(-1));
rail.querySelector(".next").addEventListener("click", () => slide(1));

// Runs at the start and again whenever the rail changes width.
new ResizeObserver(() => {
  const fits = track.scrollWidth <= track.clientWidth + 1;
  for (const arrow of rail.querySelectorAll(".arrow")) arrow.hidden = fits;
  markFront();
}).observe(track);

// 5. One piece in full. It opens whenever the address ends in #the-piece, so the
//    phone's Back button closes it and a link to one piece works for everyone.
let addButton = null;

function openLook(item) {
  const stage = document.getElementById("look-stage");
  const picture = document.createElement("img");
  picture.src = photoPath(item);
  picture.alt = item.name;
  stage.replaceChildren(picture);
  document.getElementById("look-name").textContent = item.name;
  document.getElementById("look-price").textContent = `${SHOP.currency} ${item.price}`;

  // Only the facts this piece really has.
  const facts = { Size: sizeText(item, "").trim(), Measurements: item.measures, Flaw: item.flaw, Type: item.kind };
  if (item.size === "Ask") facts.Size = "Ask me on WhatsApp";
  document.getElementById("look-facts").replaceChildren(...Object.entries(facts).flatMap(([label, fact]) => {
    if (!fact) return [];
    const row = document.createElement("div");
    const name = document.createElement("dt");
    name.textContent = label;
    const words = document.createElement("dd");
    words.textContent = fact;
    row.append(name, words);
    return [row];
  }));

  // Front and Back only show if the piece has a second photo.
  const sides = document.getElementById("look-sides");
  sides.hidden = !item.back;
  const turn = (isBack) => {
    picture.src = photoPath({ ...item, photo: isBack ? item.back : item.photo });
    picture.alt = `${item.name}, ${isBack ? "back" : "front"}`;
    sides.children[0].setAttribute("aria-pressed", !isBack);
    sides.children[1].setAttribute("aria-pressed", isBack);
  };
  if (item.back) turn(false);
  sides.children[0].onclick = () => turn(false);
  sides.children[1].onclick = () => turn(true);

  // A new bag button each time, so it belongs to this piece only.
  addButtons.delete(addButton);
  addButton = document.createElement("button");
  addButton.type = "button";
  addButton.className = "add";
  setUpAddButton(addButton, item); // from bag.js
  const ask = document.createElement("a");
  ask.className = "ask";
  ask.target = "_blank";
  ask.rel = "noopener";
  ask.href = askLink(item); // from thrift.js
  ask.textContent = "Order on WhatsApp";
  document.getElementById("look-actions").replaceChildren(addButton, ask);
  markButtons();
  if (!look.open) look.showModal();
  look.scrollTop = 0;
}

function readAddress() {
  const item = available.find((piece) => "#" + slugOf(piece) === location.hash);
  if (item) openLook(item);
  else if (look.open) look.close();
}
addEventListener("hashchange", readAddress);
readAddress();

document.getElementById("look-close").addEventListener("click", () => look.close());
look.addEventListener("click", (event) => {
  if (event.target === look) look.close(); // a tap outside closes it too
});
look.addEventListener("close", () => {
  addButtons.delete(addButton);
  // Take the piece out of the address, without moving the page.
  history.replaceState(null, "", location.pathname + location.search);
});
