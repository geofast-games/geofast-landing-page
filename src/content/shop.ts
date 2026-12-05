// The Geofast Shop: the official place to buy diamonds and the 30-day
// Battle Pass outside the app stores. Xsolla runs it and sells as merchant of
// record (Terms of Service section 12). Every link to the shop on this site
// comes from SHOP_URL.
//
// The address: shop.geofastgames.com, the shop's own domain. It serves the
// shop once the shop is published and the domain switched on in Xsolla (launch
// day); this branch is merged only after that.
export const SHOP_URL = "https://shop.geofastgames.com";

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

// The Geofast Shop's referral programme (Xsolla's): a friend's first purchase in
// the shop gives the friend and the player who invited them this many diamonds
// each (the server's ReferralDiamonds).
export const REFERRAL_DIAMONDS = 30;

export const passPerks = [
  "Premium season rewards",
  "Medal Boost and Coin Boost",
  "Sandbox mode",
  "The skin of the season",
];
