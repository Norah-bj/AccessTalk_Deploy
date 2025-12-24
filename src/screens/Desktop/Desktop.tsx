import React from "react";
import { CallToActionSection } from "./sections/CallToActionSection";
import { ContactUsSection } from "./sections/ContactUsSection";
import { DownloadAppSection } from "./sections/DownloadAppSection";
import { FeaturesSection } from "./sections/FeaturesSection";
import { FooterSection } from "./sections/FooterSection";
import { IntroductionSection } from "./sections/IntroductionSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";

export const Desktop = (): JSX.Element => {
  return (
    <div className="overflow-hidden [background:url(..//rectangle-4291.png)_50%_50%_/_cover] w-full min-w-[1440px] relative">
      <img
        className="absolute top-[1466px] left-[361px] w-[708px] h-[1899px] pointer-events-none"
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
  );
};
