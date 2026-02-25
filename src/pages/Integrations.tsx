import SharedHeader from "../components/SharedHeader";
import SearchBar from "../components/SearchBar";

export default function Integrations() {
  const brandCategories = [
    {
      letter: "A-C",
      brands: [
        "Arc'teryx",
        "Balenciaga",
        "Barbour",
        "Burberry",
        "Calvin Klein",
        "Carhartt",
        "Champion",
        "Chanel",
        "Christian Dior",
        "Commes Des Garçons",
      ],
    },
    {
      letter: "D-L",
      brands: [
        "Dickies",
        "Diesel",
        "Fendi",
        "Givenchy",
        "Gucci",
        "Guess",
        "Harley Davidson",
        "Helmut Lang",
        "Issey Miyake",
        "Levi's",
        "L.L. Bean",
        "Louis Vuitton",
      ],
    },
    {
      letter: "M-P",
      brands: [
        "Maison Margiela",
        "Miu Miu",
        "Nike",
        "Oakley",
        "Patagonia",
        "Pendleton",
        "Polo Ralph Lauren",
        "Prada",
      ],
    },
    {
      letter: "R-Z",
      brands: [
        "Rick Owens",
        "Stüssy",
        "Supreme",
        "The North Face",
        "Timberland",
        "Tommy Hilfiger",
        "Wrangler",
        "Yohji Yamamoto",
        "Yves Saint Laurent",
      ],
    },
  ];

  return (
    <div className="sm:px-6 max-w-[1440px] mr-auto ml-auto pr-4 pb-0 pl-4">
      <SharedHeader
        title="Designer Directory"
        description="Browse the iconic houses and heritage brands we actively source and restore."
      />

      <div className="-mt-16 mb-20 relative z-20">
        <SearchBar placeholder="Search brands, designers, or manufacturers..." />
      </div>

      <div className="max-w-6xl mx-auto pb-24">
        {/* Statistics highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
          <div className="bg-gray-50 rounded-3xl p-8 text-center border border-gray-100">
            <div className="text-4xl font-bold text-purple-600 mb-2">150+</div>
            <div className="text-gray-600 font-medium">Archived Designers</div>
          </div>
          <div className="bg-gray-50 rounded-3xl p-8 text-center border border-gray-100">
            <div className="text-4xl font-bold text-purple-600 mb-2">1960s</div>
            <div className="text-gray-600 font-medium">
              Oldest Sourced Piece
            </div>
          </div>
          <div className="bg-gray-50 rounded-3xl p-8 text-center border border-gray-100">
            <div className="text-4xl font-bold text-purple-600 mb-2">100%</div>
            <div className="text-gray-600 font-medium">
              Guaranteed Authentic
            </div>
          </div>
        </div>

        {/* A-Z Index */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16">
          {brandCategories.map((group, idx) => (
            <div key={idx}>
              <h2 className="text-4xl font-bold text-gray-200 mb-8 pb-4 border-b border-gray-100">
                {group.letter}
              </h2>
              <ul className="space-y-4">
                {group.brands.map((brand, bIdx) => (
                  <li key={bIdx}>
                    <a
                      href="#"
                      className="text-lg text-gray-600 hover:text-purple-600 hover:underline font-medium transition-colors"
                    >
                      {brand}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <a
            href="#"
            className="inline-flex items-center justify-center px-8 py-4 bg-black text-white font-medium rounded-full hover:bg-gray-800 hover:scale-105 transition-all shadow-xl shadow-black/10"
          >
            Can't find a brand? Shop unbranded vintage.
          </a>
        </div>
      </div>
    </div>
  );
}
