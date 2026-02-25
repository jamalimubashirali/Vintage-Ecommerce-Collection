import SharedHeader from "../components/SharedHeader";
import SearchBar from "../components/SearchBar";
import { ShoppingBag } from "lucide-react";

export default function Shop() {
  const products = [
    {
      name: "Levi's 501 1980s",
      price: "$145",
      category: "Denim",
      img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
      tag: "Rare",
    },
    {
      name: "French Choer Jacket",
      price: "$210",
      category: "Outerwear",
      img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80",
      tag: "Restored",
    },
    {
      name: "Band Tee 1994 Tour",
      price: "$350",
      category: "Tops",
      img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80",
      tag: "Pristine",
    },
    {
      name: "Military Cargo Pants",
      price: "$120",
      category: "Bottoms",
      img: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&q=80",
      tag: "Excellent",
    },
    {
      name: "Distressed Leather Moto",
      price: "$490",
      category: "Outerwear",
      img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
      tag: "Archive",
    },
    {
      name: "Heavyweight Flannel",
      price: "$85",
      category: "Tops",
      img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
      tag: "Very Good",
    },
    {
      name: "Silver Chain Necklace",
      price: "$95",
      category: "Accessories",
      img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80",
      tag: "Mint",
    },
    {
      name: "Faded Selvedge Denim",
      price: "$165",
      category: "Denim",
      img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
      tag: "Excellent",
    },
  ];

  const categories = [
    "All",
    "Denim",
    "Outerwear",
    "Tops",
    "Bottoms",
    "Accessories",
  ];

  return (
    <div className="sm:px-6 max-w-[1440px] mr-auto ml-auto pr-4 pb-0 pl-4">
      <SharedHeader
        title="Shop All Vintage"
        description="Discover our full collection of authenticated vintage pieces."
      />

      <div className="-mt-16 mb-12 relative z-20">
        <SearchBar placeholder="Search jackets, denim, accessories..." />
      </div>

      <div className="flex flex-col lg:flex-row gap-12 pb-24">
        {/* Filters Sidebar */}
        <div className="w-full lg:w-64 flex-shrink-0">
          <div className="sticky top-28 bg-gray-50/50 p-6 rounded-3xl border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Categories
            </h3>
            <ul className="space-y-3">
              {categories.map((cat, idx) => (
                <li key={idx}>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                      defaultChecked={idx === 0}
                    />
                    <span className="text-gray-600 group-hover:text-gray-900 transition-colors">
                      {cat}
                    </span>
                  </label>
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-semibold text-gray-900 mb-4 mt-8">
              Condition
            </h3>
            <ul className="space-y-3">
              {["Pristine", "Excellent", "Very Good", "Fair"].map(
                (cond, idx) => (
                  <li key={idx}>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                      />
                      <span className="text-gray-600 group-hover:text-gray-900 transition-colors">
                        {cond}
                      </span>
                    </label>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {products.map((product, idx) => (
            <div
              key={idx}
              className="group relative bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="aspect-[4/5] bg-gray-100 overflow-hidden relative">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold text-gray-900 tracking-wider">
                  {product.tag}
                </div>
                <button className="absolute bottom-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-900 shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-gray-50">
                  <ShoppingBag className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-medium text-purple-600 tracking-wider uppercase">
                    {product.category}
                  </span>
                  <span className="text-sm font-semibold text-gray-900">
                    {product.price}
                  </span>
                </div>
                <h3 className="text-lg font-medium text-gray-900 group-hover:text-purple-600 transition-colors">
                  {product.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
