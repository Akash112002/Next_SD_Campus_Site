"use client";
import { useState } from "react";
import { Bell, User } from "lucide-react";
import Image from "next/image";
import AFbanner from "@/app/AfterLogin/banner-Img/AFbanner.png";
import { Button } from "@/components/ui/button";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
    type CarouselApi,
} from "@/components/ui/carousel";
import Artboard from "@/app/AfterLogin/banner-Img/Artboard.png";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

export default function AfterLoginHomePage() {
    const [selectedCourse, setSelectedCourse] = useState("all");

    return (
        <div className="flex bg-gray-100 min-h-screen">
            {/* Sidebar */}
            <aside className="w-[225px] h-[1126px] border-r border-gray-300 bg-white p-4 flex flex-col items-center">
                {/* Logo at Top */}
                <div className="mb-8">
                    <Image src="/logo.png" alt="Logo" width={60} height={60} />
                </div>
                {/* Menu */}
                <ul className="space-y-4 text-gray-700 text-sm w-full">
                    {[
                        "Home",
                        "My Courses",
                        "Quick Learning",
                        "Test Series",
                        "Exams",
                        "Publication",
                        "Refer & Earn",
                        "Wallet",
                        "Feeds",
                        "Contact Us",
                        "About Us",
                    ].map((item) => (
                        <li
                            key={item}
                            className="cursor-pointer hover:text-blue-500 transition px-2"
                        >
                            {item}
                        </li>
                    ))}
                </ul>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                {/* Header */}
                <header className="w-[1215px] h-[87px] border-b border-gray-300 bg-white flex items-center justify-between px-6">
                    {/* Left: Logo + Course Select + Search */}
                    <div className="flex items-center gap-4">
                        <select
                            value={selectedCourse}
                            onChange={(e) => setSelectedCourse(e.target.value)}
                            className="border px-2 py-1 rounded-md"
                        >
                            <option value="all">All Courses</option>
                            <option value="science">Science</option>
                            <option value="maths">Maths</option>
                            <option value="history">History</option>
                        </select>

                        <div className="relative w-96">
                            <input
                                type="text"
                                placeholder="Search for Courses, Test Series"
                                className="w-full border px-4 py-2 rounded-md"
                            />
                            <span className="absolute right-3 top-2.5 text-gray-500">🔍</span>
                        </div>
                    </div>

                    {/* Right: Icons */}
                    <div className="flex items-center gap-4">
                        <Bell className="w-5 h-5 text-gray-600 cursor-pointer" />
                        <User className="w-6 h-6 text-gray-600 cursor-pointer" />
                    </div>
                </header>

                {/* Main Visual Image */}
                <section className="px-15">
                    <Card className="hover:shadow-xl p-0 gap-0">
                        <CardContent className="h-full p-0">
                            <Image src={AFbanner} alt="Books" />
                        </CardContent>
                    </Card>
                </section>

                {/* Carousel Section */}
                <section className="px-10">
                    <div className="flex flex-row py-4">
                        <h1 className="text-2xl py-2 -ml-2 font-semibold">
                            Offering Courses for UP Police
                        </h1>
                    </div>
                    <h6>Let’s start with these most popular  courses</h6>
                    <Carousel className="rounded-lg shadow-lg">
                        <CarouselContent>
                            {[1, 2, 3].map((item, index) => (
                                <CarouselItem className="md:basis-1/2 lg:basis-1/4" key={index}>
                                    <Card className="hover:shadow-xl p-0 gap-0">
                                        <CardContent
                                            className="h-full p-0"
                                            style={{
                                                background: "linear-gradient(to bottom, #FFAE0B, #FFFFFF)",
                                            }}
                                        >
                                            <Image src={Artboard} alt="Books" />
                                        </CardContent>
                                        <CardFooter className="flex justify-between p-0">
                                            <Button className="w-full bg-primary py-5 hover:shadow-xl shadow text-lg">
                                                Buy Now
                                            </Button>
                                        </CardFooter>
                                    </Card>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        <CarouselPrevious className="left-2" />
                        <CarouselNext className="right-2" />
                    </Carousel>
                </section>
            </div>
        </div>
    );
}
