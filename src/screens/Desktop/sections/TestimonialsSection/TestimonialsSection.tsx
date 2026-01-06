// scan to download app section

export const TestimonialsSection = (): JSX.Element => {
  return (
    <section id="download" className="scroll-mt-32 w-full bg-white">
      <div className="relative w-full bg-[#eafaff] py-[105px] overflow-hidden">
        <img
          className="absolute w-[28.64%] top-0 right-[86.22%] h-64 object-contain"
          alt="Line"
          src="/line-2-1.webp"
          loading="lazy"
        />

        <img
          className="absolute w-[24.62%] top-1/2 left-[86.22%] h-[223px] object-contain"
          alt="Line"
          src="/line-3-1.webp"
          loading="lazy"
        />

        <div className="flex items-center justify-center gap-[140px] px-4 mx-auto max-w-[1010px]">
          <img
            className="w-[238px] h-[238px] flex-shrink-0"
            alt="QR Code"
            src="/frame-1116606621.svg"
            loading="lazy"
          />

          <p className="w-[424px] [font-family:'Roboto',Helvetica] font-medium text-[40px] text-center leading-10">
            <span className="text-[#1ab4cc]">Scan</span>
            <span className="text-black"> to download our App on </span>
            <span className="text-[#1ab4cc]">Play Store</span>
            <span className="text-black"> or on </span>
            <span className="text-[#1ab4cc]">App Store</span>
          </p>
        </div>
      </div>
    </section>
  );
};
