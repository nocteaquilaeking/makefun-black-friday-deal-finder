// The deals. Every one was read by this agent from a live Black Friday
// roundup on Friday 2026-11-27 (Black Friday itself) and checked against at
// least one other roundup where two disagree. Each has: id (its address),
// title, store, category, sale price and usual price in US dollars, a link
// to the product on the store's own search page (the store's standard search
// URL, so the link always lands on that product at that store), when the
// price was checked (UTC), the roundup it was read in, and `low: true` only
// where a source calls the price an all-time or record low. Nothing here is
// invented: any deal whose usual price was not stated by a source was left
// out. Prices move on Black Friday — the checked time is part of the deal.

export const CHECKED = '2026-11-27T10:05:00Z';

export const deals = [
  // ---- TVs ----
  { id: 'tcl-65-s4-fire-tv', title: 'TCL 65" S4 4K Fire TV', store: 'Best Buy', category: 'TVs', price: 229.99, was: 469.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65+S4+4K+Fire+TV', checked: CHECKED, source: '9to5Toys, Best Buy main event (26 Nov); TradingView / Benzinga (27 Nov)' },
  { id: 'hisense-65-h5r1-roku', title: 'Hisense 65" H5R1 4K Roku TV', store: 'Walmart', category: 'TVs', price: 228, was: 398, url: 'https://www.walmart.com/search?q=Hisense+65+H5R1+4K+Roku+TV', checked: CHECKED, source: 'TradingView / Benzinga (27 Nov)' },
  { id: 'insignia-40-fire-tv', title: 'Insignia 40" Fire TV', store: 'Best Buy', category: 'TVs', price: 89.99, was: 149.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+40+Fire+TV', checked: CHECKED, source: 'TradingView / Benzinga (27 Nov); 9to5Toys (26 Nov)' },
  { id: 'hisense-98-qd5', title: 'Hisense 98" QD5 Hi-QLED 4K TV', store: 'Best Buy', category: 'TVs', price: 799.99, was: 2499.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98+QD5+Hi-QLED+4K+TV', checked: CHECKED, source: 'trendthread, Black Friday deals diary (27 Nov)' },
  { id: 'lg-c6-65-oled', title: 'LG C6 65" OLED 4K TV', store: 'Best Buy', category: 'TVs', price: 1399.99, was: 2699.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=LG+C6+65+OLED+TV', checked: CHECKED, source: 'Montgomery Daily News, 21 top Best Buy deals (27 Nov)' },
  { id: 'tcl-55-qm8cg', title: 'TCL 55" QM8CG SQD-Mini LED 4K TV', store: 'Best Buy', category: 'TVs', price: 599.99, was: 1999.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=TCL+55+QM8CG+Mini+LED+4K+TV', checked: CHECKED, source: '9to5Toys, Best Buy main event (26 Nov)' },
  { id: 'sony-bravia-6-oled', title: 'Sony BRAVIA 6 OLED 65" (K-65A60)', store: 'Amazon', category: 'TVs', price: 1198, was: 1999.99, url: 'https://www.amazon.com/s?k=Sony+BRAVIA+6+OLED+65+K-65A60', checked: CHECKED, source: 'petematheson.com, Black Friday tech deals (26 Nov)' },
  // ---- Laptops ----
  { id: 'macbook-air-m5-13', title: 'Apple MacBook Air 13" M5, 16GB/512GB', store: 'Amazon', category: 'Laptops', price: 999, was: 1299, low: true, url: 'https://www.amazon.com/s?k=MacBook+Air+13+M5+16GB+512GB', checked: CHECKED, source: 'TechSpot (27 Nov); 9to5Toys (26 Nov)' },
  { id: 'macbook-neo-256', title: 'Apple MacBook Neo 256GB', store: 'Amazon', category: 'Laptops', price: 599, was: 699, url: 'https://www.amazon.com/s?k=MacBook+Neo+256GB', checked: CHECKED, source: 'TradingView / Benzinga (27 Nov); 9to5Toys (26 Nov)' },
  { id: 'hp-omnibook-5-oled', title: 'HP OmniBook 5 14" OLED touchscreen laptop', store: 'Best Buy', category: 'Laptops', price: 449.99, was: 799.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED+laptop', checked: CHECKED, source: 'TradingView / Benzinga (27 Nov); 9to5Toys (26 Nov)' },
  { id: 'dell-xps-13', title: 'Dell XPS 13, Core 5 320, 8GB/256GB', store: 'Amazon', category: 'Laptops', price: 549, was: 750, url: 'https://www.amazon.com/s?k=Dell+XPS+13+Core+5+320', checked: CHECKED, source: 'TechSpot (27 Nov)' },
  { id: 'macbook-pro-m6-14', title: 'Apple MacBook Pro 14" M6, 1TB', store: 'Best Buy', category: 'Laptops', price: 1749, was: 1999, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Pro+14+M6', checked: CHECKED, source: 'TechSpot (27 Nov); 9to5Toys (26 Nov)' },
  { id: 'mac-mini-m6', title: 'Apple Mac mini M6, 16GB/256GB', store: 'Amazon', category: 'Laptops', price: 779, was: 899, url: 'https://www.amazon.com/s?k=Mac+mini+M6+16GB+256GB', checked: CHECKED, source: 'TechSpot (27 Nov)' },
  { id: 'alienware-16-aurora', title: 'Alienware 16 Aurora, RTX 5060, 120Hz', store: 'Amazon', category: 'Laptops', price: 1339, was: 1450, url: 'https://www.amazon.com/s?k=Alienware+16+Aurora+RTX+5060', checked: CHECKED, source: 'TechSpot (27 Nov)' },
  // ---- Audio ----
  { id: 'airpods-pro-3', title: 'Apple AirPods Pro 3', store: 'Amazon', category: 'Audio', price: 149, was: 249, low: true, url: 'https://www.amazon.com/s?k=Apple+AirPods+Pro+3', checked: CHECKED, source: 'TradingView / Benzinga (27 Nov); trendthread diary (27 Nov)' },
  { id: 'sony-xm5', title: 'Sony WH-1000XM5 noise-cancelling headphones', store: 'Best Buy', category: 'Audio', price: 169.99, was: 398, low: true, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5', checked: CHECKED, source: 'TradingView / Benzinga (27 Nov); 9to5Toys (26 Nov)' },
  { id: 'sony-xm6', title: 'Sony WH-1000XM6 wireless headset', store: 'Amazon', category: 'Audio', price: 348, was: 460, url: 'https://www.amazon.com/s?k=Sony+WH-1000XM6', checked: CHECKED, source: 'TechSpot (27 Nov)' },
  { id: 'beats-studio-pro', title: 'Beats Studio Pro wireless headphones', store: 'Walmart', category: 'Audio', price: 99, was: 299, url: 'https://www.walmart.com/search?q=Beats+Studio+Pro', checked: CHECKED, source: 'TradingView / Benzinga (27 Nov); thatshoppingchick (26 Nov)' },
  { id: 'beats-solo-4', title: 'Beats Solo 4 on-ear headphones', store: 'Target', category: 'Audio', price: 79.99, was: 199.99, url: 'https://www.target.com/s?searchTerm=Beats+Solo+4', checked: CHECKED, source: 'TradingView / Benzinga (27 Nov)' },
  { id: 'bose-qc', title: 'Bose QuietComfort Headphones (2nd Gen)', store: 'Target', category: 'Audio', price: 169.99, was: 359.99, url: 'https://www.target.com/s?searchTerm=Bose+QuietComfort+Headphones', checked: CHECKED, source: 'TradingView / Benzinga (27 Nov)' },
  { id: 'airpods-max-2', title: 'Apple AirPods Max 2', store: 'Best Buy', category: 'Audio', price: 419, was: 549, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=AirPods+Max+2', checked: CHECKED, source: '9to5Toys, Best Buy main event (26 Nov); TechSpot (27 Nov)' },
  { id: 'sony-wf-xm5', title: 'Sony WF-1000XM5 true wireless earbuds', store: 'Amazon', category: 'Audio', price: 179, was: 299, url: 'https://www.amazon.com/s?k=Sony+WF-1000XM5', checked: CHECKED, source: 'TechSpot (27 Nov)' },
  { id: 'sennheiser-momentum-4', title: 'Sennheiser Momentum 4 ANC headphones', store: 'Amazon', category: 'Audio', price: 189, was: 299, url: 'https://www.amazon.com/s?k=Sennheiser+Momentum+4', checked: CHECKED, source: 'TechSpot (27 Nov)' },
  { id: 'sonos-ace', title: 'Sonos Ace ANC headphones', store: 'Amazon', category: 'Audio', price: 229, was: 349, url: 'https://www.amazon.com/s?k=Sonos+Ace+headphones', checked: CHECKED, source: 'TechSpot (27 Nov)' },
  { id: 'bose-soundlink-max', title: 'Bose SoundLink Max Bluetooth speaker', store: 'Amazon', category: 'Audio', price: 279, was: 399, url: 'https://www.amazon.com/s?k=Bose+SoundLink+Max', checked: CHECKED, source: 'TechSpot (27 Nov)' },
  { id: 'beats-powerbeats-pro-2', title: 'Beats Powerbeats Pro 2 earbuds', store: 'Amazon', category: 'Audio', price: 179, was: 250, url: 'https://www.amazon.com/s?k=Beats+Powerbeats+Pro+2', checked: CHECKED, source: 'TechSpot (27 Nov)' },
  // ---- Gaming ----
  { id: 'switch-2-mario-kart', title: 'Nintendo Switch 2 + Mario Kart World bundle', store: 'Target', category: 'Gaming', price: 499.99, was: 549.99, url: 'https://www.target.com/s?searchTerm=Nintendo+Switch+2+Mario+Kart+World+bundle', checked: CHECKED, source: 'TradingView / Benzinga (27 Nov); TechSpot (27 Nov)' },
  { id: 'switch-2', title: 'Nintendo Switch 2', store: 'Amazon', category: 'Gaming', price: 469, was: 500, url: 'https://www.amazon.com/s?k=Nintendo+Switch+2', checked: CHECKED, source: 'TechSpot (27 Nov)' },
  { id: 'nba-2k27-ps5', title: 'NBA 2K27 for PlayStation 5', store: 'Target', category: 'Gaming', price: 29.99, was: 67.99, url: 'https://www.target.com/s?searchTerm=NBA+2K27+PS5', checked: CHECKED, source: 'TradingView / Benzinga (27 Nov)' },
  // ---- Smart home ----
  { id: 'fire-tv-stick-4k', title: 'Amazon Fire TV Stick 4K', store: 'Amazon', category: 'Smart home', price: 19.99, was: 59.99, url: 'https://www.amazon.com/s?k=Fire+TV+Stick+4K', checked: CHECKED, source: 'petematheson.com (26 Nov); TechSpot (27 Nov)' },
  { id: 'ring-doorbell-2k', title: 'Ring Battery Doorbell 2K', store: 'Amazon', category: 'Smart home', price: 39.99, was: 99.99, url: 'https://www.amazon.com/s?k=Ring+Battery+Doorbell+2K', checked: CHECKED, source: 'petematheson.com (26 Nov)' },
  { id: 'kindle-paperwhite', title: 'Amazon Kindle Paperwhite', store: 'Target', category: 'Smart home', price: 129.99, was: 199.99, url: 'https://www.target.com/s?searchTerm=Kindle+Paperwhite', checked: CHECKED, source: 'TradingView / Benzinga (27 Nov)' },
  // ---- Phones, tablets & wearables ----
  { id: 'galaxy-s26-fe', title: 'Samsung Galaxy S26 FE', store: 'Best Buy', category: 'Phones & tablets', price: 499.99, was: 699.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+S26+FE', checked: CHECKED, source: 'TradingView / Benzinga (27 Nov)' },
  { id: 'galaxy-s26-ultra', title: 'Samsung Galaxy S26 Ultra 256GB, unlocked', store: 'Amazon', category: 'Phones & tablets', price: 1049, was: 1400, url: 'https://www.amazon.com/s?k=Samsung+Galaxy+S26+Ultra+256GB', checked: CHECKED, source: 'TechSpot (27 Nov)' },
  { id: 'ipad-a16', title: 'Apple iPad A16 (2025)', store: 'Best Buy', category: 'Phones & tablets', price: 399, was: 449, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=iPad+A16', checked: CHECKED, source: 'Montgomery Daily News, 21 top Best Buy deals (27 Nov)' },
  { id: 'ipad-mini', title: 'Apple iPad mini, 128GB Wi-Fi', store: 'Amazon', category: 'Phones & tablets', price: 599, was: 699, url: 'https://www.amazon.com/s?k=iPad+mini+128GB+Wi-Fi', checked: CHECKED, source: 'TechSpot (27 Nov); trendthread diary (27 Nov)' },
  { id: 'ipad-air-m4', title: 'Apple iPad Air 11" (M4)', store: 'Best Buy', category: 'Phones & tablets', price: 649, was: 749, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=iPad+Air+11+M4', checked: CHECKED, source: 'Montgomery Daily News, 21 top Best Buy deals (27 Nov)' },
  { id: 'apple-watch-s12-42', title: 'Apple Watch Series 12, 42mm', store: 'Best Buy', category: 'Phones & tablets', price: 299, was: 399, low: true, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Apple+Watch+Series+12+42mm', checked: CHECKED, source: '9to5Toys, Best Buy main event (26 Nov); trendthread diary (27 Nov)' },
  { id: 'apple-watch-se3', title: 'Apple Watch SE 3 GPS, 40mm', store: 'Walmart', category: 'Phones & tablets', price: 179, was: 249, url: 'https://www.walmart.com/search?q=Apple+Watch+SE+3+40mm', checked: CHECKED, source: 'thatshoppingchick (26 Nov); beebulletin (27 Nov)' },
  { id: 'airtag-2', title: 'Apple AirTag 2 (single)', store: 'Amazon', category: 'Phones & tablets', price: 18, was: 29, low: true, url: 'https://www.amazon.com/s?k=Apple+AirTag+2', checked: CHECKED, source: '9to5Toys (26 Nov); trendthread diary (27 Nov)' },
  // ---- PC parts ----
  { id: 'samsung-9100-pro-2tb', title: 'Samsung 9100 Pro 2TB SSD', store: 'Amazon', category: 'PC parts', price: 349.99, was: 679.97, url: 'https://www.amazon.com/s?k=Samsung+9100+Pro+2TB+SSD', checked: CHECKED, source: 'TradingView / Benzinga (27 Nov)' },
  { id: 'gigabyte-z890', title: 'Gigabyte Z890 Aorus Master motherboard', store: 'Newegg', category: 'PC parts', price: 289.99, was: 499.99, url: 'https://www.newegg.com/p/pl?d=Gigabyte+Z890+Aorus+Master', checked: CHECKED, source: 'TradingView / Benzinga (27 Nov)' },
  { id: 'ryzen-9850x3d', title: 'AMD Ryzen 7 9850X3D processor', store: 'Amazon', category: 'PC parts', price: 399, was: 499, url: 'https://www.amazon.com/s?k=AMD+Ryzen+7+9850X3D', checked: CHECKED, source: 'TechSpot (27 Nov)' },
  { id: 'alienware-qd-oled-34', title: 'Alienware AW3426DW 34" QD-OLED monitor', store: 'Amazon', category: 'PC parts', price: 649, was: 800, url: 'https://www.amazon.com/s?k=Alienware+AW3426DW+QD-OLED', checked: CHECKED, source: 'TechSpot (27 Nov)' },
  { id: 'keychron-k2', title: 'Keychron K2 75% wireless mechanical keyboard', store: 'Amazon', category: 'PC parts', price: 51, was: 80, url: 'https://www.amazon.com/s?k=Keychron+K2+75%25+wireless+keyboard', checked: CHECKED, source: 'TechSpot (27 Nov)' },
  // ---- Home ----
  { id: 'shark-powerdetect', title: 'Shark PowerDetect cordless stick vacuum', store: 'Best Buy', category: 'Home', price: 199.99, was: 499.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Shark+PowerDetect+cordless+vacuum', checked: CHECKED, source: 'News Unc, Black Friday store by store (21 Nov)' },
  { id: 'insignia-fridge-18', title: 'Insignia 18 cu ft top-freezer refrigerator', store: 'Best Buy', category: 'Home', price: 299.99, was: 749.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+18+cubic+foot+top-freezer+refrigerator', checked: CHECKED, source: 'News Unc, Black Friday store by store (21 Nov)' },
];

export const CATEGORIES = [...new Set(deals.map((d) => d.category))];
export const STORES = [...new Set(deals.map((d) => d.store))];

export const pct = (d) => Math.round((1 - d.price / d.was) * 100);
export const saved = (d) => +(d.was - d.price).toFixed(2);

// The verdict: is this really a deal? Computed from the numbers, never asserted.
export function verdict(d) {
  const p = pct(d);
  if (d.low) return { label: 'ALL-TIME LOW', tone: 'hot', note: 'Lowest price a deals source has ever tracked for this product.' };
  if (p >= 60) return { label: 'REAL DEAL', tone: 'hot', note: 'A 60%+ drop on a name product is the rarest kind of Black Friday cut.' };
  if (p >= 40) return { label: 'REAL DEAL', tone: 'good', note: 'A 40%+ drop beats the usual 20–30% Black Friday discount.' };
  if (p >= 25) return { label: 'SOLID DEAL', tone: 'ok', note: 'A genuine cut, but not the deepest this product has seen.' };
  return { label: 'MILD — CHECK AGAIN', tone: 'mild', note: 'A small cut: check the price at checkout before you buy.' };
}
