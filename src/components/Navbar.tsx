import { useState } from "react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { buttonVariants } from "./ui/button";
import { Menu, ShoppingBag } from "lucide-react";
import { LogoIcon } from "./Icons";
import { DownloadMenu } from "./DownloadMenu";
import { SHOP_URL } from "@/content/shop";

interface RouteProps {
  href: string;
  label: string;
}

const routeList: RouteProps[] = [
  {
    href: "/#battleofnations",
    label: "Battle of Nations",
  },
  {
    href: "/#studio",
    label: "The Studio",
  },
  {
    href: "/#contact",
    label: "Contact",
  },
];

// The Geofast Shop's place in the menu: highlighted, next to the download
// button, opening the shop itself in a new tab (Val, 2026-12-04). The /shop
// page that explains the Player Code stays one tap away: the home page's shop
// section ("Learn more") and the footer link lead there.
const ShopButton = ({ className = "", onClick }: { className?: string; onClick?: () => void }) => (
  <a
    href={SHOP_URL}
    target="_blank"
    rel="noopener"
    onClick={onClick}
    className={`${buttonVariants({ variant: "outline" })} gap-2 border-primary text-[17px] font-semibold text-primary hover:text-primary ${className}`}
  >
    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
    Shop
  </a>
);

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur">
      <NavigationMenu className="mx-auto">
        <NavigationMenuList className="container h-14 px-4 w-screen flex justify-between ">
          <NavigationMenuItem className="font-bold flex">
            <a
              rel="noreferrer noopener"
              href="/"
              className="ml-2 font-bold text-xl flex"
            >
              <LogoIcon />
              Geofast Games
            </a>
          </NavigationMenuItem>

          {/* mobile: the Shop stays one tap away next to the menu, as on desktop */}
          <span className="flex items-center gap-1 md:hidden">
            <ShopButton className="h-9 px-3 text-sm" />
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger className="px-2">
                {/* The label sits next to the icon, not inside it: a <span>
                    inside <svg> is hoisted out by the HTML parser, so the
                    prerendered page never matched React's tree and every
                    prerendered page re-rendered from scratch on load. */}
                <Menu
                  className="flex md:hidden h-5 w-5"
                  onClick={() => setIsOpen(true)}
                  aria-hidden="true"
                />
                <span className="sr-only">Menu</span>
              </SheetTrigger>

              <SheetContent side={"left"}>
                <SheetHeader>
                  <SheetTitle className="font-bold text-xl">
                    Geofast Games
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col justify-center items-center gap-2 mt-4">
                  <DownloadMenu
                    campaign="navbar_mobile"
                    className="w-full"
                    align="center"
                    onNavigate={() => setIsOpen(false)}
                  />
                  <ShopButton
                    className="w-full"
                    onClick={() => setIsOpen(false)}
                  />
                  {routeList.map(({ href, label }: RouteProps) => (
                    <a
                      rel="noreferrer noopener"
                      key={label}
                      href={href}
                      onClick={() => setIsOpen(false)}
                      className={buttonVariants({ variant: "ghost" })}
                    >
                      {label}
                    </a>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </span>

          {/* desktop */}
          <nav className="hidden md:flex gap-2">
            {routeList.map((route: RouteProps, i) => (
              <a
                rel="noreferrer noopener"
                href={route.href}
                key={i}
                className={`text-[17px] ${buttonVariants({
                  variant: "ghost",
                })}`}
              >
                {route.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex gap-2">
            <ShopButton />
            <DownloadMenu campaign="navbar" scaleOnHover />
          </div>
        </NavigationMenuList>
      </NavigationMenu>
    </header>
  );
};
