// The bottom of the page, shared by every page that loads this file.
// Change it here once and it changes on all of them.
// It loads after products.js, because it needs the shop name and WhatsApp number.

// "currentScript" is the <script> tag running right now, so the footer lands
// exactly where that tag sits in the HTML.
document.currentScript.insertAdjacentHTML("beforebegin", `
  <footer class="site-foot">
    <div class="foot-columns">
      <div>
        <p class="foot-name" id="foot-name"></p>
        <p>KNUST, Kumasi</p>
        <p>Delivery or pickup</p>
      </div>
      <nav aria-labelledby="foot-shop">
        <h2 id="foot-shop">Shop</h2>
        <a href="index.html">Home</a>
        <a href="thrift.html">Thrift</a>
        <a href="shop.html">Whole shop</a>
      </nav>
      <nav aria-labelledby="foot-help">
        <h2 id="foot-help">Get help</h2>
        <a href="thrift.html#how-to-order">How thrift works</a>
        <a id="shop-whatsapp">Message me on WhatsApp</a>
      </nav>
      <nav aria-labelledby="foot-snap">
        <h2 id="foot-snap">Snapchat</h2>
        <a href="https://www.snapchat.com/add/edithnot_edit">@edithnot_edit</a>
        <a href="https://www.snapchat.com/add/heyedithhhh">@heyedithhhh</a>
      </nav>
    </div>
    <div class="foot-rules">
      <div>
        <h2>Returns</h2>
        <p>No returns on thrift pieces. Check the size, photos and any flaw before you pay.</p>
      </div>
    </div>
    <div class="foot-end">
      <p id="foot-year"></p>
      <a href="#top">Back to top</a>
    </div>
  </footer>
`);

document.getElementById("shop-whatsapp").href = `https://wa.me/${SHOP.whatsapp}`;
document.getElementById("foot-name").textContent = SHOP.name;
document.getElementById("foot-year").textContent = `© ${new Date().getFullYear()} ${SHOP.name}`;
