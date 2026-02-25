import { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

const testimonials = [
  {
    avatar:
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg",
    quote:
      "The layout feels premium and effortless. Our conversion rate went up within the first week after switching.",
    name: "Ava Thompson",
    role: "Verified Buyer",
  },
  {
    avatar:
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c543a9e1-f226-4ced-80b0-feb8445a75b9_1600w.jpg",
    quote:
      "Beautiful motion, clean hierarchy, and it loads fast. It finally looks like a modern brand, not a template.",
    name: "Noah Patel",
    role: "Store Owner",
  },
  {
    avatar:
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5bab247f-35d9-400d-a82b-fd87cfe913d2_1600w.webp",
    quote:
      "The product grids and collection cards are so easy to scan. Customers find what they want faster now.",
    name: "Mia Laurent",
    role: "Verified Buyer",
  },
  {
    avatar:
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg",
    quote:
      "It feels like Apple-level polish with ecommerce practicality. Smooth, minimal, and confident.",
    name: "Ethan Rivera",
    role: "Creative Director",
  },
];

export default function Testimonial() {
  const [index, setIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  const t = testimonials[index];

  const animateSwap = (newIndex: number) => {
    setIsFading(true);
    setTimeout(() => {
      setIndex(newIndex);
      setIsFading(false);
    }, 240);
  };

  const next = () => {
    animateSwap((index + 1) % testimonials.length);
  };

  const prev = () => {
    animateSwap((index - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="sm:mt-32 mt-20">
      <div
        id="testimonial"
        className="relative w-full bg-[#FAFAFF] rounded-[40px] px-6 py-20 sm:py-28 overflow-hidden reveal-on-scroll"
      >
        {/* Navigation Arrows (Top Right) */}
        <div className="absolute top-8 right-8 flex gap-3 z-10">
          <button
            onClick={prev}
            type="button"
            className="w-10 h-10 rounded-full bg-white/50 hover:bg-white border border-transparent hover:border-gray-100 flex items-center justify-center text-gray-500 hover:text-gray-900 transition-all duration-200"
            aria-label="Previous testimonial"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <button
            onClick={next}
            type="button"
            className="w-10 h-10 rounded-full bg-indigo-50 hover:bg-indigo-100 border border-indigo-100/50 flex items-center justify-center text-gray-900 transition-all duration-200"
            aria-label="Next testimonial"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          {/* Avatar */}
          <div className="mb-10">
            <img
              src={t.avatar}
              alt="Customer Avatar"
              className={`w-20 h-20 rounded-full object-cover shadow-sm ring-4 ring-white transition-all duration-240 ease-out ${isFading ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"}`}
            />
          </div>

          {/* Large Headline */}
          <h2
            className={`text-2xl sm:text-3xl md:text-[2.5rem] lg:text-[3.5rem] leading-[1.05] font-semibold text-gray-900 tracking-tighter mb-10 max-w-3xl transition-all duration-240 ease-out ${isFading ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"}`}
          >
            "{t.quote}"
          </h2>

          {/* Ratings */}
          <div
            className={`flex flex-col items-center gap-3 mb-16 transition-all duration-240 ease-out ${isFading ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"}`}
          >
            <div className="flex gap-1 text-black">
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
            </div>
            <span className="text-base text-gray-500 font-medium">
              {t.name}
            </span>
            <span className="text-xs text-gray-400 font-medium">{t.role}</span>
          </div>

          {/* Dots */}
          <div
            className={`flex items-center gap-2 mb-10 transition-all duration-240 ease-out ${isFading ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"}`}
            aria-label="Testimonial pagination"
          >
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${i === index ? "w-10 bg-gray-900" : "w-2.5 bg-gray-300 hover:bg-gray-400"}`}
                onClick={() => i !== index && animateSwap(i)}
              />
            ))}
          </div>

          {/* Client Logos Section */}
          <div className="w-full flex flex-col items-center">
            <p className="text-sm text-gray-400 font-normal mb-8">
              Feature client logos to build trust and credibility for your
              brand:
            </p>

            <div className="w-full flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-80 grayscale">
              <div className="h-6 flex items-center">
                <span className="text-xl font-sans font-bold tracking-[0.2em] text-gray-800">
                  MILANO
                </span>
              </div>
              <div className="h-6 flex items-center gap-2">
                <svg className="w-6 h-6 fill-gray-900" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"></path>
                </svg>
                <span className="text-xl font-sans font-bold tracking-tight text-gray-900">
                  Amsterdam
                </span>
              </div>
              <div className="h-6 flex items-center">
                <span className="text-2xl font-serif font-bold text-gray-900">
                  venice.
                </span>
              </div>
              <div className="h-8 flex items-center">
                <svg
                  height="32"
                  viewBox="0 0 100 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-gray-800"
                >
                  <path
                    d="M10,25 Q20,10 30,25 T50,25 T70,20 T90,30"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <div className="h-8 flex items-center">
                <div className="flex -space-x-2">
                  <div className="w-6 h-6 rounded-full bg-gray-400/50"></div>
                  <div className="w-6 h-6 rounded-t-full bg-gray-800"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
