// Pieces that BOTH pages need, written once here instead of twice in the HTML.
// Text between ` ` marks can run over many lines, so it can hold HTML.

// The top of the page: name, search, bag.
document.body.insertAdjacentHTML("afterbegin", `
  <header class="top">
    <a class="shop-name" id="shop-name" href="index.html"></a>
    <nav aria-label="Main">
      <a href="thrift.html">Thrift</a>
      <a href="shop.html">Whole shop</a>
      <a href="index.html#how-to-order">How to order</a>
    </nav>
    <!-- A form with an "action" goes to that page and adds ?q=what-you-typed -->
    <form class="search" id="search-form" action="shop.html" role="search">
      <button aria-label="Search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg></button>
      <input id="search" name="q" type="search" placeholder="Item, colour or size" aria-label="Search the shop" autocomplete="off">
    </form>
    <button class="bag-button" id="bag-button" type="button">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16l-1 13H5zM8.5 11V7a3.5 3.5 0 0 1 7 0v4"/></svg>
      Bag <span id="bag-count">0</span>
    </button>
  </header>

  <!-- The bag. A <dialog> stays hidden until bag.js opens it. -->
  <dialog id="bag" aria-labelledby="bag-title">
    <div class="bag-head">
      <h2 id="bag-title">Your bag</h2>
      <button id="bag-close" type="button">Close</button>
    </div>
    <p id="bag-note" role="status"></p>
    <ul id="bag-list"></ul>
    <div id="bag-foot">
      <p class="total">Total <b id="bag-total"></b></p>
      <a class="order" id="bag-order" target="_blank" rel="noopener">Order on WhatsApp</a>
      <p>Nothing to pay yet. I confirm your items are in stock first.</p>
    </div>
  </dialog>

  <!-- A mould for one item. The browser does not show a <template>;
       script.js copies it once for every item in products.js. -->
  <template id="card-template">
    <article class="card">
      <div class="media"><img alt="" width="600" height="600"></div>
      <div class="card-top">
        <h3></h3>
        <p class="price"></p>
      </div>
      <p class="details"></p>
      <button class="add" type="button">Add to bag</button>
      <a class="ask" target="_blank" rel="noopener">Order on WhatsApp</a>
    </article>
  </template>
`);

// Underline the page you are on.
for (const link of document.querySelectorAll(".top nav a")) {
  if (link.pathname === location.pathname && !link.hash) link.setAttribute("aria-current", "page");
}
