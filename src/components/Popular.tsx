import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function Popular() {
  return (
    <div className="sm:mt-24 mt-16 pr-4 pl-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-transparent reveal-on-scroll">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900">
            Most Popular
          </h2>
          <p className="text-lg text-gray-500 mt-3 font-normal leading-relaxed">
            Showcase your most popular products, front and center.
          </p>
        </div>
        <div className="flex-shrink-0 mb-1">
          <a
            href="#"
            className="group inline-flex items-center gap-2 text-sm font-medium text-gray-900 hover:opacity-70 transition-opacity"
          >
            View All
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {/* Card 1 */}
        <div className="group cursor-pointer reveal-on-scroll delay-100">
          <div className="relative aspect-square bg-[#F7F5FF] rounded-[32px] overflow-hidden mb-6 p-10 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1">
            <img
              src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/156448c9-cf4f-480c-ac45-61157b204a8e_1600w.png"
              alt="Retro Handheld Console"
              className="hover:scale-105 transition-transform duration-500 opacity-90 mix-blend-multiply w-full h-full object-contain drop-shadow-lg"
            />
            <div className="absolute bottom-5 right-5 w-12 h-12 bg-[#ECE5F5] rounded-full flex items-center justify-center text-gray-900 shadow-sm transition-all duration-300 group-hover:bg-white group-hover:scale-110">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-semibold text-gray-900 tracking-tight">
              Retro Handheld Console
            </h3>
            <p className="text-base font-normal text-gray-700">Technology</p>
            <p className="text-sm font-normal text-gray-500">USD $59.99</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="group cursor-pointer reveal-on-scroll delay-200">
          <div className="relative aspect-square bg-[#F7F5FF] rounded-[32px] overflow-hidden mb-6 p-10 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1">
            <img
              src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/27666450-2d55-4c41-ade0-c14b1a69f54e_1600w.png"
              alt="Horizon Glow Sneakers"
              className="hover:scale-105 transition-transform duration-500 mix-blend-multiply w-full h-full object-contain drop-shadow-xl"
            />
            <div className="absolute bottom-5 right-5 w-12 h-12 bg-[#ECE5F5] rounded-full flex items-center justify-center text-gray-900 shadow-sm transition-all duration-300 group-hover:bg-white group-hover:scale-110">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-semibold text-gray-900 tracking-tight">
              Horizon Glow Sneakers
            </h3>
            <p className="text-base font-normal text-gray-700">Footwear</p>
            <p className="text-sm font-normal text-gray-500">USD $129.99</p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="group cursor-pointer reveal-on-scroll delay-300">
          <div className="relative aspect-square bg-[#F7F5FF] rounded-[32px] overflow-hidden mb-6 p-10 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1">
            <img
              src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/1b4ea31d-51d9-4e24-9acc-575762bd29f5_1600w.png"
              alt="Tropical Paradise Plant"
              className="hover:scale-105 transition-transform duration-500 mix-blend-darken w-full h-full object-contain drop-shadow-lg"
            />
            <div className="absolute bottom-5 right-5 w-12 h-12 bg-[#ECE5F5] rounded-full flex items-center justify-center text-gray-900 shadow-sm transition-all duration-300 group-hover:bg-white group-hover:scale-110">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-semibold text-gray-900 tracking-tight">
              Tropical Paradise Plant
            </h3>
            <p className="text-base font-normal text-gray-700">Home</p>
            <p className="text-sm font-normal text-gray-500">USD $39.99</p>
          </div>
        </div>
      </div>
    </div>
  );
}
