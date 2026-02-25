import SharedHeader from "../components/SharedHeader";
import SearchBar from "../components/SearchBar";
import { ArrowRight } from "lucide-react";

export default function Templates() {
  const guides = [
    {
      title: "The 90s Minimalist Edit",
      description:
        "How to style slip dresses, oversized blazers, and kitten heels.",
      img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
      tags: ["Womenswear", "90s"],
    },
    {
      title: "Denim on Denim",
      description:
        "Mastering the Canadian Tuxedo with true vintage Levi's and Lee.",
      img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
      tags: ["Denim", "Unisex"],
    },
    {
      title: "Leather Weather",
      description:
        "Caring for and styling vintage biker jackets for everyday wear.",
      img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80",
      tags: ["Outerwear", "Styling"],
    },
    {
      title: "Americana Core",
      description:
        "The resurgence of workwear, flannels, and distressed boots.",
      img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80",
      tags: ["Menswear", "Workwear"],
    },
    {
      title: "Y2K Revival",
      description:
        "Low-rise jeans, baby tees, and the return of early 2000s accessories.",
      img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80",
      tags: ["Womenswear", "Y2K"],
    },
    {
      title: "The Perfect White Tee",
      description:
        "Why point-stitch hems and tubular knits matter in a t-shirt.",
      img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
      tags: ["Basics", "Education"],
    },
    {
      title: "Gorpcore Origins",
      description: "Tracing the history of outdoor apparel as high fashion.",
      img: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&q=80",
      tags: ["Outerwear", "History"],
    },
    {
      title: "Accessorizing with Archives",
      description: "Elevating modern outfits with 80s silver and vintage silk.",
      img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
      tags: ["Accessories", "Styling"],
    },
  ];

  return (
    <div className="sm:px-6 max-w-[1440px] mr-auto ml-auto pr-4 pb-0 pl-4">
      <SharedHeader
        title="Style Guides"
        description="Curated looks, aesthetic history, and inspiration from our archive."
      />

      <div className="-mt-16 mb-16 relative z-20">
        <SearchBar placeholder="Search by aesthetic, era, or garment type..." />
      </div>

      <div className="pb-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {guides.map((guide, idx) => (
          <div key={idx} className="flex flex-col gap-4 group cursor-pointer">
            <div className="overflow-hidden rounded-3xl aspect-[4/5] relative">
              <img
                src={guide.img}
                alt={guide.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
              <div className="absolute top-4 left-4 flex gap-2">
                {guide.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] font-bold text-gray-900 uppercase tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col flex-1 px-2">
              <h3 className="text-xl font-semibold text-gray-900 group-hover:text-purple-600 transition-colors line-clamp-1">
                {guide.title}
              </h3>
              <p className="text-gray-600 mt-2 mb-4 line-clamp-2">
                {guide.description}
              </p>
              <div className="mt-auto flex items-center text-sm font-medium text-gray-900 group-hover:text-purple-600 transition-colors">
                Read Guide{" "}
                <ArrowRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
