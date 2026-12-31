// Joins products.js and thrift-items.js, so the search and the bag can see both.
// You never need to edit this file to change items.

// If thrift-items.js has a typing mistake, THRIFT will not exist. An empty list
// keeps the rest of the site working until you fix it.
const KINDS = typeof THRIFT_KINDS === "undefined" ? [] : THRIFT_KINDS;

// Finds the right group even if you type "polo", "JEANS" or "scarf".
const simple = (word) => word.trim().toLowerCase().replace(/rves$/, "rf").replace(/s$/, "");
function groupOf(kind = "Other") {
  // "Joggers / Sweatpants" can be found by either word.
  const group = KINDS.find((one) => [one, ...one.split("/")].some((word) => simple(word) === simple(kind)));
  return group || kind; // a kind that is not in the list still gets its own group
}

const THRIFT_PIECES = (typeof THRIFT === "undefined" ? [] : THRIFT)
  .filter((piece) => !piece.hide) // skip the ones you have hidden
  // { ...piece } copies a piece, then we add or tidy a few facts in the copy.
  .map((piece) => ({
    ...piece,
    kind: groupOf(piece.kind),
    size: String(piece.size || "One size"),
    brand: "Thrift",
    folder: "images/thrift/",
  }))
  // Newest first. Dates written YEAR-MONTH-DAY sort correctly as plain text.
  .sort((a, b) => (b.added || "").localeCompare(a.added || ""));

const ALL_ITEMS = [...THRIFT_PIECES, ...PRODUCTS];

// "Size L", or just "One size" for scarves and belts.
function sizeText(item, word = "Size") {
  if (item.size === "Ask") return word === "Size" ? "Ask me the size" : "size to confirm";
  return item.size === "One size" ? "One size" : `${word} ${item.size}`;
}

// A cut-out has no background. style.css shows it whole instead of cropping it.
const isCutout = (photo) => /\.(png|webp)$/i.test(photo);

const photoPath = (item) => (item.folder || "images/") + encodeURIComponent(item.photo);

// Was this added in the last 7 days? Dates are counted in milliseconds.
function isNew(item) {
  if (!item.added) return false;
  const age = Date.now() - new Date(item.added + "T00:00");
  return age >= 0 && age < 7 * 24 * 60 * 60 * 1000;
}

// Does this item fit what the visitor typed?
function fitsSearch(item, typed) {
  // Lower case on both sides, so "HOODIE" finds "Hoodie".
  typed = typed.toLowerCase();
  const size = String(item.size || "").toLowerCase();
  const text = [item.brand, item.kind, item.name, item.colours, size && `size ${size}`]
    .filter(Boolean).join(" ").toLowerCase();

  // "size l" must mean exactly size L, not every word with an L in it.
  const sizeAsked = typed.match(/\bsize (\w+)/);
  if (sizeAsked) {
    if (size !== sizeAsked[1]) return false;
    typed = typed.replace(sizeAsked[0], "");
  }

  // Every word must be there, in any order: "hoodie moss" finds "Moss hoodie".
  return typed.split(/\s+/).every((word) => text.includes(word));
}
