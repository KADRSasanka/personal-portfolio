import Link from "next/link";

import { FaGithub, FaLinkedinIn, FaInstagram, FaFacebook } from "react-icons/fa6";

const socials = [
    {icon: <FaGithub />, path: "https://github.com/KADRSasanka"},
    {icon: <FaLinkedinIn />, path: "https://www.linkedin.com/in/ravindu-gunarathne-34b993323/"},
    {icon: <FaInstagram />, path: "https://www.instagram.com/ravi_sasanka__/"},
    {icon: <FaFacebook />, path: "https://www.facebook.com/ravindugunarathne1216"},
]

const Socials = ({containerStyles, iconStyles}) => {
  return (
    <div className={containerStyles}>
        {socials.map((item, index) => {
            return (
                <Link key={index} href={item.path} className={iconStyles}>
                    {item.icon}
                </Link>
            );
        })}
    </div>
  );
};

export default Socials
