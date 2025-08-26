"use client";

import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { Phone, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
} from "@/components/ui/navigation-menu";
import JnvPic from "@/assets/images/landing-page/jnv-pic.jpg";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import Footer from "@/components/Footer";
import QueryForm from "@/components/home/QueryForm";
import EducatorsSection from "@/components/home/EducatorsSection";
import StudentSuccess from "@/components/home/StudentSuccess";
import GooglePlayIconImg from "@/public/gplay-arrow.svg";

export default function JnvSchool() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Header */}
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container max-w-7xl mx-auto flex h-14 sm:h-16 items-center justify-between px-4 sm:px-6">
                    {/* Logo + Navigation */}
                    <div className="flex items-center gap-4 sm:gap-6">
                        <Link href="https://www.sdcampus.com/">
                            <Image
                                src="/logo.png"
                                alt="Logo"
                                width={40}
                                height={40}
                                className="sm:w-[50px] sm:h-[50px] w-[36px] h-[36px]"
                            />
                        </Link>

                        {/* Navigation */}
                        <NavigationMenu>
                            <NavigationMenuList>
                                <NavigationMenuItem>
                                    <NavigationMenuLink asChild>
                                        <Link
                                            href="#"
                                            className="px-2 sm:px-3 py-2 text-sm sm:text-base font-medium hover:text-orange-600 bg-orange-600 text-white"
                                        >
                                            All Courses
                                        </Link>
                                    </NavigationMenuLink>
                                </NavigationMenuItem>

                                {/* ❌ About Us: show only on md+ */}
                                <NavigationMenuItem className="hidden md:block">
                                    <NavigationMenuLink asChild>
                                        <Link
                                            href="/about"
                                            className="px-2 sm:px-3 py-2 text-sm sm:text-base font-medium hover:text-orange-600"
                                        >
                                            About Us
                                        </Link>
                                    </NavigationMenuLink>
                                </NavigationMenuItem>
                            </NavigationMenuList>
                        </NavigationMenu>
                    </div>

                    {/* Right icons */}
                    <div className="flex items-center gap-2 sm:gap-4">
                        {/* WhatsApp */}
                        <Link href="https://wa.me/1234567890">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-green-500 text-white hover:scale-110 transition">
                                <FaWhatsapp className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                            </div>
                        </Link>

                        {/* Phone */}
                        <Link href="tel:+1234567890">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-orange-600 text-white hover:scale-110 transition">
                                <Phone className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                            </div>
                        </Link>

                        {/* Play Store */}
                        <Link href="https://play.google.com/store/apps/details?id=com.sdcampus.app">
                            <Image
                                src={GooglePlayIconImg}
                                alt="Play Store"
                                width={28}
                                height={20}
                                className="w-6 h-6 sm:w-[32px] sm:h-[24px] md:w-[38px] md:h-[28px]"
                            />
                        </Link>

                        {/* Sign In (desktop) */}
                        <div className="hidden md:block">
                            <Button className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-1.5 sm:px-4 sm:py-2">
                                Sign In
                            </Button>
                        </div>

                        {/* Mobile Dropdown (in place of Sign In) */}
                        <div className="md:hidden">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" size="icon" className="h-8 w-8">
                                        <Menu className="w-4 h-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem>
                                        <Link href="/about" className="items-center"> About Us</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                        <Link href="#" className="w-full">
                                            <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white cusror-pointer">
                                                Sign In
                                            </Button>
                                        </Link>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>eez
                    i
                </div>
            </header>


            {/* Card + Form Section */}

            <section className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Card */}
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden w-80 flex flex-col">
                    {/* Fixed width same as screenshot (≈320px) */}

                    {/* Top Image */}
                    <div className="relative w-full h-60">
                        {/* Fixed image height (≈240px) */}
                        <Image
                            src={JnvPic}
                            alt="Card Banner"
                            fill
                            className="object-cover"
                        />
                    </div>

                    {/* Content */}
                    <div className="p-4 flex flex-col justify-between flex-grow">
                        <h2 className="text-base font-bold mb-2 text-gray-900 leading-snug">
                            Sainik School Exam 2026-27
                        </h2>
                        <p className="text-gray-600 text-sm mb-4">
                            Complete Live Foundation Batch for Class 6th. Join now and prepare with the best educators.
                        </p>

                        {/* Buttons (side by side, equal size) */}
                        <div className="flex gap-2">
                            <Button
                                variant="outline"
                                className="w-1/2 text-sm h-10 rounded-lg"
                            >
                                Explore
                            </Button>
                            <Button
                                className="w-1/2 bg-orange-600 hover:bg-orange-700 text-sm h-10 rounded-lg"
                            >
                                Buy Now
                            </Button>
                        </div>
                    </div>
                </div>



                {/* Form (from your component) */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <QueryForm />
                </div>
            </section>

            {/* Other Components Section */}
            <section className="max-w-7xl mx-auto px-6 py-12">
                <EducatorsSection teachersData={[]} />
            </section>

            <section className="max-w-7xl mx-auto px-6 py-12">
                {/* <StudentSuccess /> */}
            </section>

            <section className="max-w-7xl mx-auto px-6 py-12">
                <Footer />
            </section>
        </div>
    );
}
