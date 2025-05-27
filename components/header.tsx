

"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import Image from "next/image";

export default function Navbar() {
    const logoImage =
    "https://www.sdcampus.com/static/media/logo.a933d76bdbe565132250.png";
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Courses", href: "#" },
    { name: "Free Study Material", href: "#" },
    { name: "Test Series", href: "#" },
    { name: "Blog", href: "#" },
    { name: "About", href: "/about" },
    { name: "contact-us", href: "/contact-us" },
  ];

  return (
    <header className=" sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container max-w-7xl mx-auto flex h-16 items-center justify-between px-10">
        {/* Logo */}
        <Link href="/" className="mr-6 flex items-center space-x-2">
        <Image src={logoImage} alt="SD Campus Logo" width={50} height={50} />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex">
          <NavigationMenu>
            <NavigationMenuList>
              {navItems.map((item) => (
                <NavigationMenuItem key={item.name}>
                  <Link href={item.href} className={navigationMenuTriggerStyle()}>
                    {item.name}
                  </Link>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Desktop Sign In Button */}
        <div className="hidden md:flex">
          <Button className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition">Sign In</Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="space-y-2 px-4 pb-4 pt-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Button variant="default" className="w-full mt-2">
              Sign In
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
