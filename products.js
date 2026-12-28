// ============================================================
//  THIS IS THE ONLY FILE YOU EDIT TO CHANGE ITEMS OR PRICES.
//  Everyone can read this file once the site is online, so only
//  put SELLING prices here. Never wholesale prices.
// ============================================================

// Your shop details. "const" creates a named box that holds a value.
const SHOP = {
  name: "Sneakers & Clothing",
  currency: "GHC",
  // WhatsApp needs the international format: 233 replaces the first 0.
  // 0543600553  ->  233543600553   (no +, no spaces)
  whatsapp: "233543600553",
  // The day and time you post new thrift every week. The countdown uses this.
  // Time is 24-hour Ghana time: "18:00" is 6pm. Use dropDay: "" to hide the countdown.
  dropDay: "Friday",
  dropTime: "18:00",
};

// Your items. [ ] is a list, and each { } is one item in that list.
//
//   brand    the group it belongs to (spell it the same every time)
//   name     shown on the page and in the WhatsApp message
//   price    a number, without quotes or "GHC"
//   photo    the file name of a picture inside the "images" folder
//   colours  optional
//   boxed    optional, true shows "with box"
//   video    optional, a short clip inside the "images" folder, e.g. "hoodie.mp4"
//            It plays silently on repeat instead of the photo.
//
// THRIFT PIECES use brand: "Thrift" and three more lines:
//   size     the one size you have
//   added    the day you post it, "YEAR-MONTH-DAY". It shows a NEW tag for 7 days.
//   sold     write  sold: true  when it is gone. It moves to "Gone already" by itself.
//
// To add an item: copy one whole { ... }, block, paste it, change the words.
// Do not forget the comma after the closing }.
//
// THESE ARE EXAMPLES with made-up names and prices. Replace them all
// before you share the site.
const PRODUCTS = [
  { brand: "Thrift", name: "Stripe Long Sleeve", price: 80,  size: "M",  added: "2026-12-27", photo: "top-stripe.svg",   colours: "Cream, Blue" },
  { brand: "Thrift", name: "Denim Jorts",        price: 90,  size: "32", added: "2026-12-27", photo: "jorts-denim.svg",  colours: "Blue" },
  { brand: "Thrift", name: "Moss Hoodie",        price: 130, size: "L",  added: "2026-12-26", photo: "hoodie-moss.svg",  colours: "Green" },
  { brand: "Thrift", name: "Coral Hoodie",       price: 130, size: "XL", added: "2026-12-14", photo: "hoodie-coral.svg", colours: "Orange, Red" },
  { brand: "Thrift", name: "Black Jorts",        price: 90,  size: "34", added: "2026-12-14", photo: "jorts-black.svg",  colours: "Black" },
  { brand: "Thrift", name: "Plum Long Sleeve",   price: 80,  size: "S",  added: "2026-12-14", photo: "top-plum.svg",     colours: "Purple, Pink" },
  { brand: "Thrift", name: "Red Long Sleeve",    price: 80,  size: "M",  added: "2026-12-14", photo: "top-red.svg",      colours: "Red", sold: true },
  { brand: "Thrift", name: "Sky Hoodie",         price: 120, size: "M",  added: "2026-12-14", photo: "hoodie-sky.svg",   colours: "Blue", sold: true },
  { brand: "Thrift", name: "Khaki Jorts",        price: 85,  size: "30", added: "2026-12-14", photo: "jorts-khaki.svg",  colours: "Khaki", sold: true },

  { brand: "Runners",   name: "Cobalt Runner",       price: 100, photo: "runner-cobalt.svg", colours: "Blue, Orange" },
  { brand: "Runners",   name: "Mint Runner",         price: 100, photo: "runner-mint.svg",   colours: "White, Green" },
  { brand: "Runners",   name: "Berry Runner",        price: 110, photo: "runner-berry.svg",  colours: "Red, Pink" },
  { brand: "High tops", name: "Plum High Top",       price: 150, photo: "high-plum.svg",     colours: "Purple, Pink", boxed: true },
  { brand: "High tops", name: "Sun High Top",        price: 150, photo: "high-sun.svg",      colours: "Yellow, Orange" },
  { brand: "High tops", name: "Ice High Top",        price: 160, photo: "high-ice.svg",      colours: "White, Blue" },
  { brand: "Courts",    name: "Pine Court Low",      price: 120, photo: "court-pine.svg",    colours: "White, Green" },
  { brand: "Courts",    name: "Rose Court Low",      price: 120, photo: "court-rose.svg",    colours: "Pink, White", boxed: true },
  { brand: "Courts",    name: "Ink Court Low",       price: 120, photo: "court-ink.svg",     colours: "Black, Orange" },
];
