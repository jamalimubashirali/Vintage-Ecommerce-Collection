import { ArrowRight, ArrowUpRight, MoveRight, Zap } from "lucide-react";

export default function Collections() {
  return (
    <div className="mt-24 sm:mt-32 px-4 sm:px-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal-on-scroll">
        <div className="max-w-xl">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter text-gray-900 leading-[1.05]">
            Curated Collections
          </h2>
          <p className="text-lg text-gray-500 mt-4 font-normal leading-relaxed">
            Explore our thoughtfully designed categories, crafted for the modern
            lifestyle.
          </p>
        </div>
        <a
          href="#"
          className="group inline-flex items-center gap-2 text-sm font-medium text-gray-900 bg-gray-100 hover:bg-gray-200 px-5 py-2.5 rounded-full transition-all"
        >
          View All Categories
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-auto lg:h-[600px]">
        {/* Primary Card (Left - Spans 7 cols) */}
        <div className="lg:col-span-7 lg:h-full group overflow-hidden cursor-pointer h-[450px] rounded-[40px] relative reveal-on-scroll delay-100">
          {/* Background Image */}
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=2160&q=80"
            alt="Vintage Denim"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-70"></div>

          {/* Content */}
          <div className="flex flex-col sm:p-12 pt-8 pr-8 pb-8 pl-8 absolute top-0 right-0 bottom-0 left-0 justify-end">
            <div className="transform transition-transform duration-500 translate-y-4 group-hover:translate-y-0">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-medium tracking-wider uppercase mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                Featured Collection
              </div>
              <h3 className="text-4xl sm:text-6xl font-semibold text-white tracking-tighter mb-2">
                Vintage Denim
              </h3>
              <div className="h-0 overflow-hidden group-hover:h-auto transition-all duration-500">
                <p className="text-white/80 text-lg font-normal mt-2 max-w-md pt-2 opacity-0 group-hover:opacity-100 transition-opacity delay-200 duration-500">
                  Classic jackets and jeans that stand the test of time.
                  Hand-picked for the perfect fade.
                </p>
              </div>
            </div>
          </div>

          {/* Corner Arrow */}
          <div className="absolute top-8 right-8 w-14 h-14 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center text-white opacity-0 -translate-y-4 translate-x-4 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-500 ease-out">
            <ArrowUpRight className="w-6 h-6" />
          </div>
        </div>

        {/* Secondary Column (Right - Spans 5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6 h-full">
          {/* Top Card (Footwear) */}
          <div className="relative flex-1 h-[300px] lg:h-auto group rounded-[40px] overflow-hidden cursor-pointer bg-gray-100 reveal-on-scroll delay-200">
            <img
              src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=2160&q=80"
              alt="Accessories"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300"></div>

            <div className="flex flex-col bg-[url('https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=2160&q=80')] bg-cover bg-center pt-8 pr-8 pb-8 pl-8 absolute top-0 right-0 bottom-0 left-0 justify-between">
              <div className="flex justify-end">
                <span className="w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300">
                  <MoveRight className="w-4 h-4 text-black" />
                </span>
              </div>
              <div>
                <span className="text-white/80 text-sm font-medium tracking-wide uppercase">
                  New Arrivals
                </span>
                <h3 className="text-3xl font-semibold text-white tracking-tight mt-1">
                  Accessories
                </h3>
              </div>
            </div>
          </div>

          {/* Bottom Card (Technology) */}
          <div className="relative flex-1 h-[300px] lg:h-auto group rounded-[40px] overflow-hidden cursor-pointer bg-gray-900 reveal-on-scroll delay-300">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=2160&q=80"
              alt="Outerwear"
              className="absolute inset-0 w-full h-full object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
            />
            {/* Abstract Blur Overlay */}
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-purple-500/30 blur-[80px] rounded-full mix-blend-screen pointer-events-none group-hover:bg-purple-500/50 transition-colors duration-500"></div>

            <div className="flex flex-col bg-[url('https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=2160&q=80')] bg-cover bg-center pt-8 pr-8 pb-8 pl-8 absolute top-0 right-0 bottom-0 left-0 justify-between">
              <div className="flex justify-end">
                <span className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <Zap className="w-4 h-4" />
                </span>
              </div>
              <div className="">
                <h3 className="text-3xl font-semibold text-white tracking-tight">
                  Outerwear
                </h3>
                <p className="text-white/60 text-sm mt-1 font-medium group-hover:text-white/90 transition-colors">
                  Timeless silhouettes
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
