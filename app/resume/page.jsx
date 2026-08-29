"use client";

import { FaHtml5, FaCss3, FaJs, FaReact, FaFigma, FaPython, FaJava, FaBootstrap } from "react-icons/fa6";
import { SiTailwindcss, SiNextdotjs } from "react-icons/si";
import CanvaIcon from "@/components/icons/CanvaIcon";
import PhotoshopIcon from "@/components/icons/PhotoshopIcon";
import { li, title } from "framer-motion/client";

// about data
const about = {
  title: 'About me',
  description: "A dedicated Software Engineering undergraduate seeking opportunities to apply my skills and grow through real-world experience",
  info: [
    {
      fieldName: "Name",
      fieldValue: "Ravindu Gunarathne"
    },
    {
      fieldName: "Phone",
      fieldValue: "(+94) 76 260 1206"
    },
    {
      fieldName: "E-mail",
      fieldValue: "sasankar753@gmail.com"
    },
    {
      fieldName: "Nationality",
      fieldValue: "Sri Lankan"
    },
    {
      fieldName: "Freelance",
      fieldValue: "Available"
    },
    {
      fieldName: "Langueges",
      fieldValue: "English, Sinhala"
    },
  ],
};

// experience data
const experience = {
  icon: '/',
  title: 'Work Experience',
  description: "Practical, hands-on experience across different industries that has shaped my professional discipline, adaptability, and overall work ethic.",
  items: [
    {
      company: "Commercial bank of Ceylon PLC",
      position: "Banking Trainee",
      duration: "Aug 2023 - Feb 2025",
    },
    {
      company: "Colour Vision Colour Lab",
      position: "Graphic Designer",
      duration: "Oct 2021 - Mar 2023",
    },
  ],
};

// education data
const education = {
  icon: '/',
  title: 'Education & Certificates',
  description: "A strong academic foundation built through continuous learning, structured coursework, and a genuine commitment to skill development.",
  items: [
    {
      institute: "NSBM Green University",
      programme: "BSc(Hons) in Software Engineering (UG)",
      duration: "2025 - Present",
    },
    {
      institute: "CODL, University of Moratuwa",
      programme: "CERTIFICATION | Web Design for Beginners | Python for Beginners",
      duration: "2022",
    },
    {
      institute: "Taxila Central College",
      programme: "GCE A/L Examinaion | Physical Science",
      duration: "2021 - 22",
    },
    {
      institute: "Taxila Central College",
      programme: "GCE O/L Examinaion",
      duration: "2018",
    },
  ]
}

// skills data
const skills = {
  title: "My Skills",
  description: "A versatile technical toolkit developed through consistent practice, designed to take projects confidently from concept to execution.",
  skillList: [
    {
      icon: <FaHtml5 />,
      name: "HTML5",
    },
    {
      icon: <FaCss3 />,
      name: "CSS3",
    },
    {
      icon: <FaJs />,
      name: "JavaScript",
    },
    {
      icon: <FaReact />,
      name: "React.js",
    },
    {
      icon: <SiNextdotjs />,
      name: "Next.js",
    },
    {
      icon: <FaBootstrap />,
      name: "Bootstrap",
    },
    {
      icon: <SiTailwindcss />,
      name: "Tailwind.css",
    },
    {
      icon: <FaJava />,
      name: "Java",
    },
    {
      icon: <FaPython />,
      name: "Python",
    },
    {
      icon: <FaFigma />,
      name: "Figma",
    },
    {
      icon: <PhotoshopIcon />,
      name: "Photoshop",
    },
    {
      icon: <CanvaIcon />,
      name: "Canva",
    },
  ],
};

// volunteering data
const volunteering = {
  icon: '/',
  title: 'Volunteering',
  description: "Leading the Rotaract Club of Colombo MidCity has strengthened my leadership, teamwork, and organizational skills.",
  items: [
    {
      company: "Rotaract Club of Colombo MidCity",
      position: "Immediate Past President", // update to when term transitions
      duration: "RI Year 2026 - 2027", // adjust to actual term dates
    },
    {
      company: "Rotaract Club of Colombo MidCity",
      position: "President", // update to when term transitions
      duration: "RI Year 2025 - 2026", // adjust to actual term dates
    },
    {
      company: "Rotaract Club of Colombo MidCity",
      position: "Sports & Recretional Director", // update to when term transitions
      duration: "RI Year 2024 - 2025", // adjust to actual term dates
    },
    {
      company: "Rotaract Club of Colombo MidCity",
      position: "Public Relation Director", // update to when term transitions
      duration: "RI Year 2023 - 2024", // adjust to actual term dates
    },
    {
      company: "Rotaract Club of Colombo MidCity",
      position: "Active Member", // update to when term transitions
      duration: "Since 2021", // adjust to actual term dates
    },
    // add more roles/events here if you'd like, e.g. past positions or key projects
  ],
};

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

import { ScrollArea } from "@/components/ui/scroll-area";
import { motion } from "framer-motion";

