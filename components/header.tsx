"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  X,
  CircleHelpIcon,
  CircleIcon,
  CircleCheckIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const navItems = [
  { name: "Courses", href: "#" },
  { name: "Free Study Material", href: "#" },
  { name: "Test Series", href: "#" },
  { name: "Blog", href: "#" },
  { name: "About", href: "/about" },
  { name: "Contact Us", href: "/contact-us" },
];

const components = [
  {
    title: "Alert Dialog",
    href: "/docs/primitives/alert-dialog",
    description: "A modal dialog that interrupts the user and expects a response.",
  },
  {
    title: "Hover Card",
    href: "/docs/primitives/hover-card",
    description: "Preview content available behind a link.",
  },
  {
    title: "Progress",
    href: "/docs/primitives/progress",
    description: "Shows task completion progress with a bar.",
  },
  {
    title: "Scroll Area",
    href: "/docs/primitives/scroll-area",
    description: "Visually separates scrollable content.",
  },
  {
    title: "Tabs",
    href: "/docs/primitives/tabs",
    description: "Tabbed content sections shown one at a time.",
  },
  {
    title: "Tooltip",
    href: "/docs/primitives/tooltip",
    description: "Popup with info when focused or hovered.",
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState<string | null>(null);
  const logoImage = "https://www.sdcampus.com/static/media/logo.a933d76bdbe565132250.png";

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container max-w-7xl mx-auto flex h-16 items-center justify-between px-6">
        <Link href="/" className="flex items-center space-x-2">
          <Image src={logoImage} alt="SD Campus Logo" width={50} height={50} />
        </Link>

        <div className="hidden md:flex flex-1 justify-center">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Courses</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr] p-4">
                    <div className="row-span-3">
                      <NavigationMenuLink asChild>
                        <a
                          className="flex h-full w-full flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                          href="/"
                        >
                          <div className="mb-2 text-lg font-medium">shadcn/ui</div>
                          <p className="text-muted-foreground text-sm leading-tight">
                            Beautifully designed components built with Tailwind CSS.
                          </p>
                        </a>
                      </NavigationMenuLink>
                    </div>
                    <ListItem href="/docs" title="Introduction">
                      Re-usable components using Radix UI and Tailwind.
                    </ListItem>
                    <ListItem href="/docs/installation" title="Installation">
                      How to install and structure your app.
                    </ListItem>
                    <ListItem href="/docs/primitives/typography" title="Typography">
                      Styles for headings, paragraphs, lists.
                    </ListItem>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>Blogs</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px] p-4">
                    {components.map((component) => (
                      <ListItem
                        key={component.title}
                        title={component.title}
                        href={component.href}
                      >
                        {component.description}
                      </ListItem>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink className={navigationMenuTriggerStyle()} asChild>
                  <Link href="/docs">About</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="hidden md:flex">
          <Button className="bg-orange-600 text-white hover:bg-orange-700 rounded-lg">
            Sign In
          </Button>
        </div>

        <div className="md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden px-4 pb-4 pt-2 space-y-4 animate-slide-down">
          <div>
            <div className="font-semibold text-base mb-2">Menu</div>
            <div className="space-y-1">
              <button
                onClick={() =>
                  setSubmenuOpen((prev) => (prev === "components" ? null : "components"))
                }
                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium hover:bg-accent"
              >
                Components
              </button>
              {submenuOpen === "components" && (
                <div className="ml-4 space-y-1">
                  {components.map((component) => (
                    <Link
                      key={component.title}
                      href={component.href}
                      className="block px-3 py-2 rounded-md text-sm hover:bg-muted"
                      onClick={() => setIsOpen(false)}
                    >
                      {component.title}
                    </Link>
                  ))}
                </div>
              )}

              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 rounded-md text-sm font-medium hover:bg-accent"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="font-semibold text-base mb-2">With Icon</div>
            <div className="space-y-2">
              <Link href="#" className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-accent">
                <CircleHelpIcon size={16} /> Backlog
              </Link>
              <Link href="#" className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-accent">
                <CircleIcon size={16} /> To Do
              </Link>
              <Link href="#" className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-accent">
                <CircleCheckIcon size={16} /> Done
              </Link>
            </div>
          </div>

          <Button variant="default" className="w-full mt-2">
            Sign In
          </Button>
        </div>
      )}
    </header>
  );
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"div"> & { href: string; title: string }) {
  return (
    <div {...props}>
      <NavigationMenuLink asChild>
        <Link href={href} className="block p-2 rounded-md hover:bg-muted transition">
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="text-muted-foreground text-sm leading-snug">{children}</p>
        </Link>
      </NavigationMenuLink>
    </div>
  );
}