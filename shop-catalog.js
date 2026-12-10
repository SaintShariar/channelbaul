// Every item Pay can charge, with its price in cents. The shop page, the checkout
// Worker, and checkout/server.js all read this one file, so they cannot drift apart.
// Flower, prerolls, and hash rosin are not listed, so checkout rejects them.
(function (root) {
  const SIZES = Object.freeze(["S", "M", "L", "XL", "XXL", "XXXL"]);
  const items = {
    hats: { name: "Channel Baul Hats", cents: 5000 },
    trucker: { name: "Channel Baul Trucker hat", cents: 5000 },
    hoodies: { name: "Channel Baul Hoodies", cents: 20000, sized: true },
    shirts: { name: "Channel Baul Shirts", cents: 10000, sized: true },
    sweatpants: { name: "Channel Baul Sweatpants", cents: 9999, sized: true },
    jeans: { name: "Channel Baul Jeans", cents: 39999, sized: true },
    belt: { name: "Channel Baul Zodiac belt", cents: 39999 },
    tshirts: { name: "Channel Baul T-shirts", cents: 2999, sized: true },
    "tshirt-cannabis": { name: "Channel Baul Cannabis plant t-shirt", cents: 4999, sized: true },
    punjabi: { name: "Channel Baul Punjabi", cents: 49999, sized: true },
    jamdani: { name: "Channel Baul Dhakai Jamdani", cents: 99999 },
    rajshahi: { name: "Channel Baul Rajshahi Silk", cents: 99999 },
    mirpur: { name: "Channel Baul Mirpur Benarasi Katan", cents: 99999 },
    tangail: { name: "Channel Baul Tangail Tant", cents: 99999 },
    "khufyah-traditional": { name: "Channel Baul Khufyah, traditional colors", cents: 9999 },
    "khufyah-channel": { name: "Channel Baul Khufyah, Channel Baul colors", cents: 9999 },
    "khufyah-palestinian": { name: "Channel Baul Khufyah, Palestinian colors", cents: 9999 },
    papers: { name: "Channel Baul Hemp paper", cents: 499 },
    grinders: { name: "Channel Baul Grinders", cents: 1499 },
    sunglasses: { name: "Channel Baul Sunglasses", cents: 69999 },
    stickers: { name: "Channel Baul Stickers", cents: 499 },
    lighter: { name: "Channel Baul Lighter", cents: 999 },
    journals: { name: "Channel Baul Journals", cents: 499 },
    "cushion-cover": { name: "Channel Baul Cushion cover", cents: 9999 },
    "nakshi-kantha": { name: "Channel Baul Nakshi kantha throw", cents: 49999 },
    "table-runner": { name: "Channel Baul Table runner", cents: 29999 },
    "wall-hanging": { name: "Channel Baul Wall hanging", cents: 39999 },
    "clay-vase": { name: "Channel Baul Clay vase", cents: 79999 },
    "ceramic-plate": { name: "Channel Baul Ceramic plate", cents: 39999 },
    basket: { name: "Channel Baul Basket", cents: 19999 },
    "candle-holder": { name: "Channel Baul Candle holder", cents: 9999 },
    rickshaw: { name: "Channel Baul Iron rickshaw", cents: 59999 },
    "cotton-shawl": { name: "Channel Baul Cotton shawl", cents: 39999 },
    "jamdani-shawl": { name: "Channel Baul Jamdani shawl", cents: 39999 },
    "silk-shawl": { name: "Channel Baul Silk shawl", cents: 39999 },
    "wool-shawl": { name: "Channel Baul Wool shawl", cents: 39999 },
    "ektara-night": { name: "Channel Baul Night ektara", cents: 199999 },
    "ektara-brass": { name: "Channel Baul Brass peg ektara", cents: 199999 },
    "ektara-baul": { name: "Channel Baul Baul ektara", cents: 199999 },
  };
  Object.values(items).forEach((item) => Object.freeze(item));
  root.SHOP_CATALOG = Object.freeze(items);
  root.SHOP_SIZES = SIZES;
})(typeof globalThis !== "undefined" ? globalThis : window);