const Resume = () => {
  return (
    <motion.div 
      initial={{opacity: 0}} 
      animate={{
        opacity: 1, 
        transition: {delay: 1, duration: 0.3, ease: 'easeIn'},
      }}
      className="min-h-[80vh] flex items-center justify-center py-12 xl:py-0"
    >
      <div className="mx-auto w-full max-w-7xl px-4 h-full">
        <Tabs defaultValue="experience" className="flex flex-col xl:flex-row gap-[60px]">
          <TabsList className="flex flex-col w-full max-w-[380px] mx-auto xl:mx-0 gap-6">
            <TabsTrigger value="about">About me</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="volunteering">Volunteering</TabsTrigger>
          </TabsList>

          {/* content */}
          <div className="h-[70vh] w-full">
            {/* experience */}
            <TabsContent value="about" className="w-full text-center xl:text-left">
              <div className="flex flex-col gap-[30px]">
                <h3 className="text-4xl font-bold">{about.title}</h3>
                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{about.description}</p>
                <ul className="grid grid-cols-1 xl:grid-cols-2 gap-y-6 max-w-[680px] mx-auto xl:mx-0">
                  {about.info.map((item, index)=> {
                    return (
                      <li key={index} className="flex items-center justify-center xl:justify-start gap-4">
                        <span className="text-white/60">{item.fieldName}</span>
                        <span className="text-xl">{item.fieldValue}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </TabsContent>
            <TabsContent value="education" className="w-full">
              <div className="flex flex-col gap-[30px] text-center xl:text-left">
                <h3 className="text-4xl font-bold">{education.title}</h3>
                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{education.description}</p>
                <ScrollArea className="h-[400px]">
                  <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                    {education.items.map((item, index)=> {
                      return (
                        <li 
                          key={index}
                          className="bg-[#232329] h-[184px] py-6 px-10 rounded-xl flex flex-col justify-center items-center lg:items-start gap-1"
                        >
                          <span className="text-accent">{item.duration}</span>
                          <h3 className="text-xl max-w-[380px] min-h-[60px] text-center lg:text-left">
                            {item.programme}
                          </h3>
                          <div className="flex items-center gap-3">
                            {/* dot */}
                            <span className="w-[6px] h-[6px] rounded-full bg-accent"></span>
                            <p className="text-white/65">{item.institute}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </ScrollArea>
              </div>
            </TabsContent>
            <TabsContent value="experience" className="w-full">
              <div className="flex flex-col gap-[30px] text-center xl:text-left">
                <h3 className="text-4xl font-bold">{experience.title}</h3>
                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{experience.description}</p>
                <ScrollArea className="h-[380px]">
                  <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                    {experience.items.map((item, index)=> {
                      return (
                        <li 
                          key={index}
                          className="bg-[#232329] h-[184px] py-6 px-10 rounded-xl flex flex-col justify-center items-center lg:items-start gap-1"
                        >
                          <span className="text-accent">{item.duration}</span>
                          <h3 className="text-xl max-w-[380px] min-h-[60px] text-center lg:text-left">
                            {item.position}
                          </h3>
                          <div className="flex items-center gap-3">
                            {/* dot */}
                            <span className="w-[6px] h-[6px] rounded-full bg-accent"></span>
                            <p className="text-white/65">{item.company}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </ScrollArea>
              </div>
            </TabsContent>
            <TabsContent value="skills" className="w-full h-full">
              <div className="flex flex-col gap-[30px] text-center xl:text-left">
                <div className="flex flex-col gap-[30px]">
                  <h3 className="text-4xl font-bold">{skills.title}</h3>
                  <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{skills.description}</p>
                </div>
                <ScrollArea className="h-[350px]">
                  <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 xl:gap-[30px]">
                    {skills.skillList.map((skill, index) => {
                      return (
                        <li key={index}>
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger className="w-full h-[150px] bg-[#232329] rounded-xl flex justify-center items-center group">
                                <div className="text-6xl group-hover:text-accent transition-all duration-300">
                                  {skill.icon}
                                </div>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="capitalize">{skill.name}</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </li>
                      );
                    })}
                  </ul>
                </ScrollArea>
              </div>
            </TabsContent>
            <TabsContent value="volunteering" className="w-full">
              <div className="flex flex-col gap-[30px] text-center xl:text-left">
                <h3 className="text-4xl font-bold">{volunteering.title}</h3>
                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{volunteering.description}</p>
                <ScrollArea className="h-[400px]">
                  <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                    {volunteering.items.map((item, index) => {
                      return (
                        <li 
                          key={index}
                          className="bg-[#232329] h-[184px] py-6 px-10 rounded-xl flex flex-col justify-center items-center lg:items-start gap-1"
                        >
                          <span className="text-accent">{item.duration}</span>
                          <h3 className="text-xl max-w-[380px] min-h-[60px] text-center lg:text-left">
                            {item.position}
                          </h3>
                          <div className="flex items-center gap-3">
                            <span className="w-[6px] h-[6px] rounded-full bg-accent"></span>
                            <p className="text-white/65">{item.company}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </ScrollArea>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div> 
    </motion.div>
  );
};

export default Resume