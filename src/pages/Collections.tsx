import SharedHeader from "../components/SharedHeader";
import SearchBar from "../components/SearchBar";
import { ArrowUpRight } from "lucide-react";

export default function CollectionsPage() {
  const collections = [
    {
      title: "The 90s Archive",
      items: "124 items",
      span: "md:col-span-2",
      img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1600&q=80",
    },
    {
      title: "Heavyweight Denim",
      items: "86 items",
      span: "md:col-span-1",
      img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
    },
    {
      title: "Workwear Essentials",
      items: "53 items",
      span: "md:col-span-1",
      img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80",
    },
    {
      title: "Leather & Suede",
      items: "32 items",
      span: "md:col-span-2",
      img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80",
    },
    {
      title: "Military Surplus",
      items: "41 items",
      span: "md:col-span-3",
      img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600&q=80",
    },
  ];

  return (
    <div className="sm:px-6 max-w-[1440px] mr-auto ml-auto pr-4 pb-0 pl-4">
      <SharedHeader
        title="Explore by Category"
        description="Shop our latest drops and meticulously categorized vintage finds."
      />

      <div className="-mt-16 mb-16 relative z-20">
        <SearchBar placeholder="Find a collection..." />
      </div>

      <div className="pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {collections.map((coll, idx) => (
            <div
              key={idx}
              className={`${coll.span} group relative rounded-[32px] overflow-hidden cursor-pointer`}
            >
              <img
                src={coll.img}
                alt={coll.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:from-black/90 transition-colors"></div>

              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="transform transition-transform duration-500 translate-y-4 group-hover:translate-y-0">
                  <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-2">
                    {coll.title}
                  </h3>
                  <div className="flex items-center gap-3">
                    <span className="text-white/80 text-sm font-medium">
                      {coll.items}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
