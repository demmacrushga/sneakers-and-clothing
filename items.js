// Joins products.js and thrift-items.js, so the search and the bag can see both.
// You never need to edit this file to change items.

// If thrift-items.js has a typing mistake, THRIFT will not exist. An empty list
// keeps the rest of the site working until you fix it.
const THRIFT_PIECES = (typeof THRIFT === "undefined" ? [] : THRIFT)
  // { ...piece } copies a piece, then we add two more facts to the copy.
  .map((piece) => ({ ...piece, brand: "Thrift", folder: "images/thrift/" }))
  // Newest first. Dates written YEAR-MONTH-DAY sort correctly as plain text.
  .sort((a, b) => (b.added || "").localeCompare(a.added || ""));

const ALL_ITEMS = [...THRIFT_PIECES, ...PRODUCTS];

const photoPath = (item) => (item.folder || "images/") + encodeURIComponent(item.photo);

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
