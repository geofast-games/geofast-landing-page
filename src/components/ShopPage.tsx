import { Link } from "react-router-dom";
import {
  ExternalLink,
  ShieldCheck,
  Wallet,
  Zap,
  UserRound,
  Copy,
  CreditCard,
  Gift,
  MessageCircleQuestion,
} from "lucide-react";
import { buttonVariants } from "./ui/button";
import { Reveal } from "./Reveal";
import { SHOP_URL, diamondPacks, passPerks } from "@/content/shop";
import battlePassCard from "../assets/shop/battle_pass_card.webp";

const DISCORD_URL = "https://discord.gg/czV5cM8rux";

// The button every part of this page ends on. Opens the shop in a new tab.
export const OpenShopButton = ({ className = "" }: { className?: string }) => (
  <a
    href={SHOP_URL}
    target="_blank"
    rel="noopener"
    className={`${buttonVariants({ size: "lg" })} gap-2 text-base ${className}`}
  >
    Open the shop
    <ExternalLink className="h-4 w-4" aria-hidden="true" />
  </a>
);

const promises = [
  { icon: ShieldCheck, title: "Official", text: "Run for Geofast Games by Xsolla, its payment partner." },
  { icon: Wallet, title: "Pay how you like", text: "Wide choice of payment methods, including your local ones, in your own currency." },
  { icon: Zap, title: "Instant delivery", text: "Arrives the moment your payment clears." },
];

const steps = [
  {
    icon: UserRound,
    title: "Find your Player Code",
    text: "In the game, tap your profile picture in the top-left corner, then tap Player Code. It is copied.",
  },
  {
    icon: Copy,
    title: "Enter it in the shop",
    text: "Paste it into the shop. It shows the username of that account: check that it is yours (or your friend's).",
  },
  {
    icon: CreditCard,
    title: "Pay, then claim",
    text: "The Battle Pass starts at once. Diamonds wait in the game: open Rewards and tap Claim on each pack.",
  },
];

const faqs = [
  {
    q: "Is this the official shop?",
    a: "Yes. Xsolla runs the Geofast Shop for Geofast Games and is the seller of these purchases: it handles the payment, taxes and refunds. Geofast Games never sees your card or bank details. The only official places to buy diamonds and the Battle Pass are this shop, Google Play and the App Store; items bought through resellers can be removed.",
  },
  {
    q: "How is the Battle Pass different here?",
    a: "In the shop the Battle Pass is a one-time pass for 30 days. It never renews and you are never charged again. Each purchase adds 30 days. If you already have a Battle Pass subscription from Google Play or the App Store, the 30 days wait and start when that subscription ends.",
  },
  {
    q: "Can I buy for a friend?",
    a: "Yes. Open their profile in the game, tap Player Code, and enter that code in the shop. Check the username before you pay: a purchase cannot be moved to another account afterwards.",
  },
  {
    q: "My purchase did not arrive",
    a: "Diamonds wait in the game's Rewards until you tap Claim, so open Rewards first. Not there? Restart the game and check you are logged in to the account whose Player Code you entered. Still missing? Contact Geofast Games on Discord or by email, with your Player Code and the order number from Xsolla's receipt email.",
  },
  {
    q: "Refunds",
    a: "Refunds and payment questions go to Xsolla's support, linked in your receipt email, under Xsolla's refund policy.",
  },
];

