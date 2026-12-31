"use client"

import { BsArrowDownRight } from "react-icons/bs";
import Link from "next/link";

const services = [
    {
        num: "01",
        title: "Web Development",
        description: 
            "Building fast, responsive websites using modern tools like Next.js, React, and Tailwind CSS. Focused on clean code and smooth user experiences.",
        href: "/contact"
    },
    {
        num: "02",
        title: "UI/UX Design",
        description: 
            "Designing intuitive, user-centered interfaces with Figma, from wireframes to polished prototypes. Balancing aesthetics with usability at every step.",
        href: "/contact"
    },
    {
        num: "03",
        title: "Graphic Design",
        description: 
            "Creating visually compelling graphics and branding materials using Photoshop and Canva. Turning ideas into designs that communicate clearly and creatively.",
        href: "/contact"
    },
    {
        num: "04",
        title: "SEO",
        description: 
            "Optimizing websites for better visibility and search rankings through on-page best practices. Helping content reach the right audience effectively.",
        href: "/contact"
    }
]

import { motion } from "framer-motion";

const Services = () => {
    return (
        <section className="min-h-[80vh] flex flex-col justify-center py-12 xl:py-0">
            <div className="mx-auto max-w-7xl px-4">
                <motion.div
                    initial={{opacity: 0}}
                    animate={{
                        opacity: 1,
                        transition: {delay: 1, duration: 0.3, ease: "easeIn"},
                    }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-[60px]"
                >
                    {services.map((service, index)=> {
                        return (
                            <div key={index} className="flex-1 flex flex-col justify-center gap-6 group">
                                {/* top */}
                                <div className="w-full flex justify-between items-center">
                                    <div className="text-5xl font-extrabold text-outline text-transparent">{service.num}</div>
                                    <Link href={service.href} className="w-[70px] h-[70px] rounded-full bg-white group-hover:bg-accent transition-all duration-500 flex justify-center items-center hover:-rotate-45">
                                        <BsArrowDownRight className="text-primary text-3xl" />
                                    </Link>
                                </div>
                                {/* title */}
                                <h2 className="text-[42px] font-bold leading-none text-white group-hover:text-accent transition-all duaration-500">{service.title}</h2>
                                {/* description */}
                                <p className="text-white/60">{service.description}</p>
                                {/* border */}
                                <div className="border-b border-white/20 w-full"></div>
                            </div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
};

export default Services