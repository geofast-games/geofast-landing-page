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
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-brand">Geofast Shop</p>
          <h2 className="text-3xl font-bold md:text-4xl">
            Get diamonds and the <span className="text-brand">Battle Pass</span> on the web
          </h2>
          <p className="pt-4 text-xl text-ink-muted">
            The official Geofast Shop: local payment methods, your own currency, and everything
            delivered straight to your game account with your Player Code.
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
