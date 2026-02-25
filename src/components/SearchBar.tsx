import { Search } from "lucide-react";

interface SearchBarProps {
  placeholder?: string;
}

export default function SearchBar({
  placeholder = "Search...",
}: SearchBarProps) {
  return (
    <div className="relative max-w-2xl mx-auto w-full group mb-12">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-purple-600 transition-colors">
        <Search className="w-5 h-5" />
      </div>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full pl-12 pr-4 py-4 bg-white/60 backdrop-blur-md rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent focus:bg-white transition-all shadow-sm group-hover:shadow-md"
      />
      <div className="absolute inset-y-0 right-2 flex items-center">
        <span className="hidden sm:flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-md text-xs font-medium text-gray-500 font-mono tracking-wider shadow-sm">
          ⌘<span className="text-[10px]">K</span>
        </span>
      </div>
    </div>
  );
}
