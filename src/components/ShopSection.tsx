import { Link } from "react-router-dom";
import { buttonVariants } from "./ui/button";
import { Reveal } from "./Reveal";
import { OpenShopButton } from "./ShopPage";
import { REFERRAL_DIAMONDS, diamondPacks } from "@/content/shop";

// The home page's Geofast Shop block: the packs at a glance, the shop button, and
// the way to the /shop page that explains the Player Code.
// The Chest of Diamonds alone, as on the Discord shop's banner (Val, 2026-12-04).
const chest = diamondPacks[3];

export const ShopSection = () => (
  <section id="shop" className="bg-ink text-cream">
    <div className="container py-24 sm:py-28">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
        <Reveal>
          <h2 className="text-4xl font-bold md:text-5xl">
            Geofast <span className="text-brand">Shop</span>
          </h2>
          <p className="pt-4 text-xl text-ink-muted">Pay your way for diamonds and the Battle Pass.</p>
          {/* The server pays a live event's diamond bonus on web packs as on store packs. */}
          <div className="mt-5 flex flex-col items-start gap-3">
            <p className="inline-flex items-center gap-2 rounded-full bg-ink-surface px-4 py-2 text-sm font-semibold text-cream">
              <span className="rounded-full bg-brand px-2 py-0.5 text-xs font-extrabold text-ink">+%</span>
              Event bonuses apply here too
            </p>
            <Link
              to="/shop#invite"
              className="inline-flex items-center gap-2 rounded-full bg-ink-surface px-4 py-2 text-sm font-semibold text-cream transition-colors hover:bg-ink-surface/70"
            >
              <span className="rounded-full bg-brand px-2 py-0.5 text-xs font-extrabold text-ink">+{REFERRAL_DIAMONDS}</span>
              Bring a friend: you both get {REFERRAL_DIAMONDS} diamonds
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <OpenShopButton />
            <Link
              to="/shop"
              className={`${buttonVariants({ size: "lg", variant: "outline" })} text-base text-foreground`}
            >
              Learn more
            </Link>
          </div>
        </Reveal>
        <div className="flex justify-center">
          <img
            src={chest.image}
            alt={chest.name}
            loading="lazy"
            width={288}
            height={288}
            className="h-48 w-48 object-contain drop-shadow-[0_0_40px_rgba(76,252,151,0.25)] sm:h-72 sm:w-72"
          />
        </div>
      </div>
    </div>
  </section>
);
