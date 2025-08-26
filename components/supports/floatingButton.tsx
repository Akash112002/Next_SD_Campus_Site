"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Phone } from "lucide-react";
import { FaWhatsapp, FaGooglePlay } from "react-icons/fa";


import phoneImg from "@/assets/images/floating/phone.png";
import crossImg from "@/assets/images/floating/cross.png";

export default function FloatingWidget() {
    const [open, setOpen] = useState(false);

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {/* Floating Icons (only visible when open) */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        className="absolute bottom-20 right-0 flex-col space-y-4"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {/* WhatsApp */}
                        <a
                            href="https://wa.me/7428394519"
                            target="_blank"
                            onClick={(e) => e.stopPropagation()}
                            className="bg-green-500 w-12 h-12 rounded-full flex items-center justify-center shadow-lg text-white transform transition-transform duration-300 hover:scale-117"
                        >
                            <FaWhatsapp size={26} />
                        </a>


                        {/* Call */}
                        <a
                            href="tel:+7428394519"
                            onClick={(e) => e.stopPropagation()} // ✅ Prevents triggering parent state toggle
                            className="bg-orange-700 w-12 h-12 rounded-full flex items-center justify-center shadow-lg text-white transform transition-transform duration-300 hover:scale-117"
                        >
                            <Phone size={26} />
                        </a>

                        {/* Play Store */}
                        <a
                            href="https://play.google.com/store/apps/details?id=com.sdcampus.app"
                            target="_blank"
                            onClick={(e) => e.stopPropagation()}
                            className="bg-red-500 w-12 h-12 rounded-full flex items-center justify-center shadow-lg text-white transform transition-transform duration-300 hover:scale-117"
                        >
                            <FaGooglePlay size={26} />
                        </a>


                    </motion.div>
                )}
            </AnimatePresence>


            {!open ? (
                <button onClick={() => setOpen(true)}>
                    <Image src={phoneImg} alt="Open Contact" width={50} height={50} className="cursor-pointer" />
                </button>
            ) : (
                <button onClick={() => setOpen(false)}>
                    <Image src={crossImg} alt="Close Contact" width={50} height={50} className="cursor-pointer" />
                </button>
            )}
        </div>
    );
}
