import { MessageCircleIcon } from "lucide-react";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";
import { FadeIn } from "../../../../components/animations/FadeIn";
import { motion } from "framer-motion";

//testimonials section

const testimonials = [
  {
    avatar: "/download--3-.webp",
    text: "AccessTalk changed the way I use my phone. I can now read my messages, call my friends, and even ask for directions, all by voice. It makes me feel independent.",
  },
  {
    avatar: "/black-and-white-portrait.webp",
    text: "My son uses AccessTalk every day. Before, he needed help to make a call. Now, he just speaks, and the app does the rest. It's made life easier for both of us.",
  },
  {
    avatar: "/download--2-.webp",
    text: "AccessTalk is more than an app — it's inclusion in action. Finally, we have a voice assistant that understands Kinyarwanda and works offline. It's game changing.",
  },
];

export const FeaturesSection = (): JSX.Element => {
  return (
    <section id="reviews" className="scroll-mt-20 w-full bg-white overflow-hidden">
      <div className="relative w-full bg-[#eafaff] py-[72px]">
        <motion.img
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="absolute w-[28.64%] top-[calc(30%-186px)] left-[calc(0%-142px)] h-[425px]"
          alt="Line"
          src="/line-2.webp"
        />

        <motion.img
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="absolute w-[24.62%] top-1/2 left-[86.22%] h-[370px] -translate-y-1/2"
          alt="Line"
          src="/line-3.webp"
        />

        <div className="flex flex-col items-center justify-center gap-[50px] max-w-[1196px] mx-auto px-4">
          <FadeIn direction="down">
            <Badge
              variant="outline"
              className="h-[58px] px-[51px] bg-[#ffffff1a] rounded-[50px] border-[#1ab4cc] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]"
            >
              <MessageCircleIcon className="w-6 h-6 mr-2.5 text-[#1ab4cc]" />
              <span className="[font-family:'Roboto',Helvetica] font-medium text-[#1ab4cc] text-2xl tracking-[0] leading-6">
                Testimonies
              </span>
            </Badge>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h2 className="max-w-[942px] [font-family:'Roboto',Helvetica] font-medium text-[40px] text-center tracking-[0] leading-10">
              <span className="text-black">Words From Our </span>
              <span className="text-[#1ab4cc]">Satisfied Clients</span>
            </h2>
          </FadeIn>

          <div className="flex items-start gap-[21px] w-full justify-center flex-wrap lg:flex-nowrap">
            {testimonials.map((testimonial, index) => (
              <FadeIn
                key={index}
                delay={0.4 + index * 0.2}
                direction="up"
                className="w-full max-w-[384.67px]"
              >
                <div className="relative mt-[50px]">
                  <Card className="w-full h-auto min-h-[228px] rounded-[20px] border-[none] before:content-[''] before:absolute before:inset-0 before:p-0.5 before:rounded-[20px] before:[background:linear-gradient(180deg,rgba(26,180,204,0)_0%,rgba(26,180,204,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none hover:shadow-lg transition-shadow duration-300 overflow-hidden relative bg-white">
                    <CardContent className="pt-[60px] px-6 sm:px-10 lg:pt-[70px] lg:px-[52px] pb-6">
                      <p className="[font-family:'Roboto',Helvetica] font-normal text-black text-base text-center tracking-[0] leading-relaxed">
                        {testimonial.text}
                      </p>
                    </CardContent>
                  </Card>

                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="absolute -top-[50px] left-1/2 -translate-x-1/2 w-[100px] h-[100px] flex items-center justify-center rounded-[100px] border-[none] bg-[linear-gradient(180deg,rgba(26,180,204,0)_0%,rgba(174,237,247,1)_68%)] before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-[100px] before:[background:linear-gradient(180deg,rgba(26,180,204,0)_22%,rgba(26,180,204,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none z-10"
                  >
                    <img
                      className="w-[72px] h-[72px] rounded-[50px] object-cover"
                      alt="Client avatar"
                      src={testimonial.avatar}
                    />
                  </motion.div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
