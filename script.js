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

// 2. Make the list of brands from the items themselves.
//    A Set throws away duplicates, so each brand appears once.
const brands = [...new Set(PRODUCTS.map((item) => item.brand))];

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
  const message =
    `Hi! I'd like to order: ${item.name} (${SHOP.currency} ${item.price}). My size is: `;
  return `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(message)}`;
}

// 5. Copy the mould from index.html and fill it in for one item.
function makeCard(item) {
  const card = cardTemplate.content.cloneNode(true);

  const photo = card.querySelector("img");
  photo.src = "images/" + encodeURIComponent(item.photo);
  photo.alt = item.name;

  card.querySelector("h3").textContent = item.name;
  card.querySelector(".price").textContent = `${SHOP.currency} ${item.price}`;

  // Keep only the details this item really has, then join them with a comma.
  const details = [item.colours, item.boxed && "with box"].filter(Boolean);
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
  const text = `${item.brand} ${item.name} ${item.colours || ""}`.toLowerCase();
  const words = searchBox.value.toLowerCase().split(/\s+/);

  // Every word must be there, in any order: "runner mint" finds "Mint Runner".
  return words.every((word) => text.includes(word));
}

// 7. Draw the page: keep the matching items, then group them by brand.
function show() {
  // Mark the picked button. style.css colours the pressed one dark.
  for (const button of brandRow.children) {
    button.setAttribute("aria-pressed", button.textContent === pickedBrand);
  }

  const found = PRODUCTS.filter(matches);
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
