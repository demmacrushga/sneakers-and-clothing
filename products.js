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
// Pairs tagged boxed: true come with a box. Box for other pairs: GHC 20.
//
// PRACTICE PROJECT: every price below is a made-up demo price. Nothing here is for sale.
const PRODUCTS = [
  // --- Air Force ---
  { brand: "Air Force", name: "Halloween Air Force", price: 170, photo: "halloween-air-force.jpg", colours: "Black, Green" },
  { brand: "Air Force", name: "Nike Air Force Batman", price: 130, photo: "nike-air-force-batman.jpg", colours: "Grey, Cream" },
  { brand: "Air Force", name: "Nike Air Force Black", price: 200, photo: "nike-air-force-black.jpg", colours: "Black" },
  { brand: "Air Force", name: "Nike Air Force Black Long", price: 160, photo: "nike-air-force-black-long.jpg", colours: "Black" },
  { brand: "Air Force", name: "Nike Air Force Cream and Ash", price: 120, photo: "nike-air-force-cream-and-ash.jpg", colours: "Cream, Grey" },
  { brand: "Air Force", name: "Nike Air Force Red Big Lace", price: 190, photo: "nike-air-force-red-big-lace.jpg", colours: "Red" },
  { brand: "Air Force", name: "Nike Air Force Suede", price: 150, photo: "nike-air-force-suede.jpg", colours: "Black, Red" },
  { brand: "Air Force", name: "Nike Air Force Venom", price: 110, photo: "nike-air-force-venom.jpg", colours: "Black" },
  { brand: "Air Force", name: "Nike Air Force White", price: 180, photo: "nike-air-force-white.jpg", colours: "White" },
  { brand: "Air Force", name: "Nike Air Force White High", price: 140, photo: "nike-air-force-white-high.jpg", colours: "White" },
  { brand: "Air Force", name: "Nike Air Force Zebra", price: 100, photo: "nike-air-force-zebra.jpg", colours: "Black, White" },
  { brand: "Air Force", name: "PSG Air Force", price: 170, photo: "psg-air-force.jpg", colours: "White, Blue, Grey" },
  { brand: "Air Force", name: "Nike Air Force British Cacao", price: 130, photo: "nike-air-force-british-cacao.jpg", colours: "Cream, Brown, Red" },
  { brand: "Air Force", name: "Nike Air Force Labubu", price: 200, photo: "nike-air-force-labubu.jpg", colours: "Cream, Brown" },
  { brand: "Air Force", name: "Air Force Peace and Love", price: 160, photo: "air-force-peace-and-love.jpg", colours: "Cream, Brown, Blue" },
  { brand: "Air Force", name: "Dior Air Force", price: 120, photo: "dior-air-force.jpg", colours: "White, Black, Brown" },
  { brand: "Air Force", name: "Golden Goose Force", price: 190, photo: "golden-goose-force.jpg", colours: "White, Grey, Brown" },
  { brand: "Air Force", name: "Gucci Air Force", price: 150, photo: "gucci-air-force.jpg", colours: "Cream, Green" },
  { brand: "Air Force", name: "Nike Air Force Concrete Boys", price: 110, photo: "nike-air-force-concrete-boys.jpg", colours: "Green, Yellow, Red" },
  { brand: "Air Force", name: "Nike Air Force 1 Brown Suede", price: 180, photo: "nike-air-force-1-brown-suede.jpg", colours: "Brown" },
  { brand: "Air Force", name: "Air Force 1 Big Lace White", price: 140, photo: "air-force-1-big-lace-white.jpg", colours: "White" },
  { brand: "Air Force", name: "Air Force 1 Big Lace Black", price: 100, photo: "air-force-1-big-lace-black.jpg", colours: "Black" },
  { brand: "Air Force", name: "Nike Air Flea Cactus", price: 170, photo: "nike-air-flea-cactus.jpg", colours: "Black, White" },

  // --- Nike Dunks ---
  { brand: "Nike Dunks", name: "Nike SB Dunk Low Neckface", price: 130, photo: "nike-sb-dunk-low-neckface.jpg", colours: "Black", boxed: true },
  { brand: "Nike Dunks", name: "Nike SB Dunk Powerpuff Girls Blue", price: 200, photo: "nike-sb-dunk-powerpuff-girls-blue.jpg", colours: "Blue, Yellow", boxed: true },
  { brand: "Nike Dunks", name: "Nike SB Dunk Powerpuff Girls Pink", price: 160, photo: "nike-sb-dunk-powerpuff-girls-pink.jpg", colours: "Pink, Orange", boxed: true },
  { brand: "Nike Dunks", name: "Nike SB Dunk Powerpuff Girls Green", price: 120, photo: "nike-sb-dunk-powerpuff-girls-green.jpg", colours: "Green, Black", boxed: true },
  { brand: "Nike Dunks", name: "Nike Dunks SB J Pack Shadow", price: 190, photo: "nike-dunks-sb-j-pack-shadow.jpg", colours: "Black, White" },
  { brand: "Nike Dunks", name: "Nike SB Dunk Midnight Navy", price: 150, photo: "nike-sb-dunk-midnight-navy.jpg", colours: "White, Blue" },
  { brand: "Nike Dunks", name: "Nike SB Dunk Omoto Katsuhiro", price: 110, photo: "nike-sb-dunk-omoto-katsuhiro.jpg", colours: "Cream, Brown" },
  { brand: "Nike Dunks", name: "Nike Dunks SB Photon Dust", price: 180, photo: "nike-dunks-sb-photon-dust.jpg", colours: "White, Grey" },
  { brand: "Nike Dunks", name: "Nike Brown & Pink", price: 140, photo: "nike-brown-and-pink.jpg", colours: "Brown, Pink" },

  // --- Jordans ---
  { brand: "Jordans", name: "Air Jordan 4", price: 100, photo: "air-jordan-4.jpg", colours: "Grey, Cream, Green, Blue, Pink, Teal, Black, White" }, // Zebra, Cream, Green, Grey, Light Blue, Pink, Royal Blue, Teal, Fear
  { brand: "Jordans", name: "Air Jordan 12 Jumpman", price: 170, photo: "air-jordan-12-jumpman.jpg", colours: "White, Red, Gold" },
  { brand: "Jordans", name: "Travis Scott", price: 130, photo: "travis-scott.jpg", colours: "Green, Black, Cream" },
  { brand: "Jordans", name: "Air Jordan 11", price: 200, photo: "air-jordan-11.jpg", colours: "Grey, Cream, Brown" }, // Cool Grey, Cream & Brown
  { brand: "Jordans", name: "Air Jordan 3 Black Cat", price: 160, photo: "air-jordan-3-black-cat.jpg", colours: "Black" },
  { brand: "Jordans", name: "Air Jordan 1 High Union LA Red", price: 120, photo: "air-jordan-1-high-union-la-red.jpg", colours: "Red, White, Black" },
  { brand: "Jordans", name: "Air Jordan 1 High Union LA Red (Boxed Grade)", price: 190, photo: "air-jordan-1-high-union-la-red.jpg", colours: "Red, White, Black", boxed: true },
  { brand: "Jordans", name: "Air Jordan 3 Patchwork Olive and Brown", price: 150, photo: "air-jordan-3-patchwork-olive-and-brown.jpg", colours: "Green, Brown, Cream" },
  { brand: "Jordans", name: "Air Jordan 4 Rare Air Black and Blue", price: 110, photo: "air-jordan-4-rare-air-black-and-blue.jpg", colours: "Black, Blue, Red" },
  { brand: "Jordans", name: "Air Jordan 1 Low Black & Red", price: 180, photo: "air-jordan-1-low-black-and-red.jpg", colours: "Black, Red" },
  { brand: "Jordans", name: "Air Jordan 4 Undefeated Olive", price: 140, photo: "air-jordan-4-undefeated-olive.jpg", colours: "Green, Orange, Black" },
  { brand: "Jordans", name: "Air Jordan 4 Midnight Navy", price: 100, photo: "air-jordan-4-midnight-navy.jpg", colours: "White, Blue, Grey" },
  { brand: "Jordans", name: "Air Jordan 4 White Cement", price: 170, photo: "air-jordan-4-white-cement.jpg", colours: "White, Grey, Red" },
  { brand: "Jordans", name: "Air Jordan 4 Black Cat", price: 130, photo: "air-jordan-4-black-cat.jpg", colours: "Black" },
  { brand: "Jordans", name: "Air Jordan 4 Brick Red", price: 200, photo: "air-jordan-4-brick-red.jpg", colours: "Red, White" },
  { brand: "Jordans", name: "Air Jordan 5 University Blue", price: 160, photo: "air-jordan-5-university-blue.jpg", colours: "Blue, Black" },
  { brand: "Jordans", name: "Air Jordan 5 What The", price: 120, photo: "air-jordan-5-what-the.jpg", colours: "Yellow, Red, Purple, Green" },
  { brand: "Jordans", name: "Air Jordan 5 Wolf Grey", price: 190, photo: "air-jordan-5-wolf-grey.jpg", colours: "Grey" },

  // --- Nike ---
  { brand: "Nike", name: "Nike TN", price: 150, photo: "nike-tn.jpg", colours: "Black" },
  { brand: "Nike", name: "Nike TN Essentials", price: 110, photo: "nike-tn-essentials.jpg", colours: "Brown, Cream" },
  { brand: "Nike", name: "Nike Air Max 95", price: 180, photo: "nike-air-max-95.jpg", colours: "Black, Blue, Green, Orange" }, // Black & Blue, Neon, Dark Army
  { brand: "Nike", name: "Nike Air Zoom Winflo V2", price: 140, photo: "nike-air-zoom-winflo-v2.jpg", colours: "Black, Red" }, // Black, Black & Red
  { brand: "Nike", name: "Nike Free Metcon 6", price: 100, photo: "nike-free-metcon-6.jpg", colours: "Black, Green, Yellow" }, // Black, Green, Mustard
  { brand: "Nike", name: "Nike Air Max 2090 Silhouette", price: 170, photo: "nike-air-max-2090-silhouette.jpg", colours: "Grey, Black, White" },
  { brand: "Nike", name: "Nike Air Max Ma Manière", price: 130, photo: "nike-air-max-ma-maniere.jpg", colours: "Black, Cream, Pink" },
  { brand: "Nike", name: "Nike Guide 10 The Athletic", price: 200, photo: "nike-guide-10-the-athletic.jpg", colours: "Black, Grey" },
  { brand: "Nike", name: "Nike Nocta Hot Step 2 Orange", price: 160, photo: "nike-nocta-hot-step-2-orange.jpg", colours: "Orange" },
  { brand: "Nike", name: "Nike Nocta Hot Step 2 Black", price: 120, photo: "nike-nocta-hot-step-2-black.jpg", colours: "Black" },
  { brand: "Nike", name: "Nike Nocta Glide Black & White", price: 190, photo: "nike-nocta-glide-black-and-white.jpg", colours: "Black, White" },
  { brand: "Nike", name: "Nike Shox R4 White and Blue", price: 150, photo: "nike-shox-r4-white-and-blue.jpg", colours: "White, Blue, Black" },
  { brand: "Nike", name: "Nike Shox R4 White and Red", price: 110, photo: "nike-shox-r4-white-and-red.jpg", colours: "White, Red, Black" },
  { brand: "Nike", name: "Nike Shox R4 Black Patterned", price: 180, photo: "nike-shox-r4-black-patterned.jpg", colours: "Black" },

  // --- Adidas ---
  { brand: "Adidas", name: "Adidas Samba Playboy", price: 140, photo: "adidas-samba-playboy.jpg", colours: "White, Blue", boxed: true },
  { brand: "Adidas", name: "Adidas Samba Black Hearts", price: 100, photo: "adidas-samba-black-hearts.jpg", colours: "Black, White", boxed: true },
  { brand: "Adidas", name: "Adidas ZX 2K Boost", price: 170, photo: "adidas-zx-2k-boost.jpg", colours: "Black, Blue, Orange" },
  { brand: "Adidas", name: "Adidas Samba", price: 130, photo: "adidas-samba.jpg", colours: "Black, White" },
  { brand: "Adidas", name: "Adidas Campus", price: 200, photo: "adidas-campus.jpg", colours: "Black, Pink, White" }, // Black & Pink Laces, Black & White
  { brand: "Adidas", name: "Adidas Athletic", price: 160, photo: "adidas-athletic.jpg", colours: "Grey, Black, Yellow" },
  { brand: "Adidas", name: "Adidas Gazelle", price: 120, photo: "adidas-gazelle.jpg", colours: "Grey" },
  { brand: "Adidas", name: "Adidas Stan Smith", price: 190, photo: "adidas-stan-smith.jpg", colours: "Black" },
  { brand: "Adidas", name: "Adidas Superstar", price: 150, photo: "adidas-superstar.jpg", colours: "Black, White" },
  { brand: "Adidas", name: "Adidas Samba Red Hearts", price: 110, photo: "adidas-samba-red-hearts.jpg", colours: "Pink, Red, White", boxed: true },
  { brand: "Adidas", name: "Stussy Adidas Samba", price: 180, photo: "stussy-adidas-samba.jpg", colours: "White, Green", boxed: true },

  // --- Converse ---
  { brand: "Converse", name: "Comme des Garçons High Black", price: 140, photo: "comme-des-garcons-high-black.jpg", colours: "Black, White, Red", boxed: true },
  { brand: "Converse", name: "Comme des Garçons Low Black", price: 100, photo: "comme-des-garcons-low-black.jpg", colours: "Black, White, Red", boxed: true },
  { brand: "Converse", name: "Converse Chuck", price: 170, photo: "converse-chuck.jpg", colours: "Black, Maroon, White" },
  { brand: "Converse", name: "Converse Chuck Double Sole", price: 130, photo: "converse-chuck-double-sole.jpg", colours: "Maroon, Green" }, // Maroon, Olive
  { brand: "Converse", name: "Converse Run Star Motion", price: 200, photo: "converse-run-star-motion.jpg", colours: "Black, White, Brown" },
  { brand: "Converse", name: "Converse Tod", price: 160, photo: "converse-tod.jpg", colours: "Green, Cream, White" },

  // --- New Balance ---
  { brand: "New Balance", name: "New Balance 1000", price: 120, photo: "new-balance-1000.jpg", colours: "Black, Green, Blue, White" }, // All Black, Mallard Green, Tiffany Blue
  { brand: "New Balance", name: "New Balance 1906R", price: 190, photo: "new-balance-1906r.jpg", colours: "Grey" }, // Castlerock, Moonsign, The Whitaker
  { brand: "New Balance", name: "New Balance 2000", price: 150, photo: "new-balance-2000.jpg", colours: "Black, Grey, Silver, Blue" }, // Black, Grey, Silver & Blue, Sky Blue
  { brand: "New Balance", name: "New Balance 480", price: 110, photo: "new-balance-480.jpg", colours: "Grey, White, Blue, Red" }, // Grey, White, Navy & Red
  { brand: "New Balance", name: "New Balance 740", price: 180, photo: "new-balance-740.jpg", colours: "Silver, Pink, Blue" }, // Silver & Pink, Ocean Blue
  { brand: "New Balance", name: "New Balance 9060", price: 140, photo: "new-balance-9060.jpg", colours: "Black, Grey, Pink" }, // All Black, Black Phantom, Black & Grey, Grey, Pink
  { brand: "New Balance", name: "New Balance 1300RC", price: 100, photo: "new-balance-1300rc.jpg", colours: "Black, Grey" },
  { brand: "New Balance", name: "New Balance 530", price: 170, photo: "new-balance-530.jpg", colours: "White, Black" },
  { brand: "New Balance", name: "New Balance 1906R Black and Grey", price: 130, photo: "new-balance-1906r-black-and-grey.jpg", colours: "Black, Grey" },
  { brand: "New Balance", name: "New Balance 480 White and Green", price: 200, photo: "new-balance-480-white-and-green.jpg", colours: "White, Green", boxed: true },
  { brand: "New Balance", name: "New Balance 480 Black and White", price: 160, photo: "new-balance-480-black-and-white.jpg", colours: "Black, White", boxed: true },
  { brand: "New Balance", name: "New Balance 9060 Mint & Pink", price: 120, photo: "new-balance-9060-mint-and-pink.jpg", colours: "Grey, Green, Pink" },

  // --- Asics ---
  { brand: "Asics", name: "Asics Gel Kayano 14 Pink", price: 190, photo: "asics-gel-kayano-14-pink.jpg", colours: "White, Pink, Black" },
  { brand: "Asics", name: "Asics Gel-1130 White & Yellow", price: 150, photo: "asics-gel-1130-white-and-yellow.jpg", colours: "White, Yellow, Silver" },
  { brand: "Asics", name: "Asics Gel-1130 White & Teal", price: 110, photo: "asics-gel-1130-white-and-teal.jpg", colours: "White, Teal, Silver" },
  { brand: "Asics", name: "Asics Gel-1130 White & Blue", price: 180, photo: "asics-gel-1130-white-and-blue.jpg", colours: "White, Blue, Silver" },
  { brand: "Asics", name: "Asics Gel-1130 White & Silver", price: 140, photo: "asics-gel-1130-white-and-silver.jpg", colours: "White, Silver" },
  { brand: "Asics", name: "Asics Gel-1130 Black", price: 100, photo: "asics-gel-1130-black.jpg", colours: "Black" },

  // --- Vans ---
  { brand: "Vans", name: "Vans Maroon with Pins", price: 170, photo: "vans-maroon-with-pins.jpg", colours: "Maroon, Black", boxed: true },
  { brand: "Vans", name: "Vans Blue Pearl", price: 130, photo: "vans-blue-pearl.jpg", colours: "Blue, Black, White", boxed: true },
  { brand: "Vans", name: "Vans Black Pearl", price: 200, photo: "vans-black-pearl.jpg", colours: "Black, White", boxed: true },
  { brand: "Vans", name: "Vans Old Skool", price: 160, photo: "vans-old-skool.jpg", colours: "Black, White" },
  { brand: "Vans", name: "Vans Old Skool Brainworks", price: 120, photo: "vans-old-skool-brainworks.jpg", colours: "Black, White" },
  { brand: "Vans", name: "Vans Old Skool Miami Beach", price: 190, photo: "vans-old-skool-miami-beach.jpg", colours: "Black, White, Cream" },
  { brand: "Vans", name: "Vans Old Skool OG Vault", price: 150, photo: "vans-old-skool-og-vault.jpg", colours: "Black, White" },
  { brand: "Vans", name: "Vans Old Skool Vernice SNS", price: 110, photo: "vans-old-skool-vernice-sns.jpg", colours: "Black, White, Cream" },
  { brand: "Vans", name: "Vans Skate Estazzo", price: 180, photo: "vans-skate-estazzo.jpg", colours: "Black, Grey, White" },
  { brand: "Vans", name: "Vans Old Skool Checkered Sole", price: 140, photo: "vans-old-skool-checkered-sole.jpg", colours: "Black, White" },
  { brand: "Vans", name: "Vans New School", price: 100, photo: "vans-new-school.jpg", colours: "Black, White" },

  // --- Puma ---
  { brand: "Puma", name: "Puma Speedcat OG Red", price: 170, photo: "puma-speedcat-og-red.jpg", colours: "Red, White", boxed: true },
  { brand: "Puma", name: "Puma Suede Extra Large", price: 130, photo: "puma-suede-extra-large.jpg", colours: "Black, White" },

  // --- Reebok ---
  { brand: "Reebok", name: "Reebok Classic Leopard Zig Dynamica", price: 200, photo: "reebok-classic-leopard-zig-dynamica.jpg", colours: "White, Pink, Black" },
  { brand: "Reebok", name: "Reebok Zig Kinetica 3", price: 160, photo: "reebok-zig-kinetica-3.jpg", colours: "Grey, Black" },

  // --- Louis Vuitton ---
  { brand: "Louis Vuitton", name: "LV Trainer White and Black", price: 120, photo: "lv-trainer-white-and-black.jpg", colours: "White, Black", boxed: true },
  { brand: "Louis Vuitton", name: "LV Trainer All Black", price: 190, photo: "lv-trainer-all-black.jpg", colours: "Black", boxed: true },
  { brand: "Louis Vuitton", name: "LV Trainer Navy Denim", price: 150, photo: "lv-trainer-navy-denim.jpg", colours: "Blue", boxed: true },
  { brand: "Louis Vuitton", name: "LV Trainer Light Blue Denim", price: 110, photo: "lv-trainer-light-blue-denim.jpg", colours: "Blue, White", boxed: true },
  { brand: "Louis Vuitton", name: "Louis Vuitton Skate", price: 180, photo: "louis-vuitton-skate.jpg", colours: "Black, White" }, // Black & White, All Black
  { brand: "Louis Vuitton", name: "Louis Vuitton Air Force", price: 140, photo: "louis-vuitton-air-force.jpg", colours: "Cream, Brown" },
  { brand: "Louis Vuitton", name: "Louis Vuitton", price: 100, photo: "louis-vuitton.jpg", colours: "Brown, Cream, Yellow" },

  // --- Prada, Dior & More ---
  { brand: "Prada, Dior & More", name: "Prada America's Cup Cream White", price: 170, photo: "prada-americas-cup-cream-white.jpg", colours: "Cream, White", boxed: true },
  { brand: "Prada, Dior & More", name: "Prada America's Cup Navy and Silver", price: 130, photo: "prada-americas-cup-navy-and-silver.jpg", colours: "Blue, Silver, White", boxed: true },
  { brand: "Prada, Dior & More", name: "Prada America's Cup Red", price: 200, photo: "prada-americas-cup-red.jpg", colours: "Red, White, Silver", boxed: true },
  { brand: "Prada, Dior & More", name: "Prada America's Cup Black", price: 160, photo: "prada-americas-cup-black.jpg", colours: "Black" },
  { brand: "Prada, Dior & More", name: "Dior", price: 120, photo: "dior.jpg", colours: "Black, White" },
  { brand: "Prada, Dior & More", name: "Dior Homme Thunder", price: 190, photo: "dior-homme-thunder.jpg", colours: "Black, White" },
  { brand: "Prada, Dior & More", name: "Garavani Valentino Suede Shoe", price: 150, photo: "garavani-valentino-suede-shoe.jpg", colours: "Brown" },
  { brand: "Prada, Dior & More", name: "Chanel Silver", price: 110, photo: "chanel-silver.jpg", colours: "Silver, White, Black" },
  { brand: "Prada, Dior & More", name: "Lanvin Curbs XL", price: 180, photo: "lanvin-curbs-xl.jpg", colours: "White, Blue, Black" },

  // --- Balenciaga ---
  { brand: "Balenciaga", name: "Balenciaga Track Black White Script", price: 140, photo: "balenciaga-track-black-white-script.jpg", colours: "Black, White", boxed: true },
  { brand: "Balenciaga", name: "Balenciaga Track Grey", price: 100, photo: "balenciaga-track-grey.jpg", colours: "Grey, Black", boxed: true },
  { brand: "Balenciaga", name: "Balenciaga Track Blue and Pink", price: 170, photo: "balenciaga-track-blue-and-pink.jpg", colours: "Blue, Pink, Black", boxed: true },
  { brand: "Balenciaga", name: "Balenciaga Runner Yellow", price: 130, photo: "balenciaga-runner-yellow.jpg", colours: "Yellow, Silver, Black", boxed: true },
  { brand: "Balenciaga", name: "Balenciaga Runner Blue, Red and Silver", price: 200, photo: "balenciaga-runner-blue-red-and-silver.jpg", colours: "Blue, Red, Silver", boxed: true },
  { brand: "Balenciaga", name: "Balenciaga Runner Black Red Graffiti", price: 160, photo: "balenciaga-runner-black-red-graffiti.jpg", colours: "Black, Red", boxed: true },
  { brand: "Balenciaga", name: "Balenciaga Runner Black and White", price: 120, photo: "balenciaga-runner-black-and-white.jpg", colours: "Black, White", boxed: true },
  { brand: "Balenciaga", name: "Balenciaga Runner White and Red", price: 190, photo: "balenciaga-runner-white-and-red.jpg", colours: "White, Red", boxed: true },

  // --- Rick Owens & More ---
  { brand: "Rick Owens & More", name: "Rick Owens High Black Big Lace", price: 150, photo: "rick-owens-high-black-big-lace.jpg", colours: "Black, Cream", boxed: true },
  { brand: "Rick Owens & More", name: "Rick Owens Geobasket Black and White", price: 110, photo: "rick-owens-geobasket-black-and-white.jpg", colours: "Black, Cream", boxed: true },
  { brand: "Rick Owens & More", name: "Rick Owens Geobasket Pink", price: 180, photo: "rick-owens-geobasket-pink.jpg", colours: "Pink, White", boxed: true },
  { brand: "Rick Owens & More", name: "Maison Margiela Future High White", price: 140, photo: "maison-margiela-future-high-white.jpg", colours: "White", boxed: true },
  { brand: "Rick Owens & More", name: "Rick Owens", price: 100, photo: "rick-owens.jpg", colours: "Black, Cream" },
  { brand: "Rick Owens & More", name: "Rick Owens Big Lace", price: 170, photo: "rick-owens-big-lace.jpg", colours: "Black, Cream" },
  { brand: "Rick Owens & More", name: "Rick Owens Low All Black Big Lace", price: 130, photo: "rick-owens-low-all-black-big-lace.jpg", colours: "Black" },
  { brand: "Rick Owens & More", name: "Alexander McQueen Black & Gold", price: 200, photo: "alexander-mcqueen-black-and-gold.jpg", colours: "Black, Gold" }, // Two grades available: GHC 350 / 750
  { brand: "Rick Owens & More", name: "Alexander McQueen Black & Gold (Top Grade)", price: 160, photo: "alexander-mcqueen-black-and-gold.jpg", colours: "Black, Gold" }, // Second grade option from flyer

  // --- Numeris ---
  { brand: "Numeris", name: "Numeris Lunar Trainer", price: 120, photo: "numeris-lunar-trainer.jpg", colours: "Blue, Black, White, Cream" }, // Black Panther, Black, Black & White, Denim
  { brand: "Numeris", name: "Numeris Grey", price: 190, photo: "numeris-grey.jpg", colours: "Grey, White" },
  { brand: "Numeris", name: "Numeris Light Blue", price: 150, photo: "numeris-light-blue.jpg", colours: "Blue, White" },
  { brand: "Numeris", name: "Numeris Black and White", price: 110, photo: "numeris-black-and-white.jpg", colours: "Black, White" },
  { brand: "Numeris", name: "Numeris Pink", price: 180, photo: "numeris-pink.jpg", colours: "Pink, White" },
  { brand: "Numeris", name: "Numeris Navy and Silver", price: 140, photo: "numeris-navy-and-silver.jpg", colours: "Blue, Silver, White" },

  // --- Timberland ---
  { brand: "Timberland", name: "Timberland Wheat and Black", price: 100, photo: "timberland-wheat-and-black.jpg", colours: "Tan, Black", boxed: true },
  { brand: "Timberland", name: "LV Timberland Bat", price: 170, photo: "lv-timberland-bat.jpg", colours: "Black" },
  { brand: "Timberland", name: "Timberland Premium Wheat", price: 130, photo: "timberland-premium-wheat.jpg", colours: "Tan, Brown" }, // Wheat, Big Lace
  { brand: "Timberland", name: "Timberland Premium Boot", price: 200, photo: "timberland-premium-boot.jpg", colours: "Black, Brown" }, // Black, Coffee
  { brand: "Timberland", name: "LV Timberland Wheat", price: 160, photo: "lv-timberland-wheat.jpg", colours: "Tan, Brown" },
  { brand: "Timberland", name: "Supreme Timberland Wheat", price: 120, photo: "supreme-timberland-wheat.jpg", colours: "Tan, Black" },
  { brand: "Timberland", name: "Timberland Premium Blue", price: 190, photo: "timberland-premium-blue.jpg", colours: "Blue, White" },
  { brand: "Timberland", name: "Timberland Desert Suede", price: 150, photo: "timberland-desert-suede.jpg", colours: "Black" },
  { brand: "Timberland", name: "Timberland Mountain Stride", price: 110, photo: "timberland-mountain-stride.jpg", colours: "Black, Grey" },
  { brand: "Timberland", name: "Timberland Wheat and Green", price: 180, photo: "timberland-wheat-and-green.jpg", colours: "Tan, Green", boxed: true },
  { brand: "Timberland", name: "Timberland Wheat Cartoon Faces", price: 140, photo: "timberland-wheat-cartoon-faces.jpg", colours: "Tan, Yellow", boxed: true },
  { brand: "Timberland", name: "Timberland Bape Wheat Camo Lace", price: 100, photo: "timberland-bape-wheat-camo-lace.jpg", colours: "Tan, Green", boxed: true },
  { brand: "Timberland", name: "Timberland LV Monogram Wheat", price: 170, photo: "timberland-lv-monogram-wheat.jpg", colours: "Tan, Brown", boxed: true },

  // --- Shoes ---
  { brand: "Shoes", name: "Prada Milano Loafer", price: 130, photo: "prada-milano-loafer.jpg", colours: "Black" },
  { brand: "Shoes", name: "Hugo Boss Polishable Shoe", price: 200, photo: "hugo-boss-polishable-shoe.jpg", colours: "Black, Brown" }, // Black, Coffee
  { brand: "Shoes", name: "John Foster Brogue", price: 160, photo: "john-foster-brogue.jpg", colours: "Black, Brown" }, // Black, Brown, Coffee
  { brand: "Shoes", name: "John Foster Suede", price: 120, photo: "john-foster-suede.jpg", colours: "Black, Brown" }, // Black, Coffee
  { brand: "Shoes", name: "Salvatore Suede", price: 190, photo: "salvatore-suede.jpg", colours: "Black, Brown, Tan" }, // Black, Coffee, Tan
  { brand: "Shoes", name: "Summer Charms Suede", price: 150, photo: "summer-charms-suede.jpg", colours: "Black, Brown, Tan" }, // Black, Brown, Coffee
  { brand: "Shoes", name: "Timberland Suede Shoe", price: 110, photo: "timberland-suede-shoe.jpg", colours: "Black, Brown" }, // Black, Brown, Coffee
  { brand: "Shoes", name: "Zara Polishable Shoe", price: 180, photo: "zara-polishable-shoe.jpg", colours: "Black, Brown" }, // Black, Coffee
  { brand: "Shoes", name: "Doctor Martens 8053 Quad Oxford", price: 140, photo: "doctor-martens-8053-quad-oxford.jpg", colours: "Black" },
  { brand: "Shoes", name: "Doctor Martens Derby Shoe", price: 100, photo: "doctor-martens-derby-shoe.jpg", colours: "Black, Brown" },
  { brand: "Shoes", name: "John Foster Double Monk", price: 170, photo: "john-foster-double-monk.jpg", colours: "Black" },
  { brand: "Shoes", name: "John Foster Shoe Coffee", price: 130, photo: "john-foster-shoe-coffee.jpg", colours: "Brown" },
  { brand: "Shoes", name: "Timberland Shoe", price: 200, photo: "timberland-shoe.jpg", colours: "Brown" },
  { brand: "Shoes", name: "Wallabees Leather Polishable Shoe", price: 160, photo: "wallabees-leather-polishable-shoe.jpg", colours: "Black" },
  { brand: "Shoes", name: "Doctor Martens 1460 Penton Loafer", price: 120, photo: "doctor-martens-1460-penton-loafer.jpg", colours: "Green, Black" },
  { brand: "Shoes", name: "Hugo Boss Loafer", price: 190, photo: "hugo-boss-loafer.jpg", colours: "Brown, White" },
  { brand: "Shoes", name: "Timberland Suede Loafer", price: 150, photo: "timberland-suede-loafer.jpg", colours: "Black" },

  // --- Sandals ---
  { brand: "Sandals", name: "Prada Milano Slippers", price: 110, photo: "prada-milano-slippers.jpg", colours: "Black" },
  { brand: "Sandals", name: "Men's Classic Timberland Wear", price: 180, photo: "mens-classic-timberland-wear.jpg", colours: "Black" },
  { brand: "Sandals", name: "Adidas Adimule", price: 140, photo: "adidas-adimule.jpg", colours: "Black, Cream" },
  { brand: "Sandals", name: "Christian Louboutin Cross Sandals", price: 100, photo: "christian-louboutin-cross-sandals.jpg", colours: "Black" },
  { brand: "Sandals", name: "Kenzo Paris Sandals", price: 170, photo: "kenzo-paris-sandals.jpg", colours: "Black" },
  { brand: "Sandals", name: "Pedro Cross Sandals", price: 130, photo: "pedro-cross-sandals.jpg", colours: "Black" },
  { brand: "Sandals", name: "Timberland Double Strap Slippers", price: 200, photo: "timberland-double-strap-slippers.jpg", colours: "Black" },
  { brand: "Sandals", name: "Timberland Slippers", price: 160, photo: "timberland-slippers.jpg", colours: "Black" },
  { brand: "Sandals", name: "Valentino Garavani Cross Sandals", price: 120, photo: "valentino-garavani-cross-sandals.jpg", colours: "Black" },
  { brand: "Sandals", name: "Valentino Garavani Slippers", price: 190, photo: "valentino-garavani-slippers.jpg", colours: "Black" },
];
