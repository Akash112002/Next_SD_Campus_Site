import React from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import Sachin from "@/assets/images/home/teachers/sachin.png";
import Sanjay from "@/assets/images/home/teachers/sanjay.png";
import Mannu from "@/assets/images/home/teachers/mannu.png";
import Juhi from "@/assets/images/home/teachers/juhi.png";
import Amit from "@/assets/images/home/teachers/amit.png";
import headingUnderline from "@/assets/images/home/heading-underline.png";
import { SpanButton } from "../ui/spanBtn";
const EducatorsSection = ({ teachersData }: { teachersData: any }) => {
  console.log(teachersData);
  const educators = [
    {
      id: 1,
      name: "Sanjay Sir",
      qualification: "M.Sc. (CSB, M University, Kanpur)",
      image: Sanjay,
      experience: 4,
    },
    {
      id: 2,
      name: "Sechin Sir",
      qualification: "M.Sc. (CSB, M University, Kanpur)",
      image: Sachin,
      experience: 4,
    },
    {
      id: 3,
      name: "Juhi Ma'am",
      qualification: "M.Sc. (CSB, M University, Kanpur)",
      image: Juhi,
      experience: 4,
    },
    {
      id: 4,
      name: "Mannu Sir",
      qualification: "M.Sc. (CSB, M University, Kanpur)",
      image: Mannu,
      experience: 4,
    },
    {
      id: 5,
      name: "Amit Sir",
      qualification: "M.Sc. (CSB, M University, Kanpur)",
      image: Amit,
      experience: 4,
    },
  ];
  return (
    <section className="py-12 px-10 bg-(--buttery-white)">
      <h2 className="flex flex-row gap-2 text-3xl py-5 font-semibold">
        India's top
        <span className="flex flex-col">
          <span className="text-primary ">Educators</span>
          <span>
            <Image
              src={headingUnderline}
              width={100}
              height={100}
              alt="Course"
            />
          </span>
          <span>
            <Image
              src={headingUnderline}
              width={100}
              height={100}
              alt="Course"
            />
          </span>
        </span>
        To learn from
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {teachersData && teachersData.map((educator: any, index: number) => (
          <Card
            key={index}
            className="hover:shadow-xl transition-shadow h-full p-0"
            style={{ background: "#F2F9FF" }}
          >
            <CardContent
              className="p-4 flex flex-col items-center text-center h-[200px]"
              style={{
                background:
                  "linear-gradient(180deg, #fef9e6 0%, #fef9e6 50%, white 50%, #F2F9FF 100%)",
              }}
            >
              <div className="mb-4 w-full">
                <Image
                  src={educator.profilePhoto}
                  width={200}
                  height={200}
                  alt={educator.FullName}
                  className="w-full max-w-[200px] h-auto  mx-auto"
                />
              </div>
            </CardContent>
            <CardFooter
              className="px-2 pt-0 pb-2 flex flex-col items-center justify-center text-center rounded"
              style={{ background: "#F2F9FF" }}
            >
              <div className="w-full bg-black px-5 py-2 rounded text-white">
                <SpanButton
                  className="bg-white hover:bg-white text-black rounded-full"
                  variant="default"
                >{`${educator.experience}+ Years Exp.`}</SpanButton>
                <h3 className="text-lg font-bold">{educator.name}</h3>
                <p className="text-sm mt-1 font-medium">
                  {educator.qualification}
                </p>
              </div>
            </CardFooter>
          </Card>
        ))}

        <div className="text-2xl py-2">
          <div className="content-wrapper w-[356px] h-[99px]">
            <img src="#" alt="Educator" className="w-[59px] h-[82px] rounded-full object-cover" />
            <h1 className="text-2xl font-bold">Sanjay Sir</h1>
            <h3 className="text-red-400">Reasoning</h3>

            {/* Play Demo Button */}
            <button className="mt-2 flex items-center gap-2 px-3 py-1 bg-orange-600 hover:bg-amber-700 text-white text-sm font-medium rounded-md transition">
              <Play size={16} />
              Play Demo
            </button>
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl font-semibold">
              Experience & Expertise
            </h1>          
          </div>
           <hr/>
           <div>
            <h2 className="text-gray-500">5+ Years Teaching Experience</h2>
           </div>
           <div>
            <h2 className="text-gray-500">B.Tech From (AKTU) B.Ed Form CCS</h2>
           </div>
           <div>
            <h2 className="text-gray-500">Mentored 500K+ Students</h2>
           </div>
           <div>
            <p className="text-gray-500">
              CTET (Central Teacher Eligibility Test) Qualified, Railway NTPC Qualified, 
              Haryana Group D Qualified, UPSSSC PET Qualified, UP पुलिस Qualified.
            </p>
           </div>


        </div>
      </div>
    </section>
  );
};

export default EducatorsSection;
