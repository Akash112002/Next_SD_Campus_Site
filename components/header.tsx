"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  X,
  Phone,
  ChevronRight,
  LogIn,
  User,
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
import CartCheckout from "@/assets/images/home/cart.png";
import GooglePlayIconImg from "@/public/gplay-arrow.svg";
import { getCat } from "@/actions/home";
import useFetch from "@/hooks/use-fetch";
import logoImage from "@/public/logo.webp";
import UserSignIn from "@/assets/images/user-signIn/user.png";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { getItem } from "@/lib/storage";

export default function Navbar() {
  const { data: categoryData, fn: fnGetCat } = useFetch(getCat);

  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [submenuOpen, setSubmenuOpen] = useState<string | null>(null);
  const [profile, setProfile] = useState<any>(null);

  const [hoveredCategory, setHoveredCategory] = useState<number | null>(0);

  useEffect(() => {
    const getProfile = getItem("userProfile") as any;
    if (getProfile) {
      setProfile(JSON.parse(getProfile));
    }

    const getToken = getItem("authToken") as string;
    if (!getToken) {
      setIsLoggedIn(false);
    }
    fnGetCat();
  }, []);

  return (
    <header className="relative top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container max-w-7xl mx-auto flex h-16 items-center justify-between px-6">

        {/* ==== Left side logo ==== */}
        <Link href="/" className="hidden md:flex items-center space-x-2">
          <Image src={logoImage} alt="SD Campus Logo" width={50} height={50} />
        </Link>

        {/* ==== Center nav for md+ ==== */}
        <div className="hidden md:flex flex-1 justify-center cursor-pointer">
          <NavigationMenu>
            <NavigationMenuList>
              {/* All Courses */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="cursor-pointer bg-orange-600 text-white hover:bg-orange-700 rounded-lg px-4 py-2">
                  All Courses
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr] p-4">
                    {/* Left: Categories */}
                    <div className="w-full">
                      {categoryData &&
                        categoryData.map((category: any, index: number) => (
                          <div
                            key={index}
                            className="p-2 hover:p-2"
                            onMouseEnter={() => setHoveredCategory(index)}
                          >
                            <ListItem
                              href={category.slug}
                              title={category?.name ?? ""}
                              icon={true}
                              className={`cursor-pointer p-2 hover:p-2 hover:shadow ${hoveredCategory === index ? "bg-muted" : ""
                                }`}
                            />
                          </div>
                        ))}
                    </div>
                    {/* Right: Subcategories */}
                    <div className="row-span-3 min-h-[200px]">
                      {hoveredCategory !== null &&
                        categoryData &&
                        categoryData[hoveredCategory]?.subCategories &&
                        categoryData[hoveredCategory].subCategories.length > 0 ? (
                        categoryData[hoveredCategory].subCategories.map(
                          (sub: any, subIdx: number) => (
                            <ListItem
                              key={subIdx}
                              className="shadow p-2 hover:p-2"
                              href={`${categoryData[hoveredCategory].slug}/${sub.slug}`}
                              title={sub?.title ?? ""}
                            />
                          )
                        )
                      ) : (
                        <div className="text-muted-foreground text-sm p-4">
                          Hover a category to see subcategories
                        </div>
                      )}
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Free Study Material */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="cursor-pointer">
                  Free Study Material
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid w-[100px] gap-2 md:w-[200px] lg:w-[300px] p-0">
                    <div className="text-muted-foreground text-sm p-4 text-center">
                      Coming Soon
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Test Series */}
              <NavigationMenuItem>
                <NavigationMenuLink
                  className={navigationMenuTriggerStyle()}
                  asChild
                >
                  <Link
                    className="relative flex items-center justify-center bg-gradient-to-r from-orange-400 to-orange-600 text-white font-bold py-2 px-4 rounded-lg shadow-lg hover:bg-gradient-to-l transition-transform duration-300"

                    href="https://test-series.sdcampus.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <TestSeriesMenu />
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              {/* Blogs */}
              <NavigationMenuItem>
                <NavigationMenuLink
                  className={navigationMenuTriggerStyle()}
                  asChild
                >
                  <Link target="_blank" href="https://blog.sdcampus.com/">
                    Blogs
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              {/* Books */}
              <NavigationMenuItem>
                <NavigationMenuLink
                  className={navigationMenuTriggerStyle()}
                  asChild
                >
                  <Link
                    target="_blank"
                    className="flex-row gap-2"
                    href="https://sdpublication.com/?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp"
                  >

                    <Image src={CartCheckout} alt="cart" />
                    Books
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              {/* About Us */}
              <NavigationMenuItem>
                <NavigationMenuLink
                  className={navigationMenuTriggerStyle()}
                  asChild
                >
                  <Link href="/about">About Us</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* ==== Right side for md+ ==== */}
        <div className="hidden md:flex text-center items-center gap-4">
          {/* Phone Info */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl shadow-md bg-muted hover:bg-muted/90 transition">
            <span className="text-orange-600 animate-pulse border border-orange-600 rounded-full p-1">
              <Phone size={18} />
            </span>
            <span className="text-sm font-medium">7428394519</span>
          </div>

          {/* Play Store */}
          <Link
            href="https://play.google.com/store/apps/details?id=com.sdcampus.app"
            target="_blank"
          >
            <Button className="bg-white hover:bg-white text-white rounded-2xl px-4 py-2 flex items-center gap-2 shadow-md cursor-pointer">
              <Image src={GooglePlayIconImg} alt="Google Play" width={20} height={20} />
            </Button>
          </Link>

          {/* Profile / Sign In */}
          <div>
            {isLoggedIn ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <div className="flex flex-row-reverse items-center cursor-pointer">
                    <Avatar>
                      <AvatarImage src={profile?.profilePhoto ?? ""} />
                      <AvatarFallback>
                        {profile?.name?.charAt(0).toUpperCase() ?? ""}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium text-sm text-gray-800">
                      Hi, {profile?.name?.split(" ")[0] ?? ""}
                    </span>
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href="/learning/profile">My Profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/learning/my-courses">My Courses</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => {
                      localStorage.removeItem("authToken");
                      window.location.href = "/";
                    }}
                  >
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href="/login" passHref>
                <Button className="bg-orange-600 text-white hover:bg-orange-700 rounded-lg cursor-pointer">
                  Sign In
                </Button>
              </Link>
            )}
          </div>
        </div>


        {/* ==== Mobile (sm only) ==== */}
        <div className="md:hidden flex items-center w-full gap-2">
          {/* Mobile Logo */}
          <Link href="/" className="flex items-center">
            <Image src={logoImage} alt="SD Campus Logo" width={32} height={32} className="rounded-md" />
          </Link>

          {/* All Courses (orange pill) with better spacing */}
          <button
            className="ml-2 px-3 py-1 rounded-2xl text-[12px] font-semibold bg-orange-600 text-white flex items-center shadow-sm"
            onClick={() =>
              setSubmenuOpen(submenuOpen === "all-courses" ? null : "all-courses")
            }
          >
            All Courses
            <ChevronRight
              className={`ml-1 w-4 h-4 transition-transform ${submenuOpen === "all-courses" ? "rotate-90" : ""
                }`}
            />
          </button>

          {/* Test Series (gift pack design) */}
          <Link
            href="https://test-series.sdcampus.com/"
            target="_blank"
            className="relative group flex items-center justify-center px-2 py-2 rounded-md bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg hover:scale-105 transition-transform"
          >
            {/* <span className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-50 blur-md rounded-md"></span> */}
            {/* <span className="relative flex items-center gap-2"> */}

            <img
              src="/new-badge.svg"
              alt="New Badge"
              className="absolute top-0 left-0 transform -translate-xl-1/1 -translate-y-1/2 w-10 h-20"
            />
            <i className="animation animate-pulse"></i>
            <span className="text-white text-xs font-bold tracking-wide animate-bounce">
              Test Series
            </span>
            {/* </span> */}
          </Link>

          {/* push right */}
          <div className="flex-1" />

          {/* Grey Avatar (click opens menu) */}
          {isLoggedIn && profile ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="cursor-pointer">
                  <Avatar className="h-7 w-7 bg-gray-100">
                    <AvatarImage src={profile?.profilePhoto ?? ""} />
                    <AvatarFallback className="text-gray-500">
                      {profile?.name?.charAt(0).toUpperCase() ?? ""}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href="/learning/profile">My Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/learning/my-courses">My Courses</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => {
                    localStorage.removeItem("authToken");
                    window.location.href = "/";
                  }}
                >
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link href="/login" passHref>
              {/* <Avatar className="h-7 w-7 bg-gray-100">
                <AvatarFallback className="text-gray-400">U</AvatarFallback>
              </Avatar> */}
              <Image
                src={UserSignIn}
                alt="Login"
                width={28}
                height={28}
              />
              {/* <LogIn className="w-7 h-7 -mb-6 text-gray-700" />; */}
            </Link>
          )}

          {/* Hamburger */}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Open menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile All Courses */}
        {submenuOpen === "all-courses" && (
          <div className="md:hidden absolute left-0 right-0 top-full z-[70] px-4 pb-4 pt-2 space-y-2 bg-white shadow-lg rounded-b-xl animate-slide-down">
            {categoryData?.map((cat: any, idx: number) => (
              <div key={idx}>
                <Link
                  href={`/${cat.slug}`}
                  className="flex justify-between items-center px-3 py-2 rounded-md text-sm font-medium hover:bg-muted"
                  onClick={() => {
                    setIsOpen(false);
                    setSubmenuOpen(null);
                  }}
                >
                  {cat.name}
                  <ChevronRight className="w-4 h-4" />
                </Link>
                {cat.subCategories?.length > 0 && (
                  <div className="ml-6 space-y-1">
                    {cat.subCategories.map((sub: any, subIdx: number) => (
                      <Link
                        key={subIdx}
                        href={`/${cat.slug}/${sub.slug}`}
                        className="block px-3 py-2 rounded-md text-sm hover:bg-muted"
                        onClick={() => {
                          setIsOpen(false);
                          setSubmenuOpen(null);
                        }}
                      >
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Mobile other menus */}
        {isOpen && (
          <div className="md:hidden absolute left-0 right-0 top-full z-[60] px-4 pb-4 pt-2 space-y-2 bg-white shadow-lg rounded-b-xl animate-slide-down">
            <Link href="https://blog.sdcampus.com/" target="_blank" className="block px-3 py-2 text-sm hover:bg-muted">Blogs</Link>
            <Link href="https://sdpublication.com/" target="_blank" className="block px-3 py-2 text-sm hover:bg-muted">Books</Link>
            <Link href="/about" className="block px-3 py-2 text-sm hover:bg-muted">About Us</Link>
          </div>
        )}
      </div>
    </header>
  );
}

function ListItem({
  title,
  href,
  icon,
  ...props
}: React.ComponentPropsWithoutRef<"div"> & {
  href: string;
  title: string;
  icon?: boolean;
}) {
  return (
    <div {...props}>
      <NavigationMenuLink asChild>
        <Link
          href={`/${href}`}
          className="block p-2 rounded-md hover:bg-muted transition"
        >
          <div className="text-sm font-medium leading-none flex justify-between items-center">
            <span>{title}</span>
            {icon && <ChevronRight className="w-4 h-4 text-muted-foreground" />}
          </div>
        </Link>
      </NavigationMenuLink>
    </div>
  );
}

const TestSeriesMenu = () => (
  <button

  >
    <img
      src="/new-badge.svg"
      alt="New Badge"
      className="absolute top-0 left-0 transform -translate-xl-1/5 -translate-y-1/2 w-6 h-6"
    />
    <i className="animation animate-pulse"></i>
    <span className="hidden md:block animate-bounce">Test Series</span>
    <span className="block md:hidden animate-bounce">TS</span>
    <i className="animation animate-pulse"></i>
  </button>
);

export { TestSeriesMenu };
