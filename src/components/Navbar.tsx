import { Search, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-transparent">
      <div className="max-w-[1440px] mx-auto px-6 h-20 flex items-center justify-between">
        {/* Left: Wordmark */}
        <div className="flex-shrink-0">
          <Link
            to="/"
            className="text-xl font-semibold tracking-tight text-black flex items-center gap-1"
          >
            Aura
            <span className="opacity-40">.</span>
          </Link>
        </div>

        {/* Center: Links */}
        <div className="hidden md:flex items-center gap-10">
          <Link
            to="/shop"
            className="text-base font-normal text-gray-600 hover:text-black transition-colors"
          >
            Shop
          </Link>
          <Link
            to="/collections"
            className="text-base font-normal text-gray-600 hover:text-black transition-colors"
          >
            Collections
          </Link>
          <Link
            to="/blog"
            className="text-base font-normal text-gray-600 hover:text-black transition-colors"
          >
            Blog
          </Link>
          <Link
            to="/support"
            className="text-base font-normal text-gray-600 hover:text-black transition-colors"
          >
            Support
          </Link>
        </div>

        {/* Right: Icons */}
        <div className="flex items-center gap-5">
          <button className="text-gray-600 hover:text-black transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <div className="relative">
            <button className="text-gray-600 hover:text-black transition-colors">
              <ShoppingBag className="w-5 h-5" />
            </button>
            <span className="absolute -top-1 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-gray-100 text-[10px] font-medium text-gray-900">
              0
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
