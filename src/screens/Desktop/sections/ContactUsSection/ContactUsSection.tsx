import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import { Label } from "../../../../components/ui/label";
import { Textarea } from "../../../../components/ui/textarea";

//contact us section

export const ContactUsSection = (): JSX.Element => {
  const glassInputStyles = "w-full bg-[#ffffff1a] border border-[#1ab4cc] rounded-[20px] backdrop-blur-sm text-white placeholder:text-gray-300 focus:ring-2 focus:ring-[#1ab4cc] focus:border-transparent transition-all duration-300 shadow-sm";

  return (
    <section id="contact" className="scroll-mt-20 flex flex-col w-full items-center gap-12 px-4 py-16 relative overflow-hidden">
      {/* Badge */}
      <div className="relative inline-flex h-[58px] px-8 bg-[#ffffff1a] rounded-full border border-[#1ab4cc] backdrop-blur-sm items-center justify-center gap-3 shadow-lg">
        <img
          className="w-6 h-6"
          alt="Ant design message"
          src="/ant-design-message-filled.svg"
        />
        <span className="font-medium text-[#1ab4cc] text-2xl tracking-wide leading-6 font-['Roboto']">
          Contact Us
        </span>
      </div>

      {/* Heading */}
      <h2 className="w-full max-w-2xl font-medium text-[40px] text-center leading-tight font-['Roboto']">
        <span className="text-white">Any </span>
        <span className="text-[#1ab4cc]">Insights?</span>
        <br />
        <span className="text-white">Feel Free to </span>
        <span className="text-[#1ab4cc]">Contact Us</span>
      </h2>

      {/* Form Container */}
      <div className="flex flex-col gap-8 w-full max-w-4xl mx-auto mt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          <div className="flex flex-col gap-3">
            <Label className="font-medium text-[#1ab4cc] text-xl font-['Roboto'] ml-2">
              Name
            </Label>
            <Input 
              className={`${glassInputStyles} h-16 px-6 text-lg`}
              placeholder="Your name"
            />
          </div>

          <div className="flex flex-col gap-3">
            <Label className="font-medium text-[#1ab4cc] text-xl font-['Roboto'] ml-2">
              Email
            </Label>
            <Input
              type="email"
              className={`${glassInputStyles} h-16 px-6 text-lg`}
              placeholder="example@email.com"
            />
          </div>
        </div>

        <div className="flex flex-col gap-3 w-full">
          <Label className="font-medium text-[#1ab4cc] text-xl font-['Roboto'] ml-2">
            Message
          </Label>
          <Textarea 
            className={`${glassInputStyles} min-h-[200px] p-6 text-lg resize-y`} 
            placeholder="How can we help you?"
          />
        </div>

        <Button className="w-full h-16 mt-4 bg-[#1ab4cc]/80 hover:bg-[#1ab4cc] text-white rounded-full text-xl font-semibold tracking-wide transition-all duration-300 shadow-[0_0_20px_rgba(26,180,204,0.3)] hover:shadow-[0_0_30px_rgba(26,180,204,0.5)] border border-[#1ab4cc]/50">
          <span className="font-['Titillium_Web']">
            Send Message
          </span>
        </Button>
      </div>
    </section>
  );
};
