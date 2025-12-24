import React from "react";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import { Label } from "../../../../components/ui/label";
import { Textarea } from "../../../../components/ui/textarea";

export const ContactUsSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-[34px] px-4">
      <div className="relative w-[248px] h-[58px] bg-[#ffffff1a] rounded-[50px] border border-solid border-[#1ab4cc] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] flex items-center justify-center gap-3">
        <img
          className="w-[27px] h-[27px]"
          alt="Ant design message"
          src="/ant-design-message-filled.svg"
        />
        <div className="[font-family:'Roboto',Helvetica] font-medium text-[#1ab4cc] text-2xl text-center tracking-[0] leading-6 whitespace-nowrap">
          Contact Us
        </div>
      </div>

      <h2 className="w-full max-w-[424px] [font-family:'Roboto',Helvetica] font-medium text-[40px] text-center tracking-[0] leading-10">
        <span className="text-white">Any</span>
        <span className="text-black">&nbsp;</span>
        <span className="text-[#1ab4cc]">Insights</span>
        <span className="text-white">
          ?<br />
          Feel Free to
        </span>
        <span className="text-black">&nbsp;</span>
        <span className="text-[#1ab4cc]">Contact</span>
        <span className="text-black">&nbsp;</span>
        <span className="text-white">Us</span>
      </h2>

      <div className="flex flex-col items-start gap-[33px] w-full max-w-[1177px]">
        <div className="flex flex-col items-start gap-[39px] w-full">
          <div className="flex items-start gap-[97px] w-full">
            <div className="flex flex-col items-start gap-[19px] flex-1">
              <Label className="[font-family:'Roboto',Helvetica] font-medium text-[#1ab4cc] text-xl tracking-[0] leading-5">
                Name
              </Label>
              <Input className="w-full h-[90px] bg-[#ffffff1a] rounded-[20px] border border-solid border-[#1ab4cc] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]" />
            </div>

            <div className="flex flex-col items-start gap-[19px] flex-1">
              <Label className="[font-family:'Roboto',Helvetica] font-medium text-[#1ab4cc] text-xl tracking-[0] leading-5">
                Email
              </Label>
              <Input
                type="email"
                className="w-full h-[90px] bg-[#ffffff1a] rounded-[20px] border border-solid border-[#1ab4cc] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]"
              />
            </div>
          </div>

          <div className="flex flex-col items-start gap-5 w-full">
            <Label className="[font-family:'Roboto',Helvetica] font-medium text-[#1ab4cc] text-xl tracking-[0] leading-5">
              Message
            </Label>
            <Textarea className="w-full h-[318px] bg-[#ffffff1a] rounded-[20px] border border-solid border-[#1ab4cc] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] resize-none" />
          </div>
        </div>

        <Button className="w-full h-[72px] bg-[#0b82a7cf] rounded-[50px] border-[0.5px] border-solid hover:bg-[#0b82a7] transition-colors">
          <span className="[font-family:'Titillium_Web',Helvetica] font-semibold text-white text-xl tracking-[0] leading-5">
            Send a Message
          </span>
        </Button>
      </div>
    </section>
  );
};
