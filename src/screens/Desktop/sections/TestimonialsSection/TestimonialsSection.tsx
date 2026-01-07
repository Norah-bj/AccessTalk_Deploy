// scan to download app section

export const TestimonialsSection = (): JSX.Element => {
  return (
    <section id="download" className="scroll-mt-32 w-full bg-white">
      <div className="relative w-full bg-[#eafaff] py-16 lg:py-[105px] overflow-hidden">
        {/* Background Lines - Hidden on mobile */}
        <img
          className="hidden lg:block absolute w-[28.64%] top-0 right-[86.22%] h-64 object-contain"
          alt="Line"
          src="/line-2-1.webp"
          loading="lazy"
        />

        <img
          className="hidden lg:block absolute w-[24.62%] top-1/2 left-[86.22%] h-[223px] object-contain"
          alt="Line"
          src="/line-3-1.webp"
          loading="lazy"
        />

        {/* Content Container - Responsive flex layout */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-[140px] px-4 mx-auto max-w-[1010px]">
          
          {/* Text - Order 1 on mobile, Order 1 on desktop */}
          <p className="w-full lg:w-[424px] [font-family:'Roboto',Helvetica] font-medium text-[28px] lg:text-[40px] text-center leading-tight lg:leading-10 order-1">
            <span className="text-[#1ab4cc]">Scan</span>
            <span className="text-black"> to download our App on </span>
            <span className="text-[#1ab4cc]">Play Store</span>
            <span className="text-black"> or on </span>
            <span className="text-[#1ab4cc]">App Store</span>
          </p>

          {/* QR Code - Order 2 on mobile (after text), Order 2 on desktop */}
          <img
            className="w-[200px] h-[200px] lg:w-[238px] lg:h-[238px] flex-shrink-0 order-2"
            alt="QR Code"
            src="/frame-1116606621.svg"
            loading="lazy"
          />

        </div>
      </div>
    </section>
  );
};
