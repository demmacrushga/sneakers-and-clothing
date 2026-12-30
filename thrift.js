// The thrift page. SHOP comes from products.js, chatLink from bag.js.

document.getElementById("shop-name").textContent = SHOP.name;
document.getElementById("chat").href = chatLink("Hi! I have a question about your thrift: ");

const box = document.getElementById("pieces");
const mould = document.getElementById("piece");

const searchBox = document.getElementById("search");

// THRIFT_PIECES and photoPath come from items.js.
const available = THRIFT_PIECES.filter((piece) => !piece.sold);
const gone = THRIFT_PIECES.filter((piece) => piece.sold);

function isNew(piece) {
  const age = Date.now() - new Date(piece.added + "T00:00");
  return age >= 0 && age < 7 * 24 * 60 * 60 * 1000; // 7 days in milliseconds
}

// The WhatsApp link for one piece. rail.js uses it too.
const askLink = (piece) =>
  chatLink(`Hi! Is this thrift piece still available? ${piece.name}, ${sizeText(piece, "size")}, ${SHOP.currency} ${piece.price}`);

// 1. Copy the mould and fill it in for one piece.
function makePiece(piece) {
  const card = mould.content.cloneNode(true);
  const photo = card.querySelector("img");
  photo.src = photoPath(piece);
  photo.alt = piece.name;
  if (isCutout(piece.photo)) photo.className = "cutout";
  else if (!piece.photo.endsWith(".svg")) photo.className = "drift"; // slow zoom for normal photos

  if (isNew(piece)) {
    const tag = document.createElement("span");
    tag.className = "new";
    tag.textContent = "New";
    card.querySelector(".media").append(tag);
  }

  const price = `${SHOP.currency} ${piece.price}`;
  card.querySelector("h3").textContent = piece.name;
  card.querySelector(".price").textContent = price;
  card.querySelector(".details").textContent = [
    sizeText(piece),
    piece.measures,
    piece.flaw && `Flaw: ${piece.flaw}`,
  ].filter(Boolean).join("\n"); // \n starts a new line

  setUpAddButton(card.querySelector(".add"), piece); // from bag.js

  const ask = card.querySelector(".ask");
  ask.href = askLink(piece);
  ask.setAttribute("aria-label", `Order on WhatsApp: ${piece.name}`);
  return card;
}

// 2. Filter buttons with counts, the same as on the whole shop page.
const FILTERS = { Type: "kind", Size: "size" };
const picked = {}; // for example { kind: "Hoodies", size: "L" }

function makeFilters() {
  for (const [title, field] of Object.entries(FILTERS)) {
    const counts = {};
    // Every group shows, even at 0, so people can see what you sell.
    if (field === "kind") for (const kind of KINDS) counts[kind] = 0;
    for (const piece of available) {
      if (piece[field] === "Ask") continue; // no button for a size you have not checked
      counts[piece[field]] = (counts[piece[field]] || 0) + 1;
    }
    if (Object.keys(counts).length < 2) continue; // one choice is no choice

    const row = document.createElement("div");
    row.className = "filter";
    row.setAttribute("role", "group");
    row.setAttribute("aria-label", title);
    const name = document.createElement("h2");
    name.textContent = title;
    const buttons = document.createElement("div");

    for (const [value, count] of Object.entries(counts)) {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-pressed", false);
      const number = document.createElement("span");
      number.textContent = count;
      button.append(value + " ", number);
      button.addEventListener("click", () => {
        const letGo = picked[field] === value; // tapping again lets go
        picked[field] = letGo ? undefined : value;
        for (const other of buttons.children) other.setAttribute("aria-pressed", !letGo && other === button);
        show();
      });
      buttons.append(button);
    }
    row.append(name, buttons);
    document.getElementById("filters").append(row);
  }
}

