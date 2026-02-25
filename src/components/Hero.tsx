import { ArrowUpRight, ShoppingBag, Check } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative w-full rounded-[40px] sm:rounded-[60px] h-[700px] sm:h-[640px] overflow-hidden mt-4 shadow-[0_20px_60px_-15px_rgba(147,51,234,0.15)] ring-1 ring-black/5 isolate group">
      {/* Abstract Liquid Background with Enhanced Animation */}
      <div className="absolute inset-0 z-0 bg-[#F3F0FF] overflow-hidden">
        {/* Gradients Mesh */}
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full bg-gradient-to-b from-purple-300 via-indigo-300 to-transparent blur-[120px] opacity-60 animate-float-slow mix-blend-multiply"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-violet-400 via-fuchsia-200 to-blue-200 blur-[100px] opacity-50 animate-float-medium mix-blend-multiply"></div>
        <div className="absolute top-[30%] left-[40%] w-[500px] h-[500px] rounded-full bg-purple-200 blur-[80px] opacity-40 animate-float-slow mix-blend-overlay"></div>
        {/* Extra Animated Blob for "Animate Background" Request */}
        <div className="absolute top-[20%] right-[20%] w-[400px] h-[400px] rounded-full bg-pink-300/30 blur-[60px] animate-float-medium mix-blend-multiply"></div>

        {/* Fluid Wave Shape with Pulse */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBmaWxsPSIjRkZGRkZGIiBmaWxsLW9wYWNpdHk9IjAuMDUiIGQ9Ik00NC43LC03Ni40QzU4LjksLTY5LjIsNzEuOCwtNTkuMSw4MS4zLC00LjVDOTQuNywxMC4yLDg2LjMsMjQuNyw3NS42LDM3LjJDNjQuOSw0OS43LDUxLjksNjAuMiwzNy42LDY3LjRDMjMuMyw3NC42LDcuNyw3OC41LC02LjgsNzYuM0MtMjEuMyw3NC42LDcuNyw3OC41LC02LjgsNzYuM0MtMjEuMyw3NC4xLC0zNC43LDY1LjgsLTQ2LjgsNTUuMUMtNTguOSw0NC40LC02OS43LDMxLjMsLTc1LjEsMTYuOEMtODAuNSwyLjMsLTgwLjUsLTEzLjYsLTc0LjEsLTI3LjJDLTY3LjksLTQwLjgsLTU1LjMsLTUyLjEsLTQyLjMsLTYwLjFDLTI5LjIsLTY4LjEsLTE1LjcsLTcyLjgsMCwtNzZMMCwwWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAwIDEwMCkiIC8+PC9zdmc+')] bg-cover opacity-30 mix-blend-soft-light animate-pulse"></div>
      </div>

      {/* Top Right Secondary Button */}
      <div className="absolute top-6 right-6 sm:top-10 sm:right-10 z-20">
        <a
          href="#"
          className="group flex items-center gap-2 bg-white/40 hover:bg-white/70 backdrop-blur-md border border-white/50 pl-5 pr-3 py-2.5 rounded-full transition-all duration-300 shadow-sm hover:shadow-md"
        >
          <span className="text-sm font-medium text-gray-800">
            Discover Vintage
          </span>
          <span className="bg-white rounded-full p-1.5 group-hover:bg-gray-50 transition-colors">
            <ArrowUpRight className="w-3.5 h-3.5 text-black" />
          </span>
        </a>
      </div>

      {/* New Split Content Layout */}
      <div className="absolute inset-0 flex flex-col lg:flex-row items-center justify-between px-8 sm:px-12 md:px-20 z-10 w-full h-full">
        {/* Left Content (Text) */}
        <div className="flex flex-col justify-center items-start max-w-2xl lg:max-w-xl z-20 pt-20 lg:pt-0">
          {/* Badge */}
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-md border border-white/40 rounded-full px-4 py-1.5 mb-8 shadow-sm">
              <ShoppingBag className="w-3.5 h-3.5 text-gray-900 fill-current" />
              <span className="text-xs font-medium text-gray-800 tracking-wide">
                Authentic Vintage
              </span>
            </div>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-in-up delay-100 text-5xl sm:text-6xl md:text-[5rem] leading-[1.05] font-semibold text-gray-900 tracking-tighter mb-6">
            Curated
            <span className="text-purple-600 relative inline-block mx-3">
              vintage
              <span className="absolute inset-0 bg-purple-400/20 blur-xl -z-10 rounded-full"></span>
            </span>
            for the modern wardrobe.
          </h1>

          {/* Subtext */}
          <p className="animate-fade-in-up delay-200 text-lg sm:text-xl text-gray-600 leading-relaxed max-w-lg font-normal mb-10">
            Discover unique, hand-picked pieces from the past. Sustainably
            sourced and authenticated for your peace of mind.
          </p>

          {/* Primary CTA */}
          <div className="animate-fade-in-up delay-300">
            <a
              href="#"
              className="group inline-flex items-center justify-between gap-4 bg-white text-gray-900 pl-6 pr-2 py-2 rounded-full font-medium text-base shadow-lg shadow-purple-900/5 transition-transform hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]"
            >
              <span>Shop Products</span>
              <div className="w-10 h-10 rounded-full bg-gray-100 group-hover:bg-gray-200 flex items-center justify-center transition-colors">
                <ArrowUpRight className="w-5 h-5 text-gray-900 rotate-45" />
              </div>
            </a>
          </div>
        </div>

        {/* Right Content (Visual) - Nice and Cool 3D Element */}
        <div className="hidden lg:flex w-1/2 h-full relative items-center justify-center [perspective:1600px] z-10">
          {/* Rotating Ring */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
            <div className="w-[600px] h-[600px] rounded-full border border-white/30 animate-[spin_40s_linear_infinite] relative opacity-70">
              <div className="absolute -top-1 left-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_12px_rgba(255,255,255,0.9)]"></div>
            </div>
          </div>

          {/* Floating Stack Wrapper */}
          <div className="relative w-[380px] h-[520px] animate-float-showcase group cursor-pointer [transform-style:preserve-3d]">
            {/* 3D Transform Container */}
            <div className="relative w-full h-full transition-all duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] [transform-style:preserve-3d] [transform:rotateY(-12deg)_rotateX(6deg)] group-hover:[transform:rotateY(0deg)_rotateX(0deg)_scale(1.02)]">
              {/* Back Gradient Card (Deepest Z) */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 rounded-[32px] opacity-60 -z-10 [transform:translateZ(-50px)_translateX(20px)_translateY(20px)] border border-white/40 blur-[1px]"></div>

              {/* Main Glass Card (Middle Z) */}
              <div className="absolute inset-0 bg-white/65 backdrop-blur-2xl rounded-[32px] border border-white/60 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.15)] flex flex-col overflow-hidden [transform:translateZ(0px)]">
                {/* Browser Chrome */}
                <div className="h-12 border-b border-white/40 flex items-center justify-between px-5 bg-white/30">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57] border border-black/5"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E] border border-black/5"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#28C840] border border-black/5"></div>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-white/50 border border-white/40 text-[10px] font-medium text-gray-500 flex items-center gap-1.5 shadow-sm">
                    <svg
                      className="w-2.5 h-2.5 text-gray-400"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0110 0v4" />
                    </svg>
                    aura.store
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col">
                  {/* Image Frame */}
                  <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-gray-50 border border-white/50 shadow-inner group-hover:shadow-md transition-all duration-500">
                    <img
                      src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/45211788-2848-430a-9e43-0a8eea33cea9_800w.jpg"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      alt="Product Showcase"
                    />
                    {/* New Badge */}
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] font-bold text-gray-900 uppercase tracking-wider border border-white/60 shadow-sm">
                      New
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="mt-5 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 leading-tight">
                          Minimalist Chair
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">
                          Interior Collection
                        </p>
                      </div>
                      <span className="text-base font-semibold text-gray-900">
                        $249
                      </span>
                    </div>

                    <button className="w-full py-2.5 mt-2 bg-black hover:bg-gray-800 text-white rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2 shadow-lg shadow-black/10 active:scale-95 group/btn">
                      <span>Add to Cart</span>
                      <ShoppingBag className="w-3.5 h-3.5 transition-transform group-hover/btn:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Toast Notification (Front Z) */}
              <div className="absolute -left-10 bottom-24 bg-white/80 backdrop-blur-xl pl-3 pr-5 py-3 rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.2)] border border-white/60 flex items-center gap-3 [transform:translateZ(40px)] transition-transform duration-500 group-hover:[transform:translateZ(60px)]">
                <div className="w-9 h-9 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 ring-4 ring-white/50">
                  <Check className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-900">
                    Order Placed
                  </span>
                  <span className="text-[10px] text-gray-500">
                    Just now from USA
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
