import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function Blog() {
  return (
    <div className="mt-24 sm:mt-32 px-4 sm:px-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal-on-scroll">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900">
            Explore the blog
          </h2>
          <p className="text-lg text-gray-500 mt-3 font-normal leading-relaxed">
            Share insights, boost SEO, and build trust with your audience.
          </p>
        </div>
        <div className="flex-shrink-0 mb-1">
          <a
            href="#"
            className="group inline-flex items-center gap-2 text-sm font-medium text-gray-900 hover:opacity-70 transition-opacity"
          >
            View Posts
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* Featured Post */}
      <div className="group relative w-full bg-[#FAFAFF] rounded-[40px] overflow-hidden flex flex-col lg:flex-row min-h-[500px] mb-6 border border-gray-100/50 shadow-sm reveal-on-scroll delay-100">
        {/* Image Side */}
        <div className="relative w-full lg:w-[55%] min-h-[300px] lg:min-h-full overflow-hidden">
          {/* Tag pill */}
          <div className="absolute top-6 left-6 z-20">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md text-xs font-semibold text-gray-900 tracking-wide border border-white/50 shadow-sm">
              Must Read
            </span>
          </div>
          <img
            src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/0fbcbd0e-ca12-4333-a147-a339a345e6fa_1600w.webp"
            className="transition-transform duration-700 group-hover:scale-105 w-full h-full object-cover absolute top-0 right-0 bottom-0 left-0"
            alt="Abstract Gradient"
          />
        </div>

        {/* Content Side */}
        <div className="w-full lg:w-[45%] p-8 sm:p-12 lg:p-16 flex flex-col justify-center relative bg-[#FAFAFF]">
          <h3 className="text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.05] font-semibold text-gray-900 tracking-tight mb-6">
            10 Creative Ways to Use Digital Backgrounds in Your Projects
          </h3>
          <p className="text-lg text-gray-500 leading-relaxed mb-12 font-normal">
            Discover unique and inspiring ways to incorporate digital
            backgrounds into your designs, from websites to social media.
          </p>

          <div className="mt-auto flex items-center justify-between w-full">
            <div className="flex items-center gap-3">
              <img
                src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c543a9e1-f226-4ced-80b0-feb8445a75b9_1600w.jpg"
                className="w-10 h-10 rounded-full object-cover ring-2 ring-white"
              />
              <div>
                <p className="text-sm font-semibold text-gray-900">
                  Written by Sarah Miller
                </p>
                <p className="text-xs text-gray-500 font-medium">
                  Graphic Designer
                </p>
              </div>
            </div>

            <div className="w-12 h-12 bg-[#F3F0FF] rounded-full flex items-center justify-center group-hover:bg-purple-100 group-hover:text-purple-900 transition-colors cursor-pointer">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Sub Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Item 1 */}
        <div className="group cursor-pointer reveal-on-scroll delay-100">
          <div className="relative aspect-[4/3] bg-[#EBE9F5] rounded-[32px] overflow-hidden mb-5">
            <div className="absolute top-6 left-6 z-20">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-xs font-semibold text-gray-900 tracking-wide shadow-sm">
                Productivity
              </span>
            </div>
            <img
              src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5f870fa0-1fa4-4845-bf04-6732d79259fa_1600w.webp"
              className="transition-transform duration-500 group-hover:scale-105 w-full h-full object-cover absolute top-0 right-0 bottom-0 left-0"
              alt="Mobile"
            />
          </div>
          <h4 className="text-xl font-semibold text-gray-900 tracking-tight leading-snug group-hover:text-gray-600 transition-colors">
            Mastering mobile productivity in 2024
          </h4>
        </div>

        {/* Item 2 */}
        <div className="group cursor-pointer reveal-on-scroll delay-200">
          <div className="relative aspect-[4/3] bg-[#EBE9F5] rounded-[32px] overflow-hidden mb-5">
            <div className="absolute top-6 left-6 z-20">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-xs font-semibold text-gray-900 tracking-wide shadow-sm">
                Guides
              </span>
            </div>
            <img
              src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/200577ff-3f6e-422c-8ade-a219fc9f50eb_1600w.webp"
              className="transition-transform duration-500 group-hover:scale-105 w-full h-full object-cover absolute top-0 right-0 bottom-0 left-0"
              alt="Office"
            />
          </div>
          <h4 className="text-xl font-semibold text-gray-900 tracking-tight leading-snug group-hover:text-gray-600 transition-colors">
            The ultimate guide to office ergonomics
          </h4>
        </div>

        {/* Item 3 */}
        <div className="group cursor-pointer reveal-on-scroll delay-300">
          <div className="relative aspect-[4/3] bg-[#EBE9F5] rounded-[32px] overflow-hidden mb-5">
            <div className="absolute top-6 left-6 z-20">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-xs font-semibold text-gray-900 tracking-wide shadow-sm">
                Trends
              </span>
            </div>
            <img
              src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/487671ad-0426-4ad1-b21a-1f74d3ae5c31_1600w.jpg"
              className="transition-transform duration-500 group-hover:scale-105 w-full h-full object-cover absolute top-0 right-0 bottom-0 left-0"
              alt="Workspace"
            />
          </div>
          <h4 className="text-xl font-semibold text-gray-900 tracking-tight leading-snug group-hover:text-gray-600 transition-colors">
            Top workspace trends to watch this year
          </h4>
        </div>
      </div>
    </div>
  );
}
