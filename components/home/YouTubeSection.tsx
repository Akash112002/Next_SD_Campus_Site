import Link from "next/link";
import { FaYoutube } from "react-icons/fa";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600"],
});

export default function YouTubeSection() {
  const channels = [
    {
      name: "SD Campus",
      link: "https://www.youtube.com/@sdcampusofficial?sub_confirmation=1",
    },
    {
      name: "SD CAMPUS : MyTuitionClass",
      link: "https://www.youtube.com/@sdcampusmytuitionclass?sub_confirmation=1",
    },
    {
      name: "SD Campus Sainik & JNV School English",
      link: "https://www.youtube.com/@SDCampusSainikJNVSchoolEnglish?sub_confirmation=1",
    },
  ];

  return (
    <section className="py-14 px-6 md:px-10 bg-gradient-to-b from-white to-[#f3f4f6]">
      <h2
        className={`lg:text-2xl text-lg font-semibold mb-10 text-center text-gray-900 ${playfair.className}`}
      >
        Stay Tuned With{" "}
        <span className="text-[#FF0000] underline underline-offset-4 decoration-2">
          SD Campus YouTube
        </span>{" "}
        Channels
      </h2>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-8">
        {channels.map((channel) => (
          <Link
            key={channel.link}
            href={channel.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${channel.name} on YouTube`}
            title={`Visit ${channel.name} on YouTube`}
            className="group relative p-[2px] rounded-xl bg-gradient-to-br from-[#e4cfa3] to-[#f5e9c4] shadow-[inset_0_0_6px_rgba(255,255,255,0.3),0_12px_20px_rgba(0,0,0,0.1)] hover:shadow-[0_14px_28px_rgba(0,0,0,0.15)] transition-all duration-300"
          >
            <div className="bg-white rounded-[12px] p-6 flex flex-col items-center h-full shadow-[inset_0_4px_6px_rgba(255,255,255,0.6)] group-hover:scale-[1.015] transition-transform duration-300">
              <div className="w-full flex justify-center mb-4">
                <div className="bg-[#FF0000] w-20 h-12 flex items-center justify-center text-white text-3xl font-bold rounded-md shadow-[0_6px_14px_rgba(0,0,0,0.25)] group-hover:translate-y-[-2px] transition-all">
                  <FaYoutube />
                </div>
              </div>

              <p className="text-center text-base font-medium text-gray-800 leading-snug">
                {channel.name}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
