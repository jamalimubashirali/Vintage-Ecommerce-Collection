import { FastForward, Zap } from "lucide-react";

export default function Features() {
  return (
    <div className="mt-24 sm:mt-32 px-4 sm:px-6">
      <div className="text-center max-w-2xl mx-auto mb-16 reveal-on-scroll">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900">
          Highlight what makes you stand out
        </h2>
        <p className="text-lg text-gray-500 mt-4 font-normal leading-relaxed">
          Use this section to show off the key features like these.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Feature 1 */}
        <div className="bg-[#F9F8FF] rounded-[32px] p-8 sm:p-10 flex flex-col items-start h-full reveal-on-scroll delay-100">
          <div className="w-12 h-12 bg-[#EFE9FA] rounded-full flex items-center justify-center mb-6">
            <Zap className="w-5 h-5 text-gray-900 fill-black" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 tracking-tight mb-3">
            Instant Digital Downloads
          </h3>
          <p className="text-base text-gray-500 leading-relaxed">
            Access your digital product purchase immediately after checkout.
          </p>
        </div>

        {/* Feature 2 */}
        <div className="bg-[#F9F8FF] rounded-[32px] p-8 sm:p-10 flex flex-col items-start h-full reveal-on-scroll delay-200">
          <div className="w-12 h-12 bg-[#EFE9FA] rounded-full flex items-center justify-center mb-6">
            <div className="w-4 h-4 bg-gray-900 rotate-45 rounded-[1px]"></div>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 tracking-tight mb-3">
            Premium Quality Materials
          </h3>
          <p className="text-base text-gray-500 leading-relaxed">
            Products crafted with only the finest materials for long-lasting
            quality.
          </p>
        </div>

        {/* Feature 3 */}
        <div className="bg-[#F9F8FF] rounded-[32px] p-8 sm:p-10 flex flex-col items-start h-full reveal-on-scroll delay-300">
          <div className="w-12 h-12 bg-[#EFE9FA] rounded-full flex items-center justify-center mb-6">
            <FastForward className="w-5 h-5 text-gray-900 fill-black" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 tracking-tight mb-3">
            Fast &amp; Secure Shipping
          </h3>
          <p className="text-base text-gray-500 leading-relaxed">
            Fast and secure shipping with complete tracking on all physical
            product orders.
          </p>
        </div>
      </div>
    </div>
  );
}
