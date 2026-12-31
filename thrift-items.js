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
  "Shorts",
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
//             Write "Ask" if you have not checked it yet: it says "Ask me the size"
//   photo     the file name of the picture
//             A cut-out (.webp or .png, no background) looks best. A .jpg works too.
//   hangs     write  hangs: true  if the piece is on a hanger in the photo.
//             Without it, the rail draws a hanger for you.
//   back      optional, a second photo. It adds Front and Back buttons in the close-up.
//   added     the day you post it, "YEAR-MONTH-DAY". New tag for 7 days, newest first.
//   measures  optional, helps a lot with thrift sizes
//   flaw      optional, say it honestly and people will trust you
//   hide      write  hide: true  to take a piece off the site but keep its details here.
//             Delete those words to bring it back.
//   sold      write  sold: true  when it goes. It moves to "Gone already".
//
// PRACTICE PROJECT: the prices below are made up, the same as in products.js.
const THRIFT = [
  { name: "Tropical tee", kind: "Shirts", price: 80, size: "Ask", photo: "tropical-tee-front.webp", back: "tropical-tee-back.webp", hangs: true, added: "2026-12-30" },
  { name: "Graffiti jorts", kind: "Jorts", price: 110, size: "Ask", photo: "graffiti-jorts-front.webp", back: "graffiti-jorts-back.webp", added: "2026-12-30" },
  { name: "Indigo flare jeans", kind: "Jeans", price: 140, size: "Ask", photo: "indigo-flare-jeans.webp", added: "2026-12-30" },
  { name: "Association 90 jersey", kind: "Shirts", price: 90, size: "Ask", photo: "association-90-jersey.webp", hangs: true, added: "2026-12-30" },
  { name: "Dog and cat shorts", kind: "Shorts", price: 100, size: "Ask", photo: "dog-and-cat-shorts.webp", added: "2026-12-30" },
  { name: "Butterfly jeans", kind: "Jeans", price: 150, size: "Ask", photo: "butterfly-jeans.webp", added: "2026-12-30" },
  { name: "Navy stripe long sleeve", kind: "Shirts", price: 80, size: "Ask", photo: "navy-stripe-long-sleeve.webp", hangs: true, added: "2026-12-30" },
  { hide: true, name: "Ralph Lauren pink polo", kind: "Polos", price: 120, size: "Ask", photo: "pink-polo.webp", added: "2026-12-30" },
  { name: "Arc'teryx long sleeve polo", kind: "Polos", price: 150, size: "Ask", photo: "purple-long-sleeve-polo.webp", hangs: true, added: "2026-12-30" },
  { name: "Ralph Lauren blue shirt", kind: "Shirts", price: 120, size: "Ask", photo: "blue-button-down.webp", hangs: true, added: "2026-12-30" },
  { hide: true, name: "Olive barrel jeans", kind: "Jeans", price: 140, size: "Ask", photo: "olive-barrel-jeans.webp", added: "2026-12-30" },
  { hide: true, name: "Bear shorts", kind: "Shorts", price: 80, size: "Ask", photo: "bear-shorts.webp", added: "2026-12-30" },
  { name: "Whisker wide jeans", kind: "Jeans", price: 140, size: "Ask", photo: "whisker-wide-jeans.webp", added: "2026-12-30" },
  { hide: true, name: "White ringer tee", kind: "Shirts", price: 70, size: "Ask", photo: "white-ringer-tee.webp", added: "2026-12-30" },
  { name: "Dark panel jorts", kind: "Jorts", price: 120, size: "Ask", photo: "dark-panel-jorts.webp", added: "2026-12-30" },
  { hide: true, name: "Charcoal henley", kind: "Shirts", price: 80, size: "Ask", photo: "charcoal-henley.webp", added: "2026-12-30" },
  { hide: true, name: "Cape print tee", kind: "Shirts", price: 70, size: "Ask", photo: "cape-print-tee.webp", added: "2026-12-30" },
  { name: "Abstract print jeans", kind: "Jeans", price: 150, size: "Ask", photo: "abstract-print-jeans.webp", added: "2026-12-30" },
  { name: "Black fade jeans", kind: "Jeans", price: 140, size: "Ask", photo: "black-fade-jeans.webp", added: "2026-12-30" },
  { name: "Cream wide jeans", kind: "Jeans", price: 130, size: "Ask", photo: "cream-wide-jeans.webp", added: "2026-12-30" },
  { name: "Acid wash jeans", kind: "Jeans", price: 140, size: "Ask", photo: "acid-wash-jeans.webp", added: "2026-12-30" },
  { name: "Panel jeans", kind: "Jeans", price: 130, size: "Ask", photo: "panel-jeans.webp", added: "2026-12-30" },
  { name: "Rust fade jeans", kind: "Jeans", price: 140, size: "Ask", photo: "rust-fade-jeans.webp", added: "2026-12-30" },
  { name: "Blue barrel jeans", kind: "Jeans", price: 140, size: "Ask", photo: "blue-barrel-jeans.webp", added: "2026-12-30" },
  { name: "Washed black jeans", kind: "Jeans", price: 130, size: "Ask", photo: "washed-black-jeans.webp", added: "2026-12-30" },
  { name: "Light wide jorts", kind: "Jorts", price: 110, size: "Ask", photo: "light-wide-jorts.webp", added: "2026-12-30" },
  { hide: true, name: "Stone panel jorts", kind: "Jorts", price: 110, size: "Ask", photo: "stone-panel-jorts.webp", added: "2026-12-30" },
  { name: "Faded blue jorts", kind: "Jorts", price: 100, size: "Ask", photo: "faded-blue-jorts.webp", added: "2026-12-30" },
];
