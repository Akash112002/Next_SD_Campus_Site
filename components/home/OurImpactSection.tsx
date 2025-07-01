import Image from "next/image";
import { Card } from "@/components/ui/card";
import { FaUserGraduate, FaVideo, FaClipboardCheck, FaYoutube } from "react-icons/fa";

export default function OurImpactSection() {
  return (
    <section className="bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 py-14 px-4">
      <div className="max-w-5xl mx-auto text-center mb-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-3 text-gray-900 drop-shadow">
          A Platform <span className="text-primary">Trusted by Students</span>
        </h2>
        <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
          Making Education Affordable And Accessible Across The Globe
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto">
        {/* Happy Students */}
        <Card className="relative flex flex-col items-center justify-center p-10 bg-gradient-to-br from-[#FF3D00] to-[#FFAA00] shadow-lg rounded-3xl border-0 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:-translate-y-1 cursor-pointer group min-h-[220px]">
          
          <p data-aos="zoom-in" className="text-white text-4xl sm:text-5xl font-black mb-2 tracking-tight group-hover:text-yellow-200 transition-colors z-10">
            100K+
          </p>
          <span className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-6xl text-white/70 pointer-events-none">
            <FaUserGraduate />
          </span>
          <p className="text-white text-base font-semibold z-10">Happy Students</p>
        </Card>
        {/* Video Lectures */}
        <Card className="relative flex flex-col items-center justify-center p-10 bg-[#FF3D00] shadow-lg rounded-3xl border-0 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:-translate-y-1 cursor-pointer group min-h-[220px]">
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-6xl text-yellow-200/70 pointer-events-none">
            <FaVideo />
          </span>
          <p data-aos="zoom-in" className="text-yellow-100 text-4xl sm:text-5xl font-black mb-2 tracking-tight group-hover:text-white transition-colors z-10">
            31,300+
          </p>
          <p className="text-yellow-100 text-base font-semibold z-10">Video Lectures</p>
        </Card>
        {/* Free Tests */}
        <Card className="relative flex flex-col items-center justify-center p-10 bg-gradient-to-br from-[#FF3D00] to-[#FFAA00] shadow-lg rounded-3xl border-0 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:-translate-y-1 cursor-pointer group min-h-[220px]">
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-6xl text-white/70 pointer-events-none">
            <FaClipboardCheck />
          </span>
          <p data-aos="zoom-in" className="text-white text-4xl sm:text-5xl font-black mb-2 tracking-tight group-hover:text-yellow-200 transition-colors z-10">
            3,000+
          </p>
          <p className="text-white text-base font-semibold z-10">Free Tests</p>
        </Card>
        {/* YT Content */}
        <Card className="relative flex flex-col items-center justify-center p-10 bg-[#FF3D00] shadow-lg rounded-3xl border-0 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:-translate-y-1 cursor-pointer group min-h-[220px]">
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-6xl text-yellow-200/70 pointer-events-none">
            <FaYoutube />
          </span>
          <p data-aos="zoom-in" className="text-yellow-100 text-4xl sm:text-5xl font-black mb-2 tracking-tight group-hover:text-white transition-colors z-10">
            3,000+
          </p>
          <p className="text-yellow-100 text-base font-semibold z-10">Hours Weekly Content on YT</p>
        </Card>
      </div>
    </section>
  );
}
