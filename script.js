// JavaScript is the BEHAVIOUR of the page.
// SHOP and PRODUCTS come from products.js, which loaded just before this file.

// 1. Find the parts of the page we need to work with.
const searchBox = document.getElementById("search");
const brandRow = document.getElementById("brands");
const catalogue = document.getElementById("catalogue");
const countLine = document.getElementById("count");
const cardTemplate = document.getElementById("card-template");

document.getElementById("shop-name").textContent = SHOP.name;
document.getElementById("shop-whatsapp").href = `https://wa.me/${SHOP.whatsapp}`;

// Split the list in two. "!" means "not".
const forSale = PRODUCTS.filter((item) => !item.sold);
const sold = PRODUCTS.filter((item) => item.sold);

// 2. Make the list of brands from the items themselves.
//    A Set throws away duplicates, so each brand appears once.
const brands = [...new Set(forSale.map((item) => item.brand))];

// Which brand is picked right now. "let" is a box whose value can change.
let pickedBrand = "All";

// 3. Make one button per brand, plus "All" at the front.
//    A new brand in products.js gets a button with no extra work.
for (const brand of ["All", ...brands]) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = brand;
  button.addEventListener("click", () => {
    pickedBrand = brand;
    show();
  });
  brandRow.append(button);
}

// 4. Build the WhatsApp link for one item.
//    encodeURIComponent makes spaces and symbols safe inside a web address.
function whatsappLink(item) {
  // A thrift piece has one size, so ask if it is still there instead of asking a size.
  const message = item.size
    ? `Hi! Is this still available? ${item.name}, size ${item.size} (${SHOP.currency} ${item.price})`
    : `Hi! I'd like to order: ${item.name} (${SHOP.currency} ${item.price}). My size is: `;
  return chatLink(message);
}

function chatLink(message) {
  return `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(message)}`;
}

// Was this item added in the last 7 days? Dates are counted in milliseconds.
function isNew(item) {
  if (!item.added) return false;
  const age = Date.now() - new Date(item.added + "T00:00");
  return age >= 0 && age < 7 * 24 * 60 * 60 * 1000;
}

// Play a clip only while it is on screen, to save the visitor's data and battery.
const lessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const watcher = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (isIntersecting && !lessMotion) target.play().catch(() => {});
    else target.pause();
  }
});

// 5. Copy the mould from index.html and fill it in for one item.
function makeCard(item) {
  const card = cardTemplate.content.cloneNode(true);

  const photo = card.querySelector("img");
  photo.src = "images/" + encodeURIComponent(item.photo);
  photo.alt = item.name;
  if (!item.photo.endsWith(".svg")) photo.className = "drift";

  if (item.video) {
    const clip = document.createElement("video");
    clip.src = "images/" + encodeURIComponent(item.video);
    clip.poster = photo.src; // shown while the clip loads
    clip.muted = clip.loop = clip.playsInline = true;
    clip.controls = lessMotion;
    clip.preload = "none";
    clip.setAttribute("aria-label", item.name);
    photo.replaceWith(clip);
    watcher.observe(clip);
  }

  if (isNew(item)) {
    const tag = document.createElement("span");
    tag.className = "new";
    tag.textContent = "New";
    card.querySelector(".media").append(tag);
  }

  card.querySelector("h3").textContent = item.name;
  card.querySelector(".price").textContent = `${SHOP.currency} ${item.price}`;

  // Keep only the details this item really has, then join them with a comma.
  const details = [item.size && `Size ${item.size}`, item.colours, item.boxed && "with box"].filter(Boolean);
  card.querySelector(".details").textContent = details.join(", ");

  const button = card.querySelector(".order");
  button.href = whatsappLink(item);
  button.setAttribute("aria-label", `Order on WhatsApp: ${item.name}`);

  return card;
}

// 6. Does this item match what the visitor typed and picked?
function matches(item) {
  if (pickedBrand !== "All" && item.brand !== pickedBrand) return false;

  // Lower case on both sides, so "RUNNER" finds "Runner".
  const text = `${item.brand} ${item.name} ${item.colours || ""} ${item.size ? "size " + item.size : ""}`.toLowerCase();
  let typed = searchBox.value.toLowerCase();

  // "size l" must mean exactly size L, not every word with an L in it.
  const sizeAsked = typed.match(/\bsize (\w+)/);
  if (sizeAsked) {
    if ((item.size || "").toLowerCase() !== sizeAsked[1]) return false;
    typed = typed.replace(sizeAsked[0], "");
  }

  const words = typed.split(/\s+/);

  // Every word must be there, in any order: "runner mint" finds "Mint Runner".
  return words.every((word) => text.includes(word));
}