export default function ShopPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-ink text-cream">
        <div className="container py-16 sm:py-24">
          <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
            <Reveal className="text-center md:text-left">
              <p className="mb-3 text-sm font-medium uppercase tracking-widest text-brand">
                Geofast Shop
              </p>
              <h1 className="text-4xl font-bold leading-tight md:text-6xl">
                Diamonds &amp; <span className="text-brand">Battle Pass</span>
              </h1>
              <p className="pt-4 text-xl text-ink-muted">
                The official shop of Geofast: Battle of Nations. Secure payments by Xsolla.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
                <OpenShopButton />
                <a href="#how" className={`${buttonVariants({ size: "lg", variant: "outline" })} text-base text-foreground`}>
                  How it works
                </a>
              </div>
            </Reveal>
            {/* The game's own art carries the hero: the Bag of Diamonds and the Battle Pass card. */}
            <div className="relative mx-auto h-64 w-72 sm:h-80 sm:w-96" aria-hidden="true">
              <div className="absolute inset-6 rounded-full bg-brand/20 blur-3xl" />
              <img src={diamondPacks.find((p) => p.name === "Bag of Diamonds")!.image} alt="" width={320} height={320}
                className="absolute left-0 top-0 h-56 w-56 object-contain drop-shadow-2xl sm:h-72 sm:w-72" />
              <img src={battlePassCard} alt="" width={200} height={200}
                className="absolute bottom-0 right-0 h-40 w-40 rotate-6 object-contain drop-shadow-2xl sm:h-48 sm:w-48" />
            </div>
          </div>
          <div className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-3">
            {promises.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl bg-ink-surface p-5 text-left">
                <Icon className="mb-2 h-6 w-6 text-brand" aria-hidden="true" />
                <p className="font-semibold">{title}</p>
                <p className="text-sm text-ink-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you can buy */}
      <section className="container py-20 sm:py-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold md:text-4xl">What you can buy</h2>
          <p className="pt-3 text-lg text-muted-foreground">
            The same diamond packs as in the game. The shop shows each price in your currency.
          </p>
          {/* The server pays a live event's diamond bonus on web packs as on store packs. */}
          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-cream">
            <span className="rounded-full bg-brand px-2 py-0.5 text-xs font-extrabold text-ink">+%</span>
            Event bonuses apply here too
          </p>
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3">
          {diamondPacks.map(({ name, amount, image }) => (
            <div key={name} className="flex flex-col items-center rounded-xl border border-border bg-card p-4 text-center">
              <img src={image} alt="" loading="lazy" width={160} height={160} className="h-28 w-28 object-contain sm:h-36 sm:w-36" />
              <p className="mt-2 font-semibold">{name}</p>
              <p className="text-sm text-muted-foreground">{amount.toLocaleString("en-US")} diamonds</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-6 flex max-w-5xl flex-col items-center gap-6 rounded-xl border border-border bg-card p-6 sm:flex-row">
          <img src={battlePassCard} alt="" loading="lazy" width={160} height={160} className="h-36 w-36 object-contain sm:h-40 sm:w-40" />
          <div>
            <p className="text-xl font-bold">Battle Pass, 30 days</p>
            <ul className="mt-2 grid gap-1 text-muted-foreground sm:grid-cols-2">
              {passPerks.map((perk) => (
                <li key={perk}>✓ {perk}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted-foreground">
              Bought once, it never renews. Each purchase adds 30 days.
            </p>
          </div>
        </div>
        <div className="mt-10 text-center">
          <OpenShopButton />
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-muted/40">
        <div className="container py-20 sm:py-24">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold md:text-4xl">How it works</h2>
          </Reveal>
          <ol className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="rounded-xl border border-border bg-card p-6">
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <p className="font-semibold">{title}</p>
                <p className="mt-1 text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
          <div className="mx-auto mt-6 flex max-w-5xl items-start gap-3 rounded-xl border border-border bg-card p-5">
            <Gift className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <p className="text-muted-foreground">
              <span className="font-semibold text-foreground">Buying for a friend?</span> Open
              their profile in the game, tap Player Code, and enter their code in the shop. The
              purchase goes straight to their account.
            </p>
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="container py-20 sm:py-24">
        <Reveal className="mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-bold md:text-4xl">Questions</h2>
          <div className="mt-10 divide-y divide-border rounded-xl border border-border bg-card">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group p-5">
                <summary className="cursor-pointer list-none font-semibold marker:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {q}
                    <span className="text-muted-foreground transition-transform group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            The rules for Geofast Shop purchases are in section 12 of the{" "}
            <Link to="/termsofservice#webshop" className="underline hover:text-foreground">
              Terms of Service
            </Link>
            .
          </p>
          <div className="mt-10 flex flex-col items-center gap-3 text-center">
            <MessageCircleQuestion className="h-6 w-6 text-primary" aria-hidden="true" />
            <p className="font-semibold">Need help? Have your Player Code ready.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href={DISCORD_URL} target="_blank" rel="noopener" className={buttonVariants({ variant: "outline" })}>
                Ask on Discord
              </a>
              <a href="mailto:contact@geofastgames.com?subject=Web%20shop" className={buttonVariants({ variant: "outline" })}>
                Email us
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-ink text-cream">
        <div className="container py-16 text-center">
          <p className="text-2xl font-bold">Ready?</p>
          <div className="mt-6">
            <OpenShopButton />
          </div>
        </div>
      </section>
    </>
  );
}
