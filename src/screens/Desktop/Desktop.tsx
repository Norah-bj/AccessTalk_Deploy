import { useEffect, useState, lazy, Suspense } from "react";
import { LoadingScreen } from "../../components/ui/LoadingScreen";
import { AnimatePresence } from "framer-motion";

// Lazy load sections to improve initial bundle size
const CallToActionSection = lazy(() => import("./sections/CallToActionSection").then(module => ({ default: module.CallToActionSection })));
const ContactUsSection = lazy(() => import("./sections/ContactUsSection").then(module => ({ default: module.ContactUsSection })));
const DownloadAppSection = lazy(() => import("./sections/DownloadAppSection").then(module => ({ default: module.DownloadAppSection })));
const FeaturesSection = lazy(() => import("./sections/FeaturesSection").then(module => ({ default: module.FeaturesSection })));
const FooterSection = lazy(() => import("./sections/FooterSection").then(module => ({ default: module.FooterSection })));
const IntroductionSection = lazy(() => import("./sections/IntroductionSection").then(module => ({ default: module.IntroductionSection })));
const TestimonialsSection = lazy(() => import("./sections/TestimonialsSection").then(module => ({ default: module.TestimonialsSection })));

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
        <div className="overflow-hidden [background:url(..//rectangle-4291.webp)_50%_50%_/_cover] w-full min-w-[1440px] relative animate-in fade-in duration-700">
          <Suspense fallback={<div className="min-h-screen bg-[#050917]" />}>
            <CallToActionSection />
            <DownloadAppSection />
            <IntroductionSection />
            <FeaturesSection />
            <ContactUsSection />
            <TestimonialsSection />
            <FooterSection />
          </Suspense>
        </div>
      )}
    </>
  );
};