// 7. Draw the page: keep the matching items, then group them by brand.
function show() {
  // Mark the picked button. style.css colours the pressed one dark.
  for (const button of brandRow.children) {
    button.setAttribute("aria-pressed", button.textContent === pickedBrand);
  }

  const found = forSale.filter(matches);
  watcher.disconnect(); // forget clips from the last drawing
  catalogue.replaceChildren(); // clear what was there before

  for (const brand of brands) {
    const items = found.filter((item) => item.brand === brand);
    if (items.length === 0) continue; // no empty headings

    const group = document.createElement("section");
    group.className = "brand-group";

    const heading = document.createElement("h2");
    heading.textContent = brand;

    const grid = document.createElement("div");
    grid.className = "grid";
    grid.append(...items.map(makeCard));

    group.append(heading, grid);
    if (brand === "Thrift") {
      const note = document.createElement("p");
      note.className = "note";
      note.textContent = "There is only one of each piece, so message me early.";
      heading.after(note);
    }
    catalogue.append(group);
  }

  countLine.textContent =
    found.length === 0
      ? "Nothing matches. Try another word, or choose All."
      : `${found.length} ${found.length === 1 ? "item" : "items"}`;
}

// 8. Redraw whenever the visitor types, and once at the start.
searchBox.addEventListener("input", show);
show();

// 9. The moving row of sold pieces.
if (sold.length > 0) {
  document.getElementById("sold").hidden = false;
  document.getElementById("ask").href = chatLink("Hi! I'm looking for a thrift piece: ");

  // Repeat the pieces until one half of the row is wider than a big screen (12 pictures).
  const half = [];
  while (half.length < 12) half.push(...sold);

  [...half, ...half].forEach((item, position) => {
    const piece = document.createElement("figure");
    piece.className = "gone";
    // Screen readers should hear each piece once, not every copy.
    if (position >= sold.length) piece.setAttribute("aria-hidden", "true");

    const photo = document.createElement("img");
    photo.src = "images/" + encodeURIComponent(item.photo);
    photo.alt = "";
    const stamp = document.createElement("span");
    stamp.textContent = "Sold";
    const name = document.createElement("figcaption");
    name.textContent = item.name;

    piece.append(photo, stamp, name);
    document.getElementById("sold-row").append(piece);
  });
}

// 10. The countdown to the next thrift drop.
const WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function nextDrop(now) {
  const [hour, minute] = SHOP.dropTime.split(":").map(Number);
  const drop = new Date(now);
  // Ghana uses UTC all year, so the UTC functions give Ghana time on any phone.
  drop.setUTCHours(hour, minute, 0, 0);
  // % 7 wraps around the week: from Saturday to Friday is 6 days, not -1.
  const daysAway = (WEEK.indexOf(SHOP.dropDay) - now.getUTCDay() + 7) % 7;
  drop.setUTCDate(drop.getUTCDate() + daysAway);
  // Already passed today? Then it is next week's drop.
  if (drop <= now) drop.setUTCDate(drop.getUTCDate() + 7);
  return drop;
}

function tick() {
  const now = new Date();
  let left = Math.floor((nextDrop(now) - now) / 1000); // whole seconds left

  // Take out the biggest unit first, then keep what remains for the next one.
  for (const [id, size] of [["days", 86400], ["hours", 3600], ["minutes", 60], ["seconds", 1]]) {
    document.getElementById(id).textContent = String(Math.floor(left / size)).padStart(2, "0");
    left = left % size;
  }
}

if (WEEK.includes(SHOP.dropDay)) {
  const time = nextDrop(new Date()).toLocaleTimeString("en-US", {
    hour: "numeric", minute: "2-digit", timeZone: "UTC",
  });
  document.getElementById("drop-label").textContent = `Next thrift drop: ${SHOP.dropDay}, ${time}`;
  document.getElementById("drop").hidden = false;
  tick();
  setInterval(tick, 1000); // run tick again every second
}
