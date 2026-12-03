import { Link } from "react-router-dom";
import { buttonVariants } from "./ui/button";
import { Reveal } from "./Reveal";
import { OpenShopButton } from "./ShopPage";
import { diamondPacks } from "@/content/shop";

// The home page's Geofast Shop block: the packs at a glance, the shop button, and
// the way to the /shop page that explains the Player Code.
const shown = [diamondPacks[1], diamondPacks[3], diamondPacks[5]];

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
          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink-surface px-4 py-2 text-sm font-semibold text-cream">
            <span className="rounded-full bg-brand px-2 py-0.5 text-xs font-extrabold text-ink">+%</span>
            Event bonuses apply here too
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <OpenShopButton />
            <Link
              to="/shop"
              className={`${buttonVariants({ size: "lg", variant: "outline" })} text-base text-foreground`}
            >
              How it works
            </Link>
          </div>
        </Reveal>
        <div className="flex items-end justify-center gap-2 sm:gap-4">
          {shown.map(({ name, amount, image }) => (
            <div key={name} className="flex flex-col items-center text-center">
              <img src={image} alt="" loading="lazy" width={160} height={160} className="h-24 w-24 object-contain sm:h-36 sm:w-36" />
              <p className="mt-1 text-sm font-semibold">{amount.toLocaleString("en-US")}</p>
              <p className="text-xs text-ink-muted">diamonds</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
