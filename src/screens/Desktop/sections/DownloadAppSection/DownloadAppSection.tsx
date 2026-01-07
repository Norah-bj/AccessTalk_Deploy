import { DownloadIcon, HomeIcon } from "lucide-react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { FadeIn } from "../../../../components/animations/FadeIn";

// about us section

export const DownloadAppSection = (): JSX.Element => {
  return (
    <section id="about" className="scroll-mt-20 flex flex-col w-full items-start bg-white relative z-10 overflow-hidden">
      <div className="relative w-full py-8 lg:py-12 px-12 lg:px-28 bg-[#0b82a71a]">
        
        {/* Background Lines - Hidden on mobile */}
        <FadeIn delay={0.4} duration={0.6} className="hidden lg:block absolute w-[28.64%] top-[calc(50.00%_-_330px)] right-[86.22%] h-[425px]">
          <img
            className="w-full h-full"
            alt="Line"
            src="/line-2-2.svg"
            loading="lazy"
          />
        </FadeIn>

        <FadeIn delay={0.5} duration={0.6} className="hidden lg:block absolute w-[24.62%] top-[calc(50.00%_-_65px)] left-[86.22%] h-[380px]">
          <img
            className="w-full h-full"
            alt="Line"
            src="/line-3-2.svg"
            loading="lazy"
          />
        </FadeIn>

        {/* Main Content Container */}
        <div className="container mx-auto px-4 max-w-[1200px]">
          {/* Badge */}
          <FadeIn direction="down" delay={0} className="flex justify-center mb-8 lg:mb-12">
            <Badge
              variant="outline"
              className="inline-flex items-center gap-4 lg:gap-[23px] px-8 lg:px-[51px] py-3 lg:py-[17px] bg-[#ffffff1a] rounded-[50px] border border-solid border-[#1ab4cc] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]"
            >
              <HomeIcon className="w-5 h-5 lg:w-6 lg:h-6 text-[#1ab4cc]" />
              <span className="[font-family:'Roboto',Helvetica] font-medium text-[#1ab4cc] text-lg lg:text-2xl text-center tracking-[0] leading-6 whitespace-nowrap">
                About Us
              </span>
            </Badge>
          </FadeIn>

          {/* Content Grid - Stacks on mobile, side-by-side on desktop */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-4 lg:px-12">
            
            {/* Text Content */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left w-full lg:w-1/2 order-2 lg:order-1">
              <FadeIn direction="left" delay={0.2} className="mb-6">
                <h2 className="[font-family:'Roboto',Helvetica] font-medium text-transparent text-[32px] lg:text-[40px] tracking-[0] leading-tight lg:leading-10">
                  <span className="text-black">Get to </span>
                  <span className="text-[#1ab4cc]">Know</span>
                  <span className="text-black"> Us</span>
                </h2>
              </FadeIn>

              <FadeIn direction="up" delay={0.4} className="mb-8 max-w-[592px]">
                <p className="[font-family:'Roboto',Helvetica] font-normal text-black tracking-[0] leading-6">
                  <span className="font-medium leading-9 text-lg lg:text-xl">AccessTalk</span>
                  <span className="leading-9 text-lg lg:text-xl">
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

              <FadeIn direction="down" delay={0.1}>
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

            {/* Phone Image */}
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-end order-2 lg:order-2">
              <FadeIn delay={0.3} duration={0.6} className="w-full max-w-[285px] lg:max-w-none lg:w-[285px] h-auto lg:h-[304px]">
                <img
                  className="w-full h-full object-contain"
                  alt="Phone mockups"
                  src="/phones.webp"
                  loading="lazy"
                />
              </FadeIn>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
