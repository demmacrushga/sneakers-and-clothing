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
};

// Your items. [ ] is a list, and each { } is one item in that list.
//
//   brand    the group it belongs to (spell it the same every time)
//   name     shown on the page and in the WhatsApp message
//   price    a number, without quotes or "GHC"
//   photo    the file name of a picture inside the "images" folder
//   colours  optional
//   boxed    optional, true shows "with box"
//
// To add an item: copy one whole { ... }, block, paste it, change the words.
// Do not forget the comma after the closing }.
//
// THESE ARE EXAMPLES with made-up names and prices. Replace them all
// before the site goes online.
const PRODUCTS = [
  { brand: "Runners",   name: "Cobalt Runner",       price: 100, photo: "runner-cobalt.svg", colours: "Blue, Orange" },
  { brand: "Runners",   name: "Mint Runner",         price: 100, photo: "runner-mint.svg",   colours: "White, Green" },
  { brand: "Runners",   name: "Berry Runner",        price: 110, photo: "runner-berry.svg",  colours: "Red, Pink" },
  { brand: "High tops", name: "Plum High Top",       price: 150, photo: "high-plum.svg",     colours: "Purple, Pink", boxed: true },
  { brand: "High tops", name: "Sun High Top",        price: 150, photo: "high-sun.svg",      colours: "Yellow, Orange" },
  { brand: "High tops", name: "Ice High Top",        price: 160, photo: "high-ice.svg",      colours: "White, Blue" },
  { brand: "Courts",    name: "Pine Court Low",      price: 120, photo: "court-pine.svg",    colours: "White, Green" },
  { brand: "Courts",    name: "Rose Court Low",      price: 120, photo: "court-rose.svg",    colours: "Pink, White", boxed: true },
  { brand: "Courts",    name: "Ink Court Low",       price: 120, photo: "court-ink.svg",     colours: "Black, Orange" },
  { brand: "Clothing",  name: "Stripe Long Sleeve",  price: 80,  photo: "top-stripe.svg",    colours: "Cream, Blue" },
  { brand: "Clothing",  name: "Moss Hoodie",         price: 130, photo: "hoodie-moss.svg",   colours: "Green" },
  { brand: "Clothing",  name: "Coral Hoodie",        price: 130, photo: "hoodie-coral.svg",  colours: "Orange, Red" },
];
