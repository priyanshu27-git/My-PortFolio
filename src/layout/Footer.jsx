import { FaLinkedin } from "react-icons/fa";

import {
  SiGithub,
  SiGmail,
} from "@icons-pack/react-simple-icons";

const socialLinks = [
  { icon: SiGithub, href: "https://github.com/priyanshu27-git", label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/priyanshusahu/", label: "LinkedIn" },
  { icon: SiGmail, href: "mailto:priyanshusahu2694@gmail.com", label: "Gmail" },
];

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-10 sm:py-12 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <a href="#" className="text-xl font-bold tracking-tight text-cyan-300">
              Designed By Priyanshu Sahu<span className="text-primary">.</span>
            </a>
            <p className="text-sm text-muted-foreground mt-2">
               Built with React , Javascript and Tailwind CSS
            </p>
            <p className="text-sm text-muted-foreground">
            © {currentYear} Priyanshu Sahu. All rights reserved.
          </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-2 inline-block text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};