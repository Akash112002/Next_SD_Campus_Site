import Image from "next/image";
import { Card } from "@/components/ui/card";
import mapImg from "@/assets/images/home/map.png";
import Logo from "@/public/logo.png";
import GrowthImg from "@/assets/images/home/growth.png";

export default function OurImpactSection() {
  return (
    <section className="bg-[#FFF9E9] py-8 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Column */}
        <div>
          <div className="py-4 flex">
            <div className="flex flex-col-1">
              <Image width={100} height={100} src={GrowthImg} alt="Growth" className="py-4" />
            </div>
            <div className="flex flex-col-1 gap-4">
              <h2 className="text-xl md:text-2xl font-semibold mb-2">
                Our <span className="text-red-500">Impact</span>
              </h2>
              <p className="text-gray-600 mb-6 text-sm">
                Making Education Affordable And Accessible Across The Globe
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 max-w-sm py-0">
            <Card className="p-4 bg-white shadow gap-2">
              <p className="text-primary text-2xl font-bold">100K+</p>
              <p className="text-sm">Happy Students</p>
            </Card>

            <Card className="p-4 border-2 border-orange-500 shadow-xl gap-2">
              <p className="text-primary text-2xl font-bold">31300+</p>
              <p className="text-sm">Video Lectures</p>
            </Card>

            <Card className="p-4 bg-white shadow gap-2">
              <p className="text-primary text-2xl font-bold">3000+</p>
              <p className="text-sm">Free Test</p>
            </Card>

            <Card className="p-4 bg-white shadow gap-2">
              <p className="text-primary text-2xl font-bold">
                3 <span className="text-primary">3000+</span>
              </p>
              <p className="text-sm">Hour Weekly Content On YT</p>
            </Card>
          </div>
        </div>

        {/* Right Column */}
        <div className="relative mt-6">
          <Image
            src={mapImg}
            alt="World Map"
            width={600}
            height={400}
            className="w-full mt-8"
          />

         
          {/* <div className="absolute top-[20%] left-[15%] text-xs bg-white rounded-full px-2 py-1 shadow">
            Short animated videos
          </div>
          <div className="absolute top-[15%] right-[15%] text-xs bg-white rounded-full px-2 py-1 shadow">
            Daily LIVE classes
          </div>
          <div className="absolute bottom-[25%] left-[20%] text-xs bg-white rounded-full px-2 py-1 shadow">
            Unlimited doubt solving
          </div>
          <div className="absolute bottom-[30%] right-[30%]">
            <Image
              src={Logo}
              alt="SD Campus Logo"
              width={40}
              height={40}
              className="rounded"
            />
          </div> */}
        </div> 
      </div>
    </section>
  );
}
