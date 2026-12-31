// ONE THRIFT TILE: a tall photo, then the name, size and price. The home page and the
// thrift page both use it. Tapping it opens the piece on the thrift page.

// "Tropical tee" becomes "tropical-tee", so every piece has its own web address:
// thrift.html#tropical-tee. You can send that link to a buyer.
const slugOf = (piece) => piece.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function makeTile(piece) {
  const tile = document.createElement("article");
  tile.className = "tile";
  // The names come from your own list, but textContent below keeps any symbol in them safe.
  tile.innerHTML = `
    <a>
      <span class="tile-photo"><img alt="" loading="lazy"></span>
      <h3></h3>
      <p class="tile-size"></p>
      <p class="tile-price"></p>
    </a>
    <button class="quick" type="button">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path class="plus" d="M12 5v14M5 12h14"/><path class="tick" d="M5 13l4.5 4.5L19 7"/></svg>
    </button>`;
  // On the thrift page itself "#name" is enough, and it keeps the type you picked.
  const page = document.getElementById("look") ? "" : "thrift.html";
  tile.querySelector("a").href = page + "#" + slugOf(piece);

  const holder = tile.querySelector(".tile-photo");
  holder.firstElementChild.src = photoPath(piece);
  if (!isCutout(piece.photo) && !piece.photo.endsWith(".svg")) holder.classList.add("full");
  if (piece.back) {
    // The back photo sits on top and shows when the pointer is on the tile.
    const back = document.createElement("img");
    back.src = photoPath({ ...piece, photo: piece.back });
    back.alt = "";
    back.loading = "lazy";
    holder.classList.add("two");
    holder.append(back);
  }
  if (isNew(piece)) {
    const tag = document.createElement("span");
    tag.className = "tile-new";
    tag.textContent = "New";
    holder.append(tag);
  }

  tile.querySelector("h3").textContent = piece.name;
  tile.querySelector(".tile-size").textContent = sizeText(piece);
  tile.querySelector(".tile-price").textContent = `${SHOP.currency} ${piece.price}`;
  setUpAddButton(tile.querySelector(".quick"), piece); // from bag.js
  return tile;
}
