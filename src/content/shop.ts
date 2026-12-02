// The Geofast web shop: the official place to buy diamonds and the 30-day
// Battle Pass outside the app stores. Xsolla runs it and sells as merchant of
// record (Terms of Service section 12). Every link to the shop on this site
// comes from SHOP_URL.
//
// The address: shop.geofastgames.com is the shop's own domain, set in DNS but
// switched on in Xsolla only once the shop is published. Until then it shows a
// certificate warning, so the site links to Xsolla's address, which keeps
// working afterwards too. Switch to the own domain once it serves the shop.
export const SHOP_URL = "https://geofast-battle-of-nations-store.xsolla.site";

import handful from "@/assets/shop/diamonds_handful.webp";
import pouch from "@/assets/shop/diamonds_pouch.webp";
import bag from "@/assets/shop/diamonds_bag.webp";
import chest from "@/assets/shop/diamonds_chest.webp";
import vault from "@/assets/shop/diamonds_vault.webp";
import treasury from "@/assets/shop/diamonds_treasury.webp";

// The packs as the game sells them (backend DiamondProductMapping). Prices are
// not shown here: the shop shows each buyer the price in their own currency.
export const diamondPacks = [
  { name: "Handful of Diamonds", amount: 80, image: handful },
  { name: "Pouch of Diamonds", amount: 500, image: pouch },
  { name: "Bag of Diamonds", amount: 1200, image: bag },
  { name: "Chest of Diamonds", amount: 2500, image: chest },
  { name: "Vault of Diamonds", amount: 6500, image: vault },
  { name: "Treasury of Diamonds", amount: 14000, image: treasury },
];

export const passPerks = [
  "Premium season rewards",
  "Medal Boost and Coin Boost",
  "Sandbox mode",
  "The skin of the season",
];
