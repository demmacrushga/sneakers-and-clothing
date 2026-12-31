// THE BAG. It remembers what a visitor picked, even if they close the page.
// localStorage is a small notebook in the visitor's own browser. It only holds
// text, so JSON.stringify turns our list into text and JSON.parse turns it back.

// Makes a WhatsApp link with the message already written.
// encodeURIComponent makes spaces and symbols safe inside a web address.
function chatLink(message) {
  return `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(message)}`;
}

const bagWindow = document.getElementById("bag");
const bagList = document.getElementById("bag-list");
const bagNote = document.getElementById("bag-note");

// Two items could share a name, so name + size + photo together make the label.
const keyOf = (item) => [item.name, item.size, item.photo].join("|");

// The bag is a list like [{ key: "Moss Hoodie|L|hoodie-moss.svg", size: "L" }]
let bag = [];
try {
  bag = JSON.parse(localStorage.getItem("bag")) || [];
} catch {
  // Nothing saved, or it was damaged: start with an empty bag.
}

// Drop anything that has sold or left the shop since the last visit.
const findItem = (line) => ALL_ITEMS.find((item) => keyOf(item) === line.key && !item.sold);
const before = bag.length;
bag = bag.filter(findItem);
if (bag.length < before) bagNote.textContent = "Something in your bag has sold, so I took it out.";

const inBag = (item) => bag.some((line) => line.key === keyOf(item));

function saveBag() {
  try {
    localStorage.setItem("bag", JSON.stringify(bag));
  } catch {
    // Some private windows do not allow saving. The bag still works until they leave.
  }
  drawBag();
}

function openBag() {
  drawBag();
  bagWindow.showModal();
}

// The message has every item, its size and price, then the total.
function bagMessage(total) {
  const lines = bag.map((line, i) => {
    const item = findItem(line);
    return `${i + 1}. ${item.name}, ${item.size ? sizeText(item, "size") : `size ${line.size || "not chosen yet"}`}, ${SHOP.currency} ${item.price}`;
  });
  return `Hi! I'd like to order:\n${lines.join("\n")}\nTotal: ${SHOP.currency} ${total}\nAre they available?`;
}

function updateOrderLink() {
  // reduce adds up the prices one by one, starting from 0.
  const total = bag.reduce((sum, line) => sum + findItem(line).price, 0);
  document.getElementById("bag-total").textContent = `${SHOP.currency} ${total}`;
  document.getElementById("bag-order").href = chatLink(bagMessage(total));
}

function drawBag() {
  document.getElementById("bag-count").textContent = bag.length;
  document.getElementById("bag-foot").hidden = bag.length === 0;
  bagList.replaceChildren();

  if (bag.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "Nothing here yet. Tap + on anything you like.";
    bagList.append(empty);
    return; // stop here, there is nothing else to draw
  }

  for (const line of bag) {
    const item = findItem(line);
    const row = document.createElement("li");

    const photo = document.createElement("img");
    photo.src = photoPath(item);
    photo.alt = "";

    const words = document.createElement("div");
    const name = document.createElement("b");
    name.textContent = item.name;
    const price = document.createElement("p");
    price.textContent = `${SHOP.currency} ${item.price}`;
    words.append(name, price);

    if (item.size) {
      price.textContent += `, ${sizeText(item, "size")}`;
    } else {
      // No fixed size, so let the visitor write theirs.
      const label = document.createElement("label");
      label.textContent = "Your size ";
      const box = document.createElement("input");
      box.value = line.size || "";
      box.maxLength = 8;
      box.addEventListener("input", () => {
        line.size = box.value.trim();
        try { localStorage.setItem("bag", JSON.stringify(bag)); } catch {}
        updateOrderLink();
      });
      label.append(box);
      words.append(label);
    }

    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", `Remove ${item.name}`);
    remove.addEventListener("click", () => {
      bag = bag.filter((other) => other !== line);
      saveBag();
      markButtons();
      document.getElementById("bag-close").focus();
    });

    row.append(photo, words, remove);
    bagList.append(row);
  }
  updateOrderLink();
}

// Every "Add to bag" button on the page, matched with its item.
const addButtons = new Map();

function markButtons() {
  for (const [button, item] of addButtons) {
    const added = inBag(item);
    const words = added ? "In your bag" : "Add to bag";
    // The small round button on a tile shows a + or a tick, so it keeps its picture.
    if (!button.classList.contains("quick")) button.textContent = words;
    button.classList.toggle("added", added);
    button.setAttribute("aria-label", `${words}: ${item.name}`);
  }
}

// script.js calls this for each card. First tap adds, the next tap opens the bag.
function setUpAddButton(button, item) {
  addButtons.set(button, item);
  button.addEventListener("click", () => {
    if (inBag(item)) return openBag();
    bag.push({ key: keyOf(item), size: item.size || "" });
    saveBag();
    markButtons();
  });
}

document.getElementById("bag-button").addEventListener("click", openBag);
document.getElementById("bag-close").addEventListener("click", () => bagWindow.close());
// A tap on the dark area outside lands on the dialog itself, not on anything in it.
bagWindow.addEventListener("click", (event) => {
  if (event.target === bagWindow) bagWindow.close();
});
drawBag();
