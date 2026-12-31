// The thrift page. SHOP comes from products.js, chatLink from bag.js.

document.getElementById("shop-name").textContent = SHOP.name;
document.getElementById("chat").href = chatLink("Hi! I have a question about your thrift: ");

const box = document.getElementById("pieces");

const searchBox = document.getElementById("search");

// THRIFT_PIECES and photoPath come from items.js.
const available = THRIFT_PIECES.filter((piece) => !piece.sold);
const gone = THRIFT_PIECES.filter((piece) => piece.sold);

// The WhatsApp link for one piece. rail.js uses it too.
const askLink = (piece) =>
  chatLink(`Hi! Is this thrift piece still available? ${piece.name}, ${sizeText(piece, "size")}, ${SHOP.currency} ${piece.price}`);

// 1. The bar: a button for each type, then the size and sort menus.
const typeBar = document.getElementById("types");
const sizeMenu = document.getElementById("size");
const sortMenu = document.getElementById("sort");
let pickedKind = "";

function makeBar() {
  const howMany = (kind) => available.filter((piece) => piece.kind === kind).length;
  // Your groups in order, then any kind that is not in the list.
  const kinds = [...new Set([...KINDS, ...available.map((piece) => piece.kind)])];
  // Types you have come first. Empty ones stay at the end, so people can ask for them.
  kinds.sort((a, b) => (howMany(a) === 0) - (howMany(b) === 0));

  for (const kind of ["", ...kinds]) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.kind = kind;
    const number = document.createElement("sup");
    number.textContent = kind ? howMany(kind) : available.length;
    if (number.textContent === "0") button.className = "none";
    button.append(kind || "All", number);
    button.addEventListener("click", () => {
      pickedKind = kind;
      show();
      // If the visitor is far down the page, bring them back to the first piece.
      const top = document.querySelector("main").offsetTop - 150;
      if (scrollY > top) scrollTo({ top });
    });
    typeBar.append(button);
  }

  // The size menu waits until you have written at least two real sizes.
  const sizes = [...new Set(available.map((piece) => piece.size))].filter((size) => size !== "Ask");
  sizeMenu.hidden = sizes.length < 2;
  sizeMenu.append(new Option("Any size", ""), ...sizes.map((size) => new Option(size, size)));
  sizeMenu.addEventListener("change", show);
  sortMenu.addEventListener("change", show);

  // thrift.html?type=Jeans opens on that type. The home page links use it.
  const asked = new URLSearchParams(location.search).get("type");
  if (kinds.includes(asked)) pickedKind = asked;
}

// 2. Draw the pieces.
function show() {
  const found = available.filter((piece) => fitsSearch(piece, searchBox.value) &&
    (!pickedKind || piece.kind === pickedKind) &&
    (!sizeMenu.value || piece.size === sizeMenu.value));

  // sort() compares two pieces at a time. Below zero means "a goes first".
  const place = (piece) => (KINDS.includes(piece.kind) ? KINDS.indexOf(piece.kind) : KINDS.length);
  if (sortMenu.value === "low") found.sort((a, b) => a.price - b.price);
  else if (sortMenu.value === "high") found.sort((a, b) => b.price - a.price);
  else found.sort((a, b) => place(a) - place(b));

  for (const button of typeBar.children) {
    button.setAttribute("aria-pressed", button.dataset.kind === pickedKind);
  }
  addButtons.clear(); // forget the buttons from the last drawing
  box.replaceChildren(...found.map(makeTile)); // from tile.js
  if (found.length === 0) box.append(emptyMessage());
  markButtons();
  document.getElementById("count").textContent =
    found.length === 0 ? "" : `${found.length} ${found.length === 1 ? "piece" : "pieces"}`;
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
  } else if (pickedKind) {
    const kind = pickedKind.toLowerCase();
    message.textContent = `No ${kind}${sizeMenu.value ? " in that size" : ""} right now. `;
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

makeBar();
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

// 3. The moving row of sold pieces, the same as on the home page.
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

// 4. The countdown. Ghana uses UTC all year, so UTC functions give Ghana time.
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
  document.getElementById("drop-label").textContent = `Next drop: ${SHOP.dropDay}, ${time}`;
  document.getElementById("drop").hidden = false;
  tick();
  setInterval(tick, 1000);
}
