// THE THRIFT PARTS OF THE HOME PAGE: the line-up at the top, the newest pieces,
// and the big list of types. Everything comes from thrift-items.js.
const onSale = THRIFT_PIECES.filter((piece) => !piece.sold);

// 1. The line-up. Name the pieces you want at the top, left to right.
//    If one sells, the next piece in your list takes its place.
const LINE_UP = ["Tropical tee", "Indigo flare jeans", "Dog and cat shorts", "Butterfly jeans", "Association 90 jersey"];
const chosen = LINE_UP.map((name) => onSale.find((piece) => piece.name === name)).filter(Boolean);
const spare = onSale.filter((piece) => !chosen.includes(piece) && isCutout(piece.photo));
const lineUp = [...chosen, ...spare].slice(0, LINE_UP.length);

document.getElementById("line-up").append(...lineUp.map((piece) => {
  const link = document.createElement("a");
  link.href = "thrift.html#" + slugOf(piece);
  const photo = document.createElement("img");
  photo.src = photoPath(piece);
  photo.alt = piece.name;
  const price = document.createElement("span");
  price.textContent = `${SHOP.currency} ${piece.price}`;
  link.append(photo, price);
  return link;
}));

// 2. Eight pieces, one from each type in turn, so it is not all jeans.
const byKind = KINDS.map((kind) => onSale.filter((piece) => piece.kind === kind));
const mixed = [];
for (let turn = 0; turn < onSale.length; turn++) {
  for (const pieces of byKind) if (pieces[turn]) mixed.push(pieces[turn]);
}
document.getElementById("just-in").append(...mixed.slice(0, 8).map(makeTile));
document.getElementById("thrift-new").hidden = onSale.length === 0;
markButtons();

// 3. The big list of types. Only the ones you have right now.
document.getElementById("kinds").append(...KINDS.flatMap((kind, i) => {
  if (byKind[i].length === 0) return [];
  const row = document.createElement("li");
  const link = document.createElement("a");
  link.href = "thrift.html?type=" + encodeURIComponent(kind);
  const count = document.createElement("sup");
  count.textContent = byKind[i].length;
  link.append(kind, count);
  row.append(link);
  return [row];
}));
