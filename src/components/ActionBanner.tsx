export default function ActionBanner() {
  return (
    <div className="sm:px-6 mt-12 pr-4 pl-4">
      <div className="md:h-[600px] overflow-hidden group cursor-pointer shadow-gray-200 reveal-on-scroll w-full h-[500px] rounded-[40px] relative shadow-2xl">
        {/* Background Image */}
        <img
          src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/0b4a707a-899c-483c-b51d-f520c0902492_3840w.jpg"
          alt="Action Shot"
          className="transition-transform duration-700 group-hover:scale-105 w-full h-full object-cover absolute top-0 right-0 bottom-0 left-0"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10"></div>

        {/* Text Content */}
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-14">
          <h2 className="text-4xl sm:text-5xl md:text-[4rem] leading-[1.05] font-semibold text-white tracking-tighter max-w-3xl">
            Showcase your products in action
          </h2>
        </div>

        {/* Pause/Action Button */}
        <div className="absolute top-8 right-8 z-20">
          <button className="w-12 h-12 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white transition-all hover:scale-105">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="currentColor"
              stroke="none"
              className="w-4 h-4 text-black"
            >
              <rect x="6" y="4" width="4" height="16"></rect>
              <rect x="14" y="4" width="4" height="16"></rect>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
