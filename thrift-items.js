// ============================================================
//  YOUR THRIFT PIECES. This is the only file you edit for them.
//  Everyone can read it once it is online, so never put what you
//  paid for a piece in here.
// ============================================================

// Your WhatsApp number, currency and drop day come from SHOP in products.js.

// The groups on the thrift page, in the order they show. Move a line to change the
// order, or add a new one. Each group gets its own button and heading.
const THRIFT_KINDS = [
  "Jeans",
  "Joggers / Sweatpants",
  "Jorts",
  "Polos",
  "Shirts",
  "Hoodies",
  "Jackets",
  "Belts",
  "Scarves",
];

// One { } for each piece. Photos go in the folder images/thrift.
//
//   name      what it is
//   kind      which group it goes in, from the list above, e.g. "Jeans" or "Belts"
//   price     a number, no quotes
//   size      the size on the label. Leave it out for things like scarves: it says "One size"
//   photo     the file name of the picture
//             A cut-out (.png, no background) of the piece on a hanger looks best on
//             the rail. A normal .jpg works too, and gets a hanger drawn on it.
//   back      optional, a second photo. It adds Front and Back buttons in the close-up.
//   added     the day you post it, "YEAR-MONTH-DAY". New tag for 7 days, newest first.
//   measures  optional, helps a lot with thrift sizes
//   flaw      optional, say it honestly and people will trust you
//   sold      write  sold: true  when it goes. It moves to "Gone already".
//
// To see the page with example pieces, delete the two // at the start of the lines
// inside the list, save, and refresh. Take the examples out again before you push.
const THRIFT = [
  // { name: "Example hoodie", kind: "Hoodies", price: 130, size: "L", photo: "hoodie-moss.svg", added: "2026-12-28", measures: "Chest 58 cm, length 70 cm", flaw: "Small mark on left sleeve" },
  // { name: "Example jorts", kind: "Jorts", price: 90, size: "32", photo: "jorts-denim.svg", added: "2026-12-28" },
  // { name: "Example top", kind: "Shirts", price: 80, size: "M", photo: "top-stripe.svg", added: "2026-12-28" },
  // { name: "Example hoodie two", kind: "Hoodies", price: 130, size: "XL", photo: "hoodie-coral.svg", added: "2026-12-28" },
];
