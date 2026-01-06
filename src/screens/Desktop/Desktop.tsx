import { CallToActionSection } from "./sections/CallToActionSection";
import { ContactUsSection } from "./sections/ContactUsSection";
import { DownloadAppSection } from "./sections/DownloadAppSection";
import { FeaturesSection } from "./sections/FeaturesSection";
import { FooterSection } from "./sections/FooterSection";
import { IntroductionSection } from "./sections/IntroductionSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";
import { useEffect, useState } from "react";
import { LoadingScreen } from "../../components/ui/LoadingScreen";
import { AnimatePresence } from "framer-motion";

export const Desktop = (): JSX.Element => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => {
      document.documentElement.style.scrollBehavior = "auto";
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      {!isLoading && (
        <div className="overflow-hidden [background:url(..//rectangle-4291.png)_50%_50%_/_cover] w-full min-w-[1440px] relative animate-in fade-in duration-700">
          <img
            className="absolute top-[1500px] left-[361px] w-[708px] h-[1900px] pointer-events-none"
            alt="Frame"
            src="/frame-1116606618.svg"
          />

          <CallToActionSection />
          <DownloadAppSection />
          <IntroductionSection />
          <FeaturesSection />
          <ContactUsSection />
          <TestimonialsSection />
          <FooterSection />
        </div>
      )}
    </>
  );
};