// 3. Draw the pieces, one group after another.
function show() {
  const found = available.filter((piece) => fitsSearch(piece, searchBox.value) &&
    Object.values(FILTERS).every((field) => !picked[field] || piece[field] === picked[field]));
  addButtons.clear(); // forget the buttons from the last drawing
  box.replaceChildren();

  // Your groups in order, then any kind that is not in the list.
  const groups = new Set([...KINDS, ...found.map((piece) => piece.kind)]);
  for (const kind of groups) {
    const pieces = found.filter((piece) => piece.kind === kind);
    if (pieces.length === 0) continue; // no empty headings
    const group = document.createElement("section");
    group.className = "brand-group";
    const heading = document.createElement("h2");
    heading.textContent = kind;
    const grid = document.createElement("div");
    grid.className = "grid";
    grid.append(...pieces.map(makePiece));
    group.append(heading, grid);
    box.append(group);
  }
  markButtons();

  const count = document.getElementById("count");
  count.textContent = found.length === 0 ? "" : `${found.length} ${found.length === 1 ? "piece" : "pieces"}`;
  if (found.length === 0) box.append(emptyMessage());
}

// What to say when there is nothing to show.
function emptyMessage() {
  const message = document.createElement("p");
  message.className = "empty";
  const link = document.createElement("a");
  if (searchBox.value.trim()) {
    message.textContent = "No thrift piece matches. ";
    link.href = "shop.html?q=" + encodeURIComponent(searchBox.value.trim());
    link.textContent = "Search the whole shop";
  } else if (picked.kind) {
    const kind = picked.kind.toLowerCase();
    message.textContent = `No ${kind}${picked.size ? " in that size" : ""} right now. `;
    link.href = chatLink(`Hi! I'm looking for ${kind}. My size and budget: `);
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Ask me to look out for some";
  } else {
    message.textContent = "The rail is empty right now. New pieces go up at the next drop.";
    return message;
  }
  message.append(link);
  return message;
}

makeFilters();
show();

// Search as you type. If the rail is empty, the search goes to the whole shop as usual.
if (available.length > 0) {
  searchBox.addEventListener("input", show);
  document.getElementById("search-form").addEventListener("submit", (event) => {
    event.preventDefault();
    searchBox.blur(); // hides the phone keyboard
    document.getElementById("count").scrollIntoView({ block: "center" });
  });
}
document.getElementById("ask").href = chatLink("Hi! I'm looking for a thrift piece. Item, size and budget: ");

// 4. The moving row of sold pieces, the same as on the home page.
if (gone.length > 0) {
  document.getElementById("sold-title").textContent = "Gone already";
  document.querySelector(".belt").hidden = false;
  const half = [];
  while (half.length < 12) half.push(...gone); // enough to fill a wide screen
  [...half, ...half].forEach((piece, position) => {
    const figure = document.createElement("figure");
    figure.className = "gone";
    if (position >= gone.length) figure.setAttribute("aria-hidden", "true");
    const photo = document.createElement("img");
    photo.src = photoPath(piece);
    photo.alt = "";
    const stamp = document.createElement("span");
    stamp.textContent = "Sold";
    const name = document.createElement("figcaption");
    name.textContent = piece.name;
    figure.append(photo, stamp, name);
    document.getElementById("sold-row").append(figure);
  });
}

// 5. The countdown. Ghana uses UTC all year, so UTC functions give Ghana time.
const WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function nextDrop(now) {
  const [hour, minute] = SHOP.dropTime.split(":").map(Number);
  const drop = new Date(now);
  drop.setUTCHours(hour, minute, 0, 0);
  drop.setUTCDate(drop.getUTCDate() + ((WEEK.indexOf(SHOP.dropDay) - now.getUTCDay() + 7) % 7));
  if (drop <= now) drop.setUTCDate(drop.getUTCDate() + 7); // passed already, so next week
  return drop;
}

function tick() {
  const now = new Date();
  let left = Math.floor((nextDrop(now) - now) / 1000);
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
  setInterval(tick, 1000);
}
