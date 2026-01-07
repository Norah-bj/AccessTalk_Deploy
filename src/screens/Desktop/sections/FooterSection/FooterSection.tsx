import { Button } from "../../../../components/ui/button";
import { Separator } from "../../../../components/ui/separator";
import { Linkedin, Instagram, Youtube } from "lucide-react";

//footer section

// Custom X (Twitter) Icon
const XIcon = ({ className }: { className?: string }) => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    className={className}
  >
    <title>X</title>
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

const companyLinks = [
  { label: "About Us", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "Testimonies", href: "#reviews" },
  { label: "Contact Us", href: "#contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms and Conditions", href: "#" },
  { label: "Cookies", href: "#" },
];

const supportLinks = [
  { label: "Help Center", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Developer's API", href: "#" },
  { label: "Sitemap", href: "#" },
];

const footerBottomLinks = [
  { label: "© AccessTalk 2025", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Privacy", href: "#" },
  { label: "Data Controls", href: "#" },
];

const socialLinks = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: XIcon, href: "#", label: "X (Twitter)" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="flex flex-col w-full items-center">
      <div className="w-full rounded-[40px]">
        <div className="w-full max-w-[1138px] mx-auto pt-20 pb-0 px-4">
          <div className="grid grid-cols-1 min-[600px]:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-x-8 gap-y-12 lg:gap-8 mb-16">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4 h-[50px]">
                <img
                  className="w-[50px] h-[50px]"
                  alt="AccessTalk Logo"
                  src="/group-342-1.webp"
                  loading="lazy"
                />
                <div className="[font-family:'Roboto',Helvetica] font-medium text-3xl leading-[30px] whitespace-nowrap">
                  <span className="text-white">Access</span>
                  <span className="text-[#1ab4cc]">Talk</span>
                </div>
              </div>

              <p className="[font-family:'Figtree',Helvetica] font-bold text-[#f9f6ff] text-[28px] tracking-[-0.56px] leading-7">
                Think it, speak it, it is done.
              </p>

              <a href="#download">
                <Button className="w-fit bg-[#1ab4cc] hover:bg-[#1ab4cc]/90 rounded-[800px] shadow-[0px_27px_96px_transparent,0px_24px_61px_#886dc208,0px_15px_15px_#886dc22b,0px_8px_4px_#886dc205] px-6 py-4 h-[46px]">
                  <span className="[font-family:'Figtree',Helvetica] font-semibold text-[#191521] text-sm">
                    Download for free
                  </span>
                </Button>
              </a>
            </div>

            <nav className="flex flex-col gap-4">
              <h3 className="[font-family:'Figtree',Helvetica] font-bold text-[#f9f6ff] text-2xl tracking-[-0.48px] leading-[31.9px] mb-[15.9px]">
                Company
              </h3>
              {companyLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="[font-family:'Figtree',Helvetica] font-medium text-[#f9f6ff] text-lg leading-[27px] hover:text-[#1ab4cc] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <nav className="flex flex-col gap-4">
              <h3 className="[font-family:'Figtree',Helvetica] font-bold text-[#f9f6ff] text-2xl tracking-[-0.48px] leading-[31.9px] mb-[15.9px]">
                Legal
              </h3>
              {legalLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="[font-family:'Figtree',Helvetica] font-medium text-[#f9f6ff] text-lg leading-[27px] hover:text-[#1ab4cc] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <nav className="flex flex-col gap-4">
              <h3 className="[font-family:'Figtree',Helvetica] font-bold text-[#f9f6ff] text-2xl tracking-[-0.48px] leading-[31.9px] mb-[15.9px]">
                Support
              </h3>
              {supportLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="[font-family:'Figtree',Helvetica] font-medium text-[#f9f6ff] text-lg leading-[27px] hover:text-[#1ab4cc] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>

      <div className="w-full max-w-[1138px] mx-auto px-4">
        <Separator className="bg-[#f5f5f566] mb-6" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-4">
          <div className="flex flex-wrap items-center gap-6">
            {footerBottomLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="[font-family:'Figtree',Helvetica] font-semibold text-[#1ab4cc] text-base tracking-[-0.32px] leading-6 hover:underline"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1ab4cc] hover:text-[#1ab4cc]/80 transition-colors"
                aria-label={label}
              >
                <Icon className="w-6 h-6" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
