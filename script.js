// JavaScript is the BEHAVIOUR of the page.
// SHOP and PRODUCTS come from products.js, which loaded just before this file.

// The same file runs on both pages: index.html (home) and shop.html (whole shop).

// 1. Things both pages need.
const searchBox = document.getElementById("search");
const cardTemplate = document.getElementById("card-template");

document.getElementById("shop-name").textContent = SHOP.name;
document.getElementById("shop-whatsapp").href = `https://wa.me/${SHOP.whatsapp}`;

// Split the list in two. "!" means "not".
const forSale = PRODUCTS.filter((item) => !item.sold);
const sold = PRODUCTS.filter((item) => item.sold);

// 2. The list of brands, made from the items themselves.
//    A Set throws away duplicates, so each brand appears once.
const brands = [...new Set(forSale.map((item) => item.brand))];

// 3. Build the WhatsApp link for one item.
function whatsappLink(item) {
  // A thrift piece has one size, so ask if it is still there instead of asking a size.
  const message = item.size
    ? `Hi! Is this still available? ${item.name}, size ${item.size} (${SHOP.currency} ${item.price})`
    : `Hi! I'd like to order: ${item.name} (${SHOP.currency} ${item.price}). My size is: `;
  return chatLink(message);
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

// 4. Copy the mould from parts.js and fill it in for one item.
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

  setUpAddButton(card.querySelector(".add"), item); // from bag.js

  const link = card.querySelector(".ask");
  link.href = whatsappLink(item);
  link.setAttribute("aria-label", `Order on WhatsApp: ${item.name}`);

  return card;
}

// 5. HOME PAGE: show six items, taking one from each brand in turn.
function showPreview(box) {
  const picks = [];
  for (let turn = 0; picks.length < 6 && turn < forSale.length; turn++) {
    for (const brand of brands) {
      const item = forSale.filter((one) => one.brand === brand)[turn];
      if (item && picks.length < 6) picks.push(item);
    }
  }
  box.append(...picks.map(makeCard));
  markButtons();
}

// 6. WHOLE SHOP: the filters. Each one says how to read its values from an item.
const FILTERS = [
  { title: "Type", read: (item) => [item.brand] },
  { title: "Colour", read: (item) => (item.colours || "").split(",").map((c) => c.trim()).filter(Boolean) },
  { title: "Size", read: (item) => (item.size ? [item.size] : []) },
];
// What is picked in each row, for example { Type: "Thrift", Size: "L" }.
let picked = {};

function matches(item) {
  for (const { title, read } of FILTERS) {
    if (picked[title] && !read(item).includes(picked[title])) return false;
  }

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

const LETTER_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];
function sizeRank(size) {
  const place = LETTER_SIZES.indexOf(size.toUpperCase());
  return place === -1 ? LETTER_SIZES.length : place; // -1 means "not in the list"
}

function makeFilters(box) {
  for (const { title, read } of FILTERS) {
    // Count how many items have each value: { White: 4, Green: 3 }
    const counts = {};
    for (const value of forSale.flatMap(read)) counts[value] = (counts[value] || 0) + 1;
    if (Object.keys(counts).length === 0) continue;

    const row = document.createElement("div");
    row.className = "filter";
    row.setAttribute("role", "group");
    row.setAttribute("aria-label", title);
    const name = document.createElement("h2");
    name.textContent = title;
    const buttons = document.createElement("div");

    const entries = Object.entries(counts);
    // Letters first, small to big. Number sizes come after, already in order.
    if (title === "Size") entries.sort(([a], [b]) => sizeRank(a) - sizeRank(b));

    for (const [value, count] of entries) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.title = title;
      button.dataset.value = value;
      const number = document.createElement("span");
      number.textContent = count;
      button.append(value + " ", number);
      button.addEventListener("click", () => {
        // Tapping the picked one again lets go of it.
        picked[title] = picked[title] === value ? undefined : value;
        show();
      });
      buttons.append(button);
    }
    row.append(name, buttons);
    box.append(row);
  }
}

// 7. Draw the shop: keep the matching items, then group them by brand.
function show() {
  // Mark the picked buttons. style.css colours the pressed ones dark.
  for (const button of document.querySelectorAll(".filter button")) {
    button.setAttribute("aria-pressed", picked[button.dataset.title] === button.dataset.value);
  }

  const catalogue = document.getElementById("catalogue");
  const found = forSale.filter(matches);
  watcher.disconnect(); // forget clips and buttons from the last drawing
  addButtons.clear();
  catalogue.replaceChildren();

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
  markButtons();

  document.getElementById("count").textContent =
    found.length === 0
      ? "Nothing matches. Try another word or clear the filters."
      : `${found.length} ${found.length === 1 ? "item" : "items"}`;
  const filtering = searchBox.value.trim() || Object.values(picked).some(Boolean);
  document.getElementById("clear").hidden = !filtering;
}

// 8. Which page is this? Only the home page has "preview".
const preview = document.getElementById("preview");
if (preview) {
  showPreview(preview);
} else {
  makeFilters(document.getElementById("filters"));

  // Read the address: shop.html?q=hoodie or shop.html?type=Thrift
  const address = new URLSearchParams(location.search);
  searchBox.value = address.get("q") || "";
  if (brands.includes(address.get("type"))) picked.Type = address.get("type");

  // Here the results change as you type, so the form does not need to reload.
  searchBox.addEventListener("input", show);
  document.getElementById("search-form").addEventListener("submit", (event) => {
    event.preventDefault();
    searchBox.blur(); // hides the phone keyboard
    document.getElementById("count").scrollIntoView({ block: "center" });
  });
  document.getElementById("clear").addEventListener("click", () => {
    searchBox.value = "";
    picked = {};
    show();
    searchBox.focus();
  });
  show();
}

// 9. HOME PAGE: the moving row of sold pieces.
if (preview && sold.length > 0) {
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

// 10. HOME PAGE: the countdown to the next thrift drop.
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

if (preview && WEEK.includes(SHOP.dropDay)) {
  const time = nextDrop(new Date()).toLocaleTimeString("en-US", {
    hour: "numeric", minute: "2-digit", timeZone: "UTC",
  });
  document.getElementById("drop-label").textContent = `Next thrift drop: ${SHOP.dropDay}, ${time}`;
  document.getElementById("drop").hidden = false;
  tick();
  setInterval(tick, 1000); // run tick again every second
}
