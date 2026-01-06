import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FadeIn } from "../../../../components/animations/FadeIn";

// Hero section

const navigationItems = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact Us", href: "#contact" },
];

const statistics = [
  { value: "1000+", label: "Active Users" },
  { value: "90%+", label: "Voice Accuracy" },
  { value: "2000+", label: "Downloads" },
];

export const CallToActionSection = (): JSX.Element => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="home" className="relative w-full min-h-[800px] py-8 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full">
        <img
          className="absolute w-[79.81%] top-[calc(15.00%_-_235px)] left-[30.88%] h-[900px]"
          alt="Line"
          src="/line-6.png"
        />
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [59.45, 62, 59.45],
            filter: ["blur(25px)", "blur(30px)", "blur(25px)"],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[480px] right-[673px] w-[605px] h-[166px] bg-[#010610] rounded-[302.69px/83px] rotate-[59.45deg] blur-[25px]"
        />
      </div>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
          isScrolled
            ? "bg-[#010610cc] backdrop-blur-md shadow-lg py-4"
            : "bg-transparent py-8"
        }`}
      >
        <div className="max-w-[1580px] mx-auto px-4 flex items-center justify-between">
          <FadeIn direction="right" className="flex items-center gap-4 ml-12">
            <img
              className="w-[50px] h-[50px]"
              alt="AccessTalk Logo"
              src="/group-342.png"
            />
            <h1 className="font-medium text-transparent text-3xl leading-[30px] whitespace-nowrap [font-family:'Roboto',Helvetica] text-center tracking-[0]">
              <span className="text-white">Access</span>
              <span className="text-[#1ab4cc]">Talk</span>
            </h1>
          </FadeIn>

          <nav className="flex-1 flex justify-center">
            {/* Modified container: remove overly specific rounded/bg styles when scrolled for cleaner look, 
                or keep them but adjust. Let's keep the pill shape but make it cleaner in fixed mode?
                Actually, the user asked for a "cool" effect. 
                Let's simplify the nav container in fixed mode to just be links, 
                or keep the pill if it's the specific design language.
                I will clear the background in fixed mode to avoid double background (header + nav pill).
            */}
            <div
              className={`transition-all duration-300 px-14 py-5 rounded-[355.24px] ${
                isScrolled
                  ? ""
                  : "bg-[#ffffff1a] backdrop-blur-[2.0px] backdrop-brightness-[110%] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]"
              }`}
            >
              <ul className="flex items-center justify-center gap-[60px]">
                {navigationItems.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="relative group"
                  >
                    <a
                      href={item.href}
                      className="[font-family:'Roboto',Helvetica] font-medium text-white text-base text-center tracking-[0] leading-4 whitespace-nowrap transition-colors"
                    >
                      {item.label}
                    </a>
                    {/* Cool Hover Effect: Expanding Underline */}
                    <span className="absolute -bottom-2 left-1/2 w-0 h-0.5 bg-[#1ab4cc] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </nav>

          <FadeIn direction="left" delay={0.4}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a href="#download">
                <Button className="bg-[#ffffff4c] rounded-[355.24px] backdrop-blur-[2.0px] mr-12 backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] h-[72px] px-10 hover:bg-[#ffffff66] transition-all">
                  <span className="[font-family:'Roboto',Helvetica] font-medium text-white text-xl text-center tracking-[0] leading-5 whitespace-nowrap">
                    Get our App
                  </span>
                  <img
                    className="w-6 h-6 ml-2"
                    alt="Download"
                    src="/material-symbols-download-rounded.svg"
                  />
                </Button>
              </a>
            </motion.div>
          </FadeIn>
        </div>
      </header>

      <div className="relative max-w-[1580px] mx-auto px-4 pt-[220px]">
        {/* Added pt-[220px] to push content down to end with screen height */}
        <div className="grid grid-cols-2 gap-8 items-start mt-0">
          <div>
            <div className="relative mb-16">
              <FadeIn delay={0.2}>
                <div className="absolute top-[-55px] left-[30px] w-[342px] h-[164px] rotate-[7.55deg]">
                  <motion.div
                    animate={{ rotate: [-17.35, -15, -17.35] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute top-[37px] left-[31px] w-[263px] h-[89px] rounded-[131.33px/44.73px] border border-solid border-[#0c82a880] rotate-[-17.35deg]"
                  />
                  <motion.div
                    animate={{ rotate: [-7.82, -10, -7.82] }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute top-[22px] left-1.5 w-[330px] h-[113px] rounded-[164.96px/56.3px] border border-solid border-[#0c82a880] rotate-[-7.82deg]"
                  />
                </div>
              </FadeIn>

              <FadeIn delay={0.4}>
                <div className="absolute top-[45px] left-[400px] w-[291px] h-[139px]">
                  <motion.div
                    animate={{ rotate: [0.56, 3, 0.56] }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute top-[18px] left-px w-[290px] h-[94px] rounded-[145.1px/46.99px] border border-solid border-[#0c82a880] rotate-[0.56deg]"
                  />
                  <motion.div
                    animate={{ rotate: [-10.47, -8, -10.47] }}
                    transition={{
                      duration: 7,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute top-[23px] left-[7px] w-[261px] h-[93px] rounded-[130.61px/46.37px] border border-solid border-[#0c82a880] rotate-[-10.47deg]"
                  />
                </div>
              </FadeIn>

              <FadeIn delay={0.6}>
                <h2 className="[font-family:'Roboto',Helvetica] font-medium text-transparent text-[70px] text-center tracking-[0] leading-[70px]">
                  <span className="text-[#1ab4cc]">Breaking</span>
                  <span className="text-white">
                    {" "}
                    Barriers. <br />
                    Amplifying{" "}
                  </span>
                  <span className="text-[#1ab4cc]">Voices.</span>
                </h2>
              </FadeIn>
            </div>

            <FadeIn delay={0.8} className="flex gap-2.5 ml-16 mb-20">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button className="bg-white rounded-[1000px] h-12 px-4 hover:bg-gray-100">
                  <img
                    className="w-5 h-5"
                    alt="Apple Store"
                    src="/image--download-btn-icon-.svg"
                  />
                  <div className="ml-2 flex flex-col items-start justify-center [font-family:'Roboto',Helvetica] font-normal text-black tracking-[0]">
                    <span className="font-light text-[10px] leading-tight">
                      Download on the
                    </span>
                    <span className="font-semibold text-base leading-tight">
                      Apple Store
                    </span>
                  </div>
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button className="bg-white rounded-[1000px] h-12 px-[15px] py-[7px] hover:bg-gray-100">
                  <img
                    className="w-6 h-6"
                    alt="Google Play"
                    src="/mage-playstore.svg"
                  />
                  <div className="ml-2 flex flex-col items-start justify-center [font-family:'Roboto',Helvetica] font-normal text-black tracking-[0]">
                    <span className="font-light text-[10px] leading-tight">
                      Get it on
                    </span>
                    <span className="font-semibold text-base leading-tight">
                      Google play
                    </span>
                  </div>
                </Button>
              </motion.div>
            </FadeIn>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.5,
              ease: [0.25, 0.25, 0.25, 0.75],
            }}
            className="relative h-[463px] -mt-28"
          >
            <img
              className="w-full h-full object-contain"
              alt="Phone mockup"
              src="/murahoneza.png"
            />
          </motion.div>
        </div>

        <FadeIn delay={1.0} direction="up">
          <Card className="bg-[#ffffff1a] mx-auto w-fit mt-0 rounded-[355.24px] border border-solid border-[#1ab4cc] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]">
            <CardContent className="px-24 mx-8 py-8">
              <div className="grid grid-cols-3 gap-24">
                {statistics.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="[font-family:'Roboto',Helvetica] font-medium text-white text-5xl tracking-[0] leading-[48px] whitespace-nowrap mb-2">
                      {stat.value}
                    </div>
                    <div className="[font-family:'Roboto',Helvetica] font-medium text-white text-xl tracking-[0] leading-5 whitespace-nowrap">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </section>
  );
};
