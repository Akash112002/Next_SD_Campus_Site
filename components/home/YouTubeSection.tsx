import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import YouTubePlayBtn from "@/assets/images/home/youtube-play-btn.png";
import Image from "next/image";
import Link from "next/link";

export default function YouTubeSection() {
  const channels = [
    {
      name: "SD Campus",
      link: "https://www.youtube.com/@sdcampusofficial",
    },
    {
      name: "SD CAMPUS : MyTuitionClass",
      link: "https://www.youtube.com/@sdcampusmytuitionclass",
    },
    {
      name: "SD Campus Sainik & JNV School English",
      link: "https://www.youtube.com/@SDCampusSainikJNVSchoolEnglish",
    },
  ];

  return (
    <section className="py-10 px-10">
      <h2 className="lg:text-2xl text-lg font-semibold mb-8">
        Stay Tuned With <span className="text-primary">SD Campus YouTube</span>{" "}
        Channels    
      </h2>

      <div className="w-full grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-2 items-center">
        {channels.map((channel, i) => (
          <Link
            key={i}
            href={channel.link}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl p-6 flex flex-col items-center shadow-md hover:scale-90 transition"
            style={{
              background:
                "linear-gradient(181.4deg, #FFC44E 1.26%, #FFFFFF 49.77%, #F4BF54 95.97%)",
            }}
          >
            <Image
              src={YouTubePlayBtn}
              className="mb-4 cursor-pointer"
              alt="YouTube Play Button"
              width={80}
              height={80}
            />
            <span className="text-lg font-semibold text-black text-center">
              {channel.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
