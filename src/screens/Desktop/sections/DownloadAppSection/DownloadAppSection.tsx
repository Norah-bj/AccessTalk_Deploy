import { DownloadIcon, HomeIcon } from "lucide-react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { FadeIn } from "../../../../components/animations/FadeIn";

// about us section

export const DownloadAppSection = (): JSX.Element => {
  return (
    <section id="about" className="scroll-mt-20 flex flex-col w-full items-start bg-white relative z-10">
      <div className="relative w-full h-[643px] bg-[#0b82a71a]">
        
        <FadeIn delay={0.4} duration={0.6} className="absolute w-[28.64%] top-[calc(50.00%_-_330px)] right-[86.22%] h-[425px]">
          <img
            className="w-full h-full"
            alt="Line"
            src="/line-2-2.svg"
            loading="lazy"
          />
        </FadeIn>

        <FadeIn delay={0.5} duration={0.6} className="absolute w-[24.62%] top-[calc(50.00%_-_65px)] left-[86.22%] h-[380px]">
          <img
            className="w-full h-full"
            alt="Line"
            src="/line-3-2.svg"
            loading="lazy"
          />
        </FadeIn>

        <FadeIn direction="down" delay={0} className="absolute top-[47px] left-[calc(50.00%_-_124px)]">
          <Badge
            variant="outline"
            className="inline-flex items-center gap-[23px] px-[51px] py-[17px] bg-[#ffffff1a] rounded-[50px] border border-solid border-[#1ab4cc] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]"
          >
            <HomeIcon className="w-6 h-6 text-[#1ab4cc]" />
            <span className="[font-family:'Roboto',Helvetica] font-medium text-[#1ab4cc] text-2xl text-center tracking-[0] leading-6 whitespace-nowrap">
              About Us
            </span>
          </Badge>
        </FadeIn>

        <FadeIn delay={0.3} duration={0.6} className="absolute top-[216px] left-[907px] w-[285px] h-[304px]">
          <img
            className="w-full h-full object-contain"
            alt="Phone mockups"
            src="/phones.webp"
            loading="lazy"
          />
        </FadeIn>

        <FadeIn direction="left" delay={0.2} className="absolute top-[141px] left-[193px] w-[283px]">
          <h2 className="[font-family:'Roboto',Helvetica] font-medium text-transparent text-[40px] tracking-[0] leading-10">
            <span className="text-black">Get to </span>
            <span className="text-[#1ab4cc]">Know</span>
            <span className="text-black"> Us</span>
          </h2>
        </FadeIn>

        <FadeIn direction="up" delay={0.4} className="absolute top-[242px] left-[193px] w-[592px]">
          <p className="[font-family:'Roboto',Helvetica] font-normal text-black tracking-[0] leading-6">
            <span className="font-medium leading-9 text-xl">AccessTalk</span>
            <span className="leading-9 text-xl">
              {" "}
              is an AI-powered voice assistant built to empower visually impaired
              individuals in Rwanda.
              <br />
              Our mission is to make smartphones more accessible, enabling users
              to call, text, and navigate using only their voice, even without
              internet access. We believe that technology should serve everyone,
              regardless of ability, language, or location.
            </span>
          </p>
        </FadeIn>

        <FadeIn direction="down" delay={0.1} className="absolute top-[calc(50.00%_+_194px)] left-[193px]">
        <a href="#download">
          <Button
            className="inline-flex items-center gap-[19px] px-[38px] py-6 bg-[#0000004c] rounded-[355.24px] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] hover:bg-[#00000066] h-auto"
            variant="ghost"
          >
            <span className="[font-family:'Roboto',Helvetica] font-medium text-black text-xl text-center tracking-[0] leading-5 whitespace-nowrap">
              Get our App
            </span>
            <DownloadIcon className="w-6 h-6 text-black" />
          </Button>
        </a>
        </FadeIn>
      </div>
    </section>
  );
};
