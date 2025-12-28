import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

const features = [
  {
    type: "card-text",
    card: {
      images: [
        {
          src: "/rectangle-4291.png",
          alt: "Rectangle",
          className:
            "absolute top-[60px] left-0 w-[321px] h-[151px] rounded-[30px] object-cover",
        },
        {
          src: "/rectangle-4293.svg",
          alt: "Rectangle",
          className: "absolute top-[72px] left-[25px] w-[339px] h-[293px]",
        },
        {
          src: "/rectangle-4292.svg",
          alt: "Rectangle",
          className: "absolute top-[202px] left-[49px] w-[318px] h-[100px]",
        },
        {
          src: "/group-346-1.png",
          alt: "Group",
          className: "absolute top-0 left-px w-[341px] h-64",
        },
      ],
      overlay: {
        className:
          "absolute top-[168px] left-[69px] w-11 h-[19px] bg-[#d9d9d933] rounded-[20px] rotate-[-7.85deg]",
      },
      text: {
        content: "Muraho neza? Twe tumeze neza. Mwirirwe.",
        className:
          "absolute top-[245px] left-14 w-[304px] rotate-[-7.87deg] [font-family:'Roboto',Helvetica] font-medium text-white text-[15px] text-center tracking-[0] leading-[15px] whitespace-nowrap",
      },
    },
    text: {
      title: "Natural Kinyarwanda Voices / Ijwi Ry' Ikinyarwanda Risanzwe",
      description: "Read messages aloud...+ Soma ubutumwa mu ijwi...",
    },
  },
  {
    type: "text-card",
    text: {
      title:
        "Offline Kinyarwanda Recognition / Gukomeza Ikinyarwanda Nta Intaneti",
      description: "Tanga amabwiriza nka 'Hamagara John'...",
    },
    card: {
      phones: [
        {
          position: "absolute top-0 left-[143px]",
          rotation: "",
          images: [
            {
              src: "/digital-clock-midnight--1--1-7.png",
              alt: "Digital clock",
              className: "w-[11.68px] h-[11.68px] object-cover",
            },
            {
              src: "/wifi--1--1-7.png",
              alt: "Wifi",
              className:
                "mt-[2.2px] w-[7.38px] h-[7.38px] ml-[78.7px] object-cover",
            },
            {
              src: "/battery--1--1-7.png",
              alt: "Battery",
              className:
                "mt-[1.8px] w-[7.99px] h-[7.99px] ml-[3.4px] object-cover",
            },
            {
              src: "/create-amazing-mockups-3.png",
              alt: "Create amazing",
              className:
                "absolute top-px left-0.5 w-[120px] h-[249px] object-cover",
            },
            {
              src: "/line-4.png",
              alt: "Line",
              className:
                "absolute w-[86.43%] h-[28.67%] top-[16.32%] left-[4.20%]",
            },
            {
              src: "/group-8-2.png",
              alt: "Group",
              className: "absolute top-[99px] left-12 w-5 h-5",
            },
            {
              src: "/gear-fill.svg",
              alt: "Gear fill",
              className: "mt-[5.4px] w-[17.35px] h-[17.35px] ml-[5.4px]",
            },
            {
              src: "/group-95-2.png",
              alt: "Group",
              className: "w-[28.28px] h-[28.28px]",
            },
          ],
        },
        {
          position: "absolute top-[43px] left-[78px]",
          rotation: "rotate-[-52.38deg]",
          images: [
            {
              src: "/digital-clock-midnight--1--1-7.png",
              alt: "Digital clock",
              className: "absolute top-9 left-[17px] w-4 h-4 object-cover",
            },
            {
              src: "/wifi--1--1-7.png",
              alt: "Wifi",
              className:
                "absolute top-[-31px] left-[74px] w-2.5 h-2.5 object-cover",
            },
            {
              src: "/battery--1--1-7.png",
              alt: "Battery",
              className:
                "absolute -top-10 left-20 w-[11px] h-[11px] object-cover",
            },
            {
              src: "/create-amazing-mockups-3.png",
              alt: "Create amazing",
              className:
                "absolute top-[3px] left-[-72px] w-[270px] h-[247px] object-cover",
            },
            {
              src: "/line-5.png",
              alt: "Line",
              className:
                "absolute w-[75.29%] h-[86.50%] top-[-4.33%] left-[-5.08%]",
            },
            {
              src: "/group-8-3.png",
              alt: "Group",
              className: "absolute top-[75px] left-[83px] w-7 h-7",
            },
            {
              src: "/gear-fill-2.svg",
              alt: "Gear fill",
              className: "mt-[2.0px] w-[24.34px] h-[24.34px] ml-[1.8px]",
            },
            {
              src: "/group-95-3.png",
              alt: "Group",
              className: "mt-[-29.7px] w-[39.66px] h-[39.66px]",
            },
            {
              src: "/starlight-3.png",
              alt: "Starlight",
              className:
                "mt-0 h-[260.88px] ml-[-60.34%] w-[284.69px] mr-[-60.34%] flex-1 rotate-[52.38deg] object-cover",
            },
          ],
        },
      ],
    },
  },
  {
    type: "card-text",
    card: {
      image: "/icons-for-accessibility-1170x878-removebg-preview-1.png",
    },
    text: {
      title: "Accessible to Everyone / Yakoreshwa n'Abantu Bose",
      description: "Biroroshye kuyikoresha ...",
    },
  },
  {
    type: "text-card",
    text: {
      title: "Accessible on different devices.",
      description: "Igikoresho cyose waba ufite ...",
    },
    card: {
      image:
        "/20251002-1330-digital-device-mockups-remix-01k6jaww13fwtazes551x.png",
    },
  },
];

