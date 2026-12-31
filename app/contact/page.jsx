"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const info = [
  {
    icon: <FaPhoneAlt />,
    title: "Phone",
    description: "(+94)76 260 1206",
  },
  {
    icon: <FaEnvelope />,
    title: "Email",
    description: "sasankar753@gmail.com",
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "Address",
    description: "No.344/22,\nLesly Gunawardhena Mawatha, \nWalana,\nPanadura.\nSri Lanka.",
  },
]

import { motion } from "framer-motion";
import { li } from "framer-motion/client";

const Contact = () => {
  const [status, setStatus] = useState("");
  const [formKey, setFormKey] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", "58e98e02-06f9-4a23-9a35-108f6b4d1dfa");
    setStatus("Sending...");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
      const data = await res.json();
      if (!data.success) throw new Error();
      setStatus("Message sent. Thank you!");
      setFormKey((k) => k + 1); // clears the form
    } catch {
      setStatus("Message not sent. Please email me directly.");
    }
  };
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 1.9, duration: 0.3, ease: "easeIn" } }}
      className="py-6"
    >
      <div className="max-w-7xl mx-auto px-4 h-full">
        <div className="flex flex-col xl:flex-row gap-[30px]">
          {/* form */}
          <div className="xl:w-[54%] order-2 xl:order-none">
            <form key={formKey} onSubmit={handleSubmit} className="flex flex-col gap-6 p-10 glass rounded-xl">
              <h3 className="text-4xl text-accent">Let's work together</h3>
              <p className="text-white/60">Have an idea or project in mind? I'd love to connect, discuss the details, and explore how we can work together.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input type="text" name="first_name" placeholder="First Name" required />
                <Input type="text" name="last_name" placeholder="Last Name" required />
                <Input type="email" name="email" placeholder="Email Address" required />
                <Input type="tel" name="phone" placeholder="Contact Number" />
              </div>
              <Select name="service">
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a Service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Select a Service</SelectLabel>
                    {["Web Development", "UI/UX Design", "Graphic Design", "SEO", "Other"].map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              <Textarea name="message" className="h-[200px]" placeholder="Type your message here..." required />
              <Button type="submit" size="md" className="max-w-40" disabled={status === "Sending..."}>Send message</Button>
              <p role="status" className="text-accent">{status}</p>
            </form>
          </div>
          {/* info */}
          <div className="flex-1 flex items-center xl:justify-end order-1 xl:order-none mb-8 xl:mb-0">
            <ul className="flex flex-col gap-10">
              {info.map((item, index) => {
                return (
                  <li key={index} className="flex items-center gap-6">
                    <div className="w-[52px] h-[52px] xl:w-[72px] xl:h-[72px] bg-[#27272c] text-accent rounded-md flex items-center justify-center">
                      <div className="text-[28px]">{item.icon}</div>
                    </div>
                    <div className="flex-1">
                      <p className="text-white/60">{item.title}</p>
                      <h3 className="text-xl whitespace-pre-line">{item.description}</h3>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact