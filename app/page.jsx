"use client"

import { Button } from "@/components/ui/button";
import { FiDownload } from "react-icons/fi";
import { TypeAnimation } from "react-type-animation";
//components
import Socials from "@/components/Socials";
import Photo from "@/components/Photo";
import Stats from "@/components/Stats";

const Home = () => {
  return (
    <section className="h-full">
      <div className="max-w-7xl mx-auto px-4 h-full">
        <div className="flex flex-col xl:flex-row items-center justify-between xl:pt-8 xl:pb-24">
          {/* text */}
          <div className="text-center xl:text-left order-2 xl:order-none">
            {/*<span className="text-xl">Software Developer</span>*/}
            <TypeAnimation
                sequence={[
                  "Software & Web Developer",
                  2000,
                  "Graphic Designer",
                  2000,
                  "UI/UX Designer",
                  2000,
                  "IT Undergraduate",
                  2000,
                ]}
                speed={60}
                repeat={Infinity}
                cursor={true}
                wrapper="span"
                className="text-xl"
            />
            <h1 className="h1 mb-6">
              Hello I'm <br/> <span className="text-accent">Ravindu Gunarathne</span>
            </h1>
            <p className="max-w-[500px] mb-9 text-white/80">
              I excel at crafting elegant digital experiences & I am proficient
              in various programming langueges and technologies.
            </p>
            {/* buttonns and socials */}
            <div className="flex flex-col xl:flex-row items-center gap-8">
              <a href="/assets/Ravindu-Sasanka-Resume.pdf" download="Ravindu_Sasanka_CV.pdf">
                <Button variant="outline" size="lg" className="uppercase flex items-center gap-2">
                  <span>Download CV </span>
                  <FiDownload className="text-xl" />
                </Button>
              </a>
              <div className="mb-8 xl:mb-0">
                <Socials 
                  containerStyles="flex gap-6" 
                  iconStyles="w-9 h-9 border border-accent rounded-full flex justify-center items-center 
                  text-accent text-base hover:bg-accent hover:text-primary hover:transition-all duration-500" 
                />
              </div>
            </div>
          </div>
          {/* photo */}
          <div className="order-1 xl:order-none mb-8 xl:mb-0">
            <Photo />
          </div>
        </div>
      </div>
      <Stats />
    </section>
  );
};

export default Home