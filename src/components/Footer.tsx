import { useState } from "react";
import ingeneoLogo from "@/assets/ingeneo.png";
import { Facebook, Instagram, Music2, Youtube } from "lucide-react";

export const Footer = () => {
  const [showSocial, setShowSocial] = useState(false);

  const socialLinks = [
    {
      name: "Facebook",
      icon: Facebook,
      url: "https://facebook.com/ingeneotechs",
      color: "hover:text-[#1877F2]"
    },
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://instagram.com/ingeneotechs/",
      color: "hover:text-[#E4405F]"
    },
    {
      name: "TikTok",
      icon: Music2,
      url: "https://tiktok.com/@ingeneotechs",
      color: "hover:text-[#000000] dark:hover:text-[#69C9D0]"
    },
    {
      name: "YouTube",
      icon: Youtube,
      url: "https://youtube.com/@IngeneoTechs",
      color: "hover:text-[#FF0000]"
    }
  ];

  return (
    <footer className="fixed bottom-8 right-8 z-50">
      <div 
        className="relative"
        onMouseEnter={() => setShowSocial(true)}
        onMouseLeave={() => setShowSocial(false)}
      >
        {/* Social Media Icons - shown on hover */}
        {showSocial && (
          <div 
            className="absolute bottom-full right-0 mb-2 pb-2 flex flex-col gap-2 animate-fade-in"
            onMouseEnter={() => setShowSocial(true)}
            onMouseLeave={() => setShowSocial(false)}
          >
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`bg-card/95 backdrop-blur-sm border border-border/50 p-2.5 rounded-lg shadow-elegant transition-all duration-300 ${social.color} hover:scale-110 hover:shadow-glow`}
                  title={social.url}
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        )}

        {/* Main Logo and Text */}
        <div className="flex items-center gap-3 bg-card/80 backdrop-blur-sm border border-border/50 px-4 py-3 rounded-2xl shadow-elegant cursor-pointer transition-all duration-300 hover:shadow-glow">
          <img
            src={ingeneoLogo}
            alt="Ingeneo"
            className="h-10 w-auto object-contain"
          />
          <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Techs
          </span>
        </div>
      </div>
    </footer>
  );
};