export const IntroductionSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-[34px] py-12">
      <Badge
        variant="outline"
        className="h-[58px] px-[51px] bg-[#ffffff1a] rounded-[50px] border border-solid border-[#1ab4cc] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] flex items-center gap-3"
      >
        <img className="w-6 h-6" alt="Tabler blocks" src="/tabler-blocks.svg" />
        <span className="[font-family:'Roboto',Helvetica] font-medium text-[#1ab4cc] text-2xl tracking-[0] leading-6 whitespace-nowrap">
          Features
        </span>
      </Badge>

      <h2 className="[font-family:'Roboto',Helvetica] font-medium text-[40px] text-center tracking-[0] leading-10">
        <span className="text-white">Introducing Our </span>
        <span className="text-[#1ab4cc]">Features</span>
      </h2>

      <div className="flex flex-col items-center gap-10 w-full max-w-[942px]">
        <div className="flex items-center justify-center gap-[132px] w-full">
          <Card className="w-[448px] h-[341px] bg-[#ffffff1a] rounded-[50px] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] border-0">
            <CardContent className="relative p-0 w-full h-full">
              <div className="relative top-[-11px] left-10 w-[371px] h-[364px]">
                <img
                  className="absolute top-[60px] left-0 w-[321px] h-[151px] rounded-[30px] object-cover"
                  alt="Rectangle"
                  src="/rectangle-4291.png"
                />
                <div className="absolute top-[168px] left-[69px] w-11 h-[19px] bg-[#d9d9d933] rounded-[20px] rotate-[-7.85deg]" />
                <img
                  className="absolute top-[72px] left-[25px] w-[339px] h-[293px]"
                  alt="Rectangle"
                  src="/rectangle-4293.svg"
                />
                <img
                  className="absolute top-[202px] left-[49px] w-[318px] h-[100px]"
                  alt="Rectangle"
                  src="/rectangle-4292.svg"
                />
                <img
                  className="absolute top-0 left-px w-[341px] h-64"
                  alt="Group"
                  src="/group-346-1.png"
                />
                <div className="absolute top-[245px] left-14 w-[304px] rotate-[-7.87deg] [font-family:'Roboto',Helvetica] font-medium text-white text-[15px] text-center tracking-[0] leading-[15px] whitespace-nowrap">
                  Muraho neza? Twe tumeze neza. Mwirirwe.
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="w-[358px]">
            <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-[32px] tracking-[0] leading-8 mb-[40px]">
              Natural Kinyarwanda Voices / Ijwi Ry&#39; Ikinyarwanda Risanzwe
            </h3>
            <p className="[font-family:'Roboto',Helvetica] font-normal text-white text-xl tracking-[0] leading-5">
              Read messages aloud...+ Soma ubutumwa mu ijwi...
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-[100px] w-full">
          <div className="w-[396px]">
            <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-[32px] tracking-[0] leading-8 mb-[50px]">
              Offline Kinyarwanda Recognition / Gukomeza Ikinyarwanda Nta
              Intaneti
            </h3>
            <p className="[font-family:'Roboto',Helvetica] font-normal text-white text-xl tracking-[0] leading-5">
              Tanga amabwiriza nka &#39;Hamagara John&#39;...
            </p>
          </div>

          <Card className="w-[448px] h-[341px] bg-[#ffffff1a] rounded-[50px] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] border-0">
            <CardContent className="relative p-0 w-full h-full overflow-hidden">
              <div className="relative top-[19px] left-[82px] w-[285px] h-[304px]">
                <img
                  className="w-full h-full object-contain"
                  alt="Phone mockups"
                  src="/phones.png"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex items-center justify-center gap-[109px] w-full">
          <Card className="w-[448px] h-[341px] bg-[#ffffff1a] rounded-[50px] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] border-0">
            <CardContent className="relative p-0 w-full h-full flex items-center justify-center">
              <img
                className="w-[312px] h-[234px] object-cover"
                alt="Icons for"
                src="/icons-for-accessibility-1170x878-removebg-preview-1.png"
              />
            </CardContent>
          </Card>

          <div className="w-[380px]">
            <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-[32px] tracking-[0] leading-8 mb-[44px]">
              Accessible to Everyone / Yakoreshwa n&apos;Abantu Bose
            </h3>
            <p className="[font-family:'Roboto',Helvetica] font-normal text-white text-xl tracking-[0] leading-5">
              Biroroshye kuyikoresha ...
            </p>
          </div>
        </div>

        <div className="flex items-center gap-[116px] w-full">
          <div className="w-[380px]">
            <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-[32px] tracking-[0] leading-8 mb-6">
              Accessible on different devices.
            </h3>
            <p
              className="[font-family:'Roboto',Helvetica] font
-normal text-white text-xl tracking-[0] leading-5"
            >
              Igikoresho cyose waba ufite ...
            </p>
          </div>

          <Card className="w-[448px] h-[341px] bg-[#ffffff1a] rounded-[50px] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] border-0">
            <CardContent className="relative p-0 w-full h-full flex items-center justify-center">
              <img
                className="w-[351px] h-[311px] object-cover"
                alt="Element"
                src="/20251002-1330-digital-device-mockups-remix-01k6jaww13fwtazes551x.png"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
