import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";
import { TypewriterText } from "../../../../components/animations/TypewriterText";

// features section

export const IntroductionSection = (): JSX.Element => {
  return (
    <section id="features" className="scroll-mt-20 flex flex-col w-full items-center gap-[34px] py-12 relative overflow-hidden">
      <img
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[708px] h-[2000px] pointer-events-none opacity-50"
        alt="Background Frame"
        src="/frame-1116606618.svg"
      />
      
      <Badge
        variant="outline"
        className="relative z-10 h-[58px] px-[51px] bg-[#ffffff1a] rounded-[50px] border border-solid border-[#1ab4cc] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] flex items-center gap-3"
      >
        <img className="w-6 h-6" alt="Tabler blocks" src="/tabler-blocks.svg" />
        <span className="[font-family:'Roboto',Helvetica] font-medium text-[#1ab4cc] text-2xl tracking-[0] leading-6 whitespace-nowrap">
          Features
        </span>
      </Badge>

      <h2 className="relative z-10 [font-family:'Roboto',Helvetica] font-medium text-[40px] text-center tracking-[0] leading-10">
        <span className="text-white">Introducing Our </span>
        <span className="text-[#1ab4cc]">Features</span>
      </h2>

      <div className="relative z-10 flex flex-col items-center gap-10 w-full max-w-[942px] px-4">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-[132px] w-full">
          <Card className="w-full max-w-[448px] h-[341px] bg-[#ffffff1a] rounded-[50px] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] border-0">
            <CardContent className="relative p-0 w-full h-full flex items-center justify-center">
              <img
                className="w-full h-full object-contain"
                alt="Natural Kinyarwanda Voices"
                src="/murahoneza.webp"
                loading="lazy"
              />
            </CardContent>
          </Card>

          <div className="w-full lg:w-[358px] text-center lg:text-left">
            <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-[24px] lg:text-[32px] tracking-[0] leading-8 mb-[20px] lg:mb-[40px]">
              Natural Kinyarwanda Voices / Ijwi Ry&#39; Ikinyarwanda Risanzwe
            </h3>
            <TypewriterText
              className="[font-family:'Roboto',Helvetica] font-normal text-white text-xl tracking-[0] leading-5"
              text="Soma ubutumwa mu ijwi..."
              delay={0.2}
            />
          </div>
        </div>

        <div className="flex flex-col-reverse lg:flex-row items-center justify-center gap-10 lg:gap-[100px] w-full">
          <div className="w-full lg:w-[396px] text-center lg:text-left">
            <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-[24px] lg:text-[32px] tracking-[0] leading-8 mb-[20px] lg:mb-[50px]">
              Offline Kinyarwanda Recognition / Gukomeza Ikinyarwanda Nta
              Intaneti
            </h3>
            <TypewriterText
              className="[font-family:'Roboto',Helvetica] font-normal text-white text-xl tracking-[0] leading-5"
              text="Tanga amabwiriza nka 'Hamagara John'..."
              delay={0.2}
            />
          </div>

          <Card className="w-full max-w-[448px] h-[341px] bg-[#ffffff1a] rounded-[50px] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] border-0">
            <CardContent className="relative p-0 w-full h-full overflow-hidden flex items-center justify-center">
              <div className="relative w-full h-full max-w-[285px] max-h-[304px]">
                <img
                  className="w-full h-full object-contain"
                  alt="Phone mockups"
                  src="/phones.webp"
                  loading="lazy"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-[109px] w-full">
          <Card className="w-full max-w-[448px] h-[341px] bg-[#ffffff1a] rounded-[50px] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] border-0">
            <CardContent className="relative p-0 w-full h-full flex items-center justify-center">
              <img
                className="w-full h-full object-contain max-w-[312px] max-h-[234px]"
                alt="Icons for"
                src="/blueone.webp"
                loading="lazy"
              />
            </CardContent>
          </Card>

          <div className="w-full text-center lg:text-left">
            <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-[24px] lg:text-[32px] tracking-[0] leading-8 mb-[20px] lg:mb-[44px]">
              Accessible to Everyone / Yakoreshwa n&apos;Abantu Bose
            </h3>
            <TypewriterText
              className="[font-family:'Roboto',Helvetica] font-normal text-white text-xl tracking-[0] leading-5"
              text="Biroroshye kuyikoresha ..."
              delay={0.2}
            />
          </div>
        </div>

        <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-[116px] w-full">
          <div className="w-full text-center lg:text-left">
            <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-[24px] lg:text-[32px] tracking-[0] leading-8 mb-6">
              Accessible on all devices. / Ishobora gukoreshwa ahantu hatandukanye
            </h3>
            <TypewriterText
              className="[font-family:'Roboto',Helvetica] font-normal text-white text-xl tracking-[0] leading-5"
              text="Igikoresho cyose waba ufite ..."
              delay={0.2}
            />
          </div>

          <Card className="w-full max-w-[448px] h-[341px] bg-[#ffffff1a] rounded-[50px] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] border-0">
            <CardContent className="relative p-0 w-full h-full flex items-center justify-center">
              <img
                className="w-full h-full object-contain max-w-[351px] max-h-[311px]"
                alt="Element"
                src="/20251002-1330-digital-device-mockups-remix-01k6jaww13fwtazes551x.webp"
                loading="lazy"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
