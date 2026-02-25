import SharedHeader from "../components/SharedHeader";

export default function About() {
  return (
    <div className="sm:px-6 max-w-[1440px] mr-auto ml-auto pr-4 pb-0 pl-4">
      <SharedHeader
        title="Our Story"
        description="Curating timeless pieces for the modern wardrobe."
      />
      <div className="mt-16 max-w-3xl mx-auto pb-24 text-left">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          Born from a love of history.
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed mb-6">
          Aura was founded in 2026 with a simple mission: to rescue
          high-quality, iconic vintage fashion and bring it back into the
          contemporary closet. We believe that clothing shouldn't just be
          worn—it should be collected, cherished, and passed down.
        </p>
        <p className="text-gray-600 text-lg leading-relaxed mb-6">
          Our team travels across the globe, sourcing hand-picked denim, leather
          goods, and outerwear from the 70s, 80s, and 90s. Every piece is
          authenticated, professionally cleaned, and restored to pristine
          condition by our in-house experts before it ever reaches our
          storefront.
        </p>
        <img
          src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=2160&q=80"
          alt="Vintage store curation"
          className="w-full rounded-3xl mt-10 mb-10 object-cover h-[400px] shadow-sm ring-1 ring-gray-100"
        />
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          Sustainability at our core.
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed">
          The most sustainable garment is the one that already exists. By
          choosing vintage, you're not just finding a unique piece that sets you
          apart; you're actively reducing the demand for fast fashion and
          keeping beautiful textiles out of landfills. Join us in redefining
          luxury through preservation.
        </p>
      </div>
    </div>
  );
}
