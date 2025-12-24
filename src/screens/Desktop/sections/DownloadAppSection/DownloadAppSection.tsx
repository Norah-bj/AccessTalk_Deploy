import { DownloadIcon, HomeIcon } from "lucide-react";
import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";

export const DownloadAppSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-start bg-white">
      <div className="relative w-full h-[743px] bg-[#0b82a71a]">
        <img
          className="absolute w-[28.64%] top-[calc(50.00%_-_372px)] left-0 h-[425px]"
          alt="Line"
          src="/line-2-2.svg"
        />

        <img
          className="absolute w-[24.62%] top-[50.00%] left-[86.22%] h-[370px]"
          alt="Line"
          src="/line-3-2.svg"
        />

        <Badge
          variant="outline"
          className="inline-flex items-center gap-[23px] px-[51px] py-[17px] absolute top-[47px] left-[calc(50.00%_-_124px)] bg-[#ffffff1a] rounded-[50px] border border-solid border-[#1ab4cc] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]"
        >
          <HomeIcon className="w-6 h-6 text-[#1ab4cc]" />
          <span className="[font-family:'Roboto',Helvetica] font-medium text-[#1ab4cc] text-2xl text-center tracking-[0] leading-6 whitespace-nowrap">
            About Us
          </span>
        </Badge>

        <div className="absolute top-[216px] left-[907px] w-[285px] h-[304px]">
          <div className="absolute top-0 left-[143px] w-[129px] h-[260px]">
            <div className="absolute top-[5px] left-[3px] w-[120px] h-[249px] flex">
              <div className="w-[120px] flex bg-white rounded-[15px] overflow-hidden">
                <div className="w-[130.03px] ml-[-2.0px] flex">
                  <div className="w-[132.03px] h-[249px] relative">
                    <div className="absolute top-0 left-2.5 w-[109px] h-3 flex">
                      <img
                        className="w-[11.68px] h-[11.68px] object-cover"
                        alt="Digital clock"
                        src="/digital-clock-midnight--1--1-7.png"
                      />

                      <img
                        className="mt-[2.2px] w-[7.38px] h-[7.38px] ml-[78.7px] object-cover"
                        alt="Wifi"
                        src="/wifi--1--1-7.png"
                      />

                      <img
                        className="mt-[1.8px] w-[7.99px] h-[7.99px] ml-[3.4px] object-cover"
                        alt="Battery"
                        src="/battery--1--1-7.png"
                      />
                    </div>

                    <img
                      className="absolute top-px left-0.5 w-[120px] h-[249px] object-cover"
                      alt="Create amazing"
                      src="/create-amazing-mockups-3.png"
                    />

                    <div className="absolute top-[30px] left-[7px] w-[119px] h-[118px]">
                      <div className="absolute top-px left-[21px] w-[72px] h-[72px] rounded-[35.9px] shadow-[inset_0px_-5.5px_7.33px_#ffffff4c,inset_7.33px_1.83px_12.83px_#ffffff80,inset_-10.99px_-1.83px_9.16px_#ffffff80] [background:radial-gradient(50%_50%_at_50%_50%,rgba(13,6,22,1)_8%,rgba(10,14,28,0)_73%,rgba(12,130,168,0.81)_100%)]" />

                      <img
                        className="absolute w-[86.43%] h-[28.67%] top-[16.32%] left-[4.20%]"
                        alt="Line"
                        src="/line.png"
                      />

                      <div className="absolute top-4 left-px w-[115px] h-[37px] flex gap-[86.6px]">
                        <div className="mt-0 w-[14.36px] h-[37.13px] bg-black blur-[15px]" />

                        <div className="mt-0 w-[14.36px] h-[37.13px] bg-[#000000e6] blur-[26.55px]" />
                      </div>

                      <div className="absolute top-[83px] left-[30px] w-14 [font-family:'Roboto',Helvetica] font-medium text-[#fbfbfb] text-[7px] text-center tracking-[0] leading-[7px] whitespace-nowrap">
                        Ndakumva...
                      </div>

                      <div className="absolute top-[75px] left-[29px] w-[57px] [font-family:'Roboto',Helvetica] font-normal text-[#1ee9ff] text-[5px] text-center tracking-[0] leading-[5px]">
                        Vuga ngo utangire...
                      </div>

                      <img
                        className="absolute top-[99px] left-12 w-5 h-5"
                        alt="Group"
                        src="/group-8.png"
                      />
                    </div>

                    <div className="absolute top-[168px] left-5 w-[89px] h-7 flex gap-[32.3px]">
                      <div className="mt-0 w-[28.28px] h-[28.28px] ml-0 flex rounded-[14.14px] shadow-[inset_0px_-5.5px_7.33px_#ffffff4c,inset_7.33px_1.83px_12.83px_#ffffff80,inset_-10.99px_-1.83px_9.16px_#ffffff80] [background:radial-gradient(50%_50%_at_50%_50%,rgba(13,6,22,1)_8%,rgba(10,14,28,0)_73%,rgba(12,130,168,0.81)_100%)]">
                        <img
                          className="mt-[5.4px] w-[17.35px] h-[17.35px] ml-[5.4px]"
                          alt="Gear fill"
                          src="/gear-fill.svg"
                        />
                      </div>

                      <img
                        className="mt-0 w-[28.28px] h-[28.28px]"
                        alt="Group"
                        src="/group-95.png"
                      />
                    </div>

                    <div className="absolute top-0 left-2.5 w-[109px] h-3 flex">
                      <img
                        className="w-[11.68px] h-[11.68px] object-cover"
                        alt="Digital clock"
                        src="/digital-clock-midnight--1--1-7.png"
                      />

                      <img
                        className="mt-[2.2px] w-[7.38px] h-[7.38px] ml-[78.7px] object-cover"
                        alt="Wifi"
                        src="/wifi--1--1-7.png"
                      />

                      <img
                        className="mt-[1.8px] w-[7.99px] h-[7.99px] ml-[3.4px] object-cover"
                        alt="Battery"
                        src="/battery--1--1-7.png"
                      />
                    </div>

                    <div className="absolute top-[13px] left-[41px] w-[55px] [font-family:'Roboto',Helvetica] font-medium text-transparent text-[10px] text-center tracking-[0] leading-[10px] whitespace-nowrap">
                      <span className="text-white">Access</span>

                      <span className="text-[#1ab4cc]">Talk</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute top-0 left-0 w-[129px] h-[260px] bg-[url(/starlight-3.png)] bg-cover bg-[50%_50%]" />
          </div>

          <div className="absolute top-[43px] left-[78px] w-[129px] h-[260px] rotate-[-52.38deg]">
            <div className="absolute top-[5px] left-[3px] w-[120px] h-[249px] flex">
              <div className="w-[120px] flex bg-white rounded-[15px] overflow-hidden">
                <div className="mt-0 w-[130.03px] ml-[-2.0px] flex">
                  <div className="mt-0 w-[132.03px] h-[249px] ml-0 relative">
                    <div className="absolute top-0 left-2.5 w-[109px] h-3">
                      <img
                        className="absolute top-9 left-[17px] w-4 h-4 object-cover"
                        alt="Digital clock"
                        src="/digital-clock-midnight--1--1-7.png"
                      />

                      <img
                        className="absolute top-[-31px] left-[74px] w-2.5 h-2.5 object-cover"
                        alt="Wifi"
                        src="/wifi--1--1-7.png"
                      />

                      <img
                        className="absolute -top-10 left-20 w-[11px] h-[11px] object-cover"
                        alt="Battery"
                        src="/battery--1--1-7.png"
                      />
                    </div>

                    <img
                      className="absolute top-[3px] left-[-72px] w-[270px] h-[247px] object-cover"
                      alt="Create amazing"
                      src="/create-amazing-mockups-3.png"
                    />

                    <div className="absolute top-[30px] left-[7px] w-[119px] h-[118px]">
                      <div className="absolute top-0 left-[21px] w-[72px] h-[72px] rounded-[35.9px] shadow-[inset_0px_-5.5px_7.33px_#ffffff4c,inset_7.33px_1.83px_12.83px_#ffffff80,inset_-10.99px_-1.83px_9.16px_#ffffff80] [background:radial-gradient(50%_50%_at_50%_50%,rgba(13,6,22,1)_8%,rgba(10,14,28,0)_73%,rgba(12,130,168,0.81)_100%)]" />

                      <img
                        className="absolute w-[75.29%] h-[86.50%] top-[-4.33%] left-[-5.08%]"
                        alt="Line"
                        src="/line-1.png"
                      />

                      <div className="absolute top-4 left-px w-[115px] h-[37px] flex gap-[86.6px]">
                        <div className="mt-0 w-[14.36px] h-[37.13px] ml-0 bg-black blur-[15px]" />

                        <div className="mt-0 w-[14.36px] h-[37.13px] bg-[#000000e6] blur-[26.55px]" />
                      </div>

                      <div className="absolute top-[83px] left-[30px] w-14 [font-family:'Roboto',Helvetica] font-medium text-[#fbfbfb] text-[7px] text-center tracking-[0] leading-[7px] whitespace-nowrap">
                        Ndakumva...
                      </div>

                      <div className="absolute top-[75px] left-[29px] w-[57px] [font-family:'Roboto',Helvetica] font-normal text-[#1ee9ff] text-[5px] text-center tracking-[0] leading-[5px]">
                        Vuga ngo utangire...
                      </div>

                      <img
                        className="absolute top-[75px] left-[83px] w-7 h-7"
                        alt="Group"
                        src="/group-8-1.png"
                      />
                    </div>

                    <div className="absolute top-[168px] left-5 w-[89px] h-7 flex gap-[14.8px]">
                      <div className="mt-0 w-[28.28px] h-[28.28px] ml-0 flex rounded-[14.14px] shadow-[inset_0px_-5.5px_7.33px_#ffffff4c,inset_7.33px_1.83px_12.83px_#ffffff80,inset_-10.99px_-1.83px_9.16px_#ffffff80] [background:radial-gradient(50%_50%_at_50%_50%,rgba(13,6,22,1)_8%,rgba(10,14,28,0)_73%,rgba(12,130,168,0.81)_100%)]">
                        <img
                          className="mt-[2.0px] w-[24.34px] h-[24.34px] ml-[1.8px]"
                          alt="Gear fill"
                          src="/gear-fill-2.svg"
                        />
                      </div>

                      <img
                        className="mt-[-29.7px] w-[39.66px] h-[39.66px]"
                        alt="Group"
                        src="/group-95-1.png"
                      />
                    </div>

                    <div className="absolute top-0 left-2.5 w-[109px] h-3">
                      <img
                        className="absolute top-9 left-[17px] w-4 h-4 object-cover"
                        alt="Digital clock"
                        src="/digital-clock-midnight--1--1-7.png"
                      />

                      <img
                        className="absolute top-[-31px] left-[74px] w-2.5 h-2.5 object-cover"
                        alt="Wifi"
                        src="/wifi--1--1-7.png"
                      />

                      <img
                        className="absolute -top-10 left-20 w-[11px] h-[11px] object-cover"
                        alt="Battery"
                        src="/battery--1--1-7.png"
                      />
                    </div>

                    <div className="absolute top-[13px] left-[41px] w-[55px] [font-family:'Roboto',Helvetica] font-medium text-transparent text-[10px] text-center tracking-[0] leading-[10px] whitespace-nowrap">
                      <span className="text-white">Access</span>

                      <span className="text-[#1ab4cc]">Talk</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute top-0 left-0 w-[129px] h-[260px] flex items-center">
              <img
                className="mt-0 h-[260.88px] ml-[-60.34%] w-[284.69px] mr-[-60.34%] flex-1 rotate-[52.38deg] object-cover"
                alt="Starlight"
                src="/starlight-3.png"
              />
            </div>
          </div>
        </div>

        <h2 className="absolute top-[141px] left-[193px] w-[283px] [font-family:'Roboto',Helvetica] font-medium text-transparent text-[40px] tracking-[0] leading-10">
          <span className="text-black">Get to </span>
          <span className="text-[#1ab4cc]">Know</span>
          <span className="text-black"> Us</span>
        </h2>

        <p className="absolute top-[242px] left-[193px] w-[592px] [font-family:'Roboto',Helvetica] font-normal text-black text-2xl tracking-[0] leading-6">
          <span className="font-medium leading-9">AccessTalk</span>
          <span className="leading-9">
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

        <Button
          className="inline-flex items-center gap-[19px] px-[38px] py-6 top-[calc(50.00%_+_184px)] left-[calc(50.00%_-_526px)] bg-[#0000004c] absolute rounded-[355.24px] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] hover:bg-[#00000066] h-auto"
          variant="ghost"
        >
          <span className="[font-family:'Roboto',Helvetica] font-medium text-black text-xl text-center tracking-[0] leading-5 whitespace-nowrap">
            Get our App
          </span>
          <DownloadIcon className="w-6 h-6 text-black" />
        </Button>
      </div>
    </section>
  );
};
