import SharedHeader from "../components/SharedHeader";
import SearchBar from "../components/SearchBar";
import { ArrowRight } from "lucide-react";

export default function Blog() {
  const posts = [
    {
      title: "The Anatomy of a Perfect 1980s Leather Jacket",
      excerpt:
        "What sets apart an 80s Schott Perfecto from a modern reproduction? We dive into the stitching, hardware, and the unmistakable patina of true vintage leather.",
      author: "James Curator",
      date: "Oct 12, 2026",
      read: "5 min read",
      img: "https://images.unsplash.com/photo-1550614000-4b95d466fba0?w=800&q=80",
    },
    {
      title: "Sourcing Trip: Documenting the Textile Mills of Milan",
      excerpt:
        "A behind-the-scenes look at our recent trip to Europe. From hidden warehouses to local flea markets, here is how we find our most premium pieces.",
      author: "Elena Rossi",
      date: "Sep 28, 2026",
      read: "8 min read",
      img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80",
    },
    {
      title: "Denim Care 101: Preserving Your Selvedge",
      excerpt:
        "You finally found the perfect fitting pair of vintage Levi's. Here is exactly how to wash, store, and repair them so they last another four decades.",
      author: "James Curator",
      date: "Sep 15, 2026",
      read: "4 min read",
      img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80",
    },
    {
      title: "Why the 90s Silhouette is Returning to the Runway",
      excerpt:
        "Baggy fits, oversized blazers, and minimalist lines. Why the fashion industry is pulling direct inspiration from thirty years ago.",
      author: "Sarah Style",
      date: "Aug 30, 2026",
      read: "6 min read",
      img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
    },
  ];

  return (
    <div className="sm:px-6 max-w-[1440px] mr-auto ml-auto pr-4 pb-0 pl-4">
      <SharedHeader
        title="The Aura Blog"
        description="Deep dives into fashion history, sourcing trips, and garment care."
      />

      <div className="-mt-16 mb-16 relative z-20">
        <SearchBar placeholder="Search articles, authors, topics..." />
      </div>

      <div className="pb-24">
        {/* Featured Post */}
        <div className="group cursor-pointer bg-white rounded-[40px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-shadow flex flex-col lg:flex-row mb-12">
          <div className="lg:w-1/2 h-[400px] lg:h-auto relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80"
              alt="Featured"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute top-6 left-6 bg-purple-600 text-white text-xs font-bold tracking-wider uppercase px-4 py-1.5 rounded-full">
              Featured
            </div>
          </div>
          <div className="lg:w-1/2 p-10 lg:p-16 flex flex-col justify-center">
            <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
              <span>Nov 4, 2026</span>
              <span className="w-1 h-1 rounded-full bg-gray-300"></span>
              <span>10 min read</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-4 group-hover:text-purple-600 transition-colors">
              The True Environmental Cost of Fast Fashion vs. Archival Vintage
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              As global textile waste reaches unprecedented levels, we examine
              the data behind buying new vs. buying vintage, and why preserving
              historical garments isn't just an aesthetic choice—it's a critical
              environmental necessity.
            </p>
            <div className="flex items-center gap-4 mt-auto">
              <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
                <img
                  src="https://ui-avatars.com/api/?name=Elena+Rossi&background=random"
                  alt="Author"
                />
              </div>
              <div>
                <p className="font-medium text-gray-900">Elena Rossi</p>
                <p className="text-sm text-gray-500">Head of Operations</p>
              </div>
            </div>
          </div>
        </div>

        {/* Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post, idx) => (
            <div
              key={idx}
              className="group cursor-pointer flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-lg hover:border-purple-200 transition-all"
            >
              <div className="h-64 overflow-hidden relative">
                <img
                  src={post.img}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
              </div>
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center gap-3 text-xs text-gray-500 mb-3 font-medium">
                  <span className="uppercase text-purple-600">{post.date}</span>
                  <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                  <span>{post.read}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-6 flex-1">{post.excerpt}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-sm font-medium text-gray-900">
                    {post.author}
                  </span>
                  <span className="text-purple-600 group-hover:translate-x-1 transition-transform group-hover:font-medium">
                    Read article <ArrowRight className="inline w-4 h-4 ml-1" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